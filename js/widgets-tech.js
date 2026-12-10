// Simulators for the Software school and the AI school. Same shape as js/widgets.js: each widget is { title, x, school, mount(host, app) }.
// The arithmetic sits at the top as plain exported functions with no page in them, so a Node script can check it by hand.

// ---------- the maths ----------
const HOURS = { year: 8760, month: 730, week: 168, day: 24 };
// hours of downtime that an availability (0.999 is "three nines") allows in each stretch of time
export const downtimeHours = (a) => Object.fromEntries(Object.entries(HOURS).map(([k, hrs]) => [k, (1 - a) * hrs]));
// parts in a row multiply. A part run twice side by side only fails when both copies fail
export const availabilityChain = (parts) => parts.reduce((p, x) => p * (x.doubled ? 1 - (1 - x.a) ** 2 : x.a), 1);

export function capacityPlan({ users, perUser, peak, perServer, headroom, price, spare }) {
  const avg = (users * perUser) / 3600, top = avg * peak, usable = perServer * (1 - headroom);
  const bare = usable > 0 ? Math.max(1, Math.ceil(top / usable - 1e-9)) : NaN, servers = spare ? Math.max(2, bare) : bare, cost = servers * price;
  return { avg, peak: top, usable, bare, servers, cost, perUser: users > 0 ? cost / users : NaN, busy: top / (servers * perServer) };
}

export function cacheStats({ rps, hit, hitMs, dbMs }) {
  const avgMs = hit * hitMs + (1 - hit) * dbMs;
  return { avgMs, without: dbMs, cacheQps: rps * hit, dbQps: rps * (1 - hit), removed: hit, faster: dbMs / avgMs };
}

// One step a minute. What arrives joins the line, the workers take what they can, the rest waits.
export const SPIKE = { from: 15, to: 25, times: 3 };
export function simulateQueue({ perMin, workers, secsEach, spike = false, minutes = 60 }) {
  const capacity = (workers * 60) / secsEach, backlog = [0]; let q = 0;
  for (let t = 0; t < minutes; t++) { const arriving = perMin * (spike && t >= SPIKE.from && t < SPIKE.to ? SPIKE.times : 1); q = Math.max(0, q + arriving - capacity); backlog.push(q); }
  const waits = backlog.map((b) => (b / capacity) * 60), maxBacklog = Math.max(...backlog);
  return { capacity, utilisation: perMin / capacity, grows: perMin > capacity + 1e-9, backlog, waits, maxBacklog, longestWait: Math.max(...waits), endBacklog: q, endWait: waits[waits.length - 1] };
}

export function latencyBudget({ dns, tls, net, app, dbN, dbMs, api, render }) {
  const parts = [['dns', dns], ['tls', tls], ['net', net], ['app', app], ['db', dbN * dbMs], ['api', api], ['render', render]].map(([id, ms]) => ({ id, ms }));
  const total = parts.reduce((a, p) => a + p.ms, 0), biggest = parts.reduce((b, p) => (p.ms > b.ms ? p : b), parts[0]);
  return { parts, total, biggest };
}

export function cloudBill(v) {
  const items = [['servers', v.servers * v.serverPrice], ['db', v.dbPrice], ['storage', v.storage * v.storagePrice], ['transfer', v.transfer * v.transferPrice], ['workers', v.workers * v.workerPrice], ['monitor', v.monitor], ['ai', v.docs * v.docPrice]].map(([id, cost]) => ({ id, cost }));
  const total = items.reduce((a, i) => a + i.cost, 0);
  return { items, total, perCustomer: v.customers > 0 ? total / v.customers : NaN, biggest: items.reduce((b, i) => (i.cost > b.cost ? i : b), items[0]) };
}

export const activate = (kind, z) => (kind === 'step' ? (z >= 0 ? 1 : 0) : kind === 'relu' ? Math.max(0, z) : 1 / (1 + Math.exp(-z)));
export function neuron({ x, w, b, act }) {
  const products = x.map((v, i) => v * w[i]), sum = products.reduce((a, p) => a + p, b);
  return { products, sum, out: activate(act, sum) };
}

// The hill: lowest point near -2.19 (loss 0.27), a shallow dip near 1.72 (loss 1.66), a small ridge between them near 0.46
export const lossAt = (x) => 0.05 * x ** 4 - 0.4 * x * x + 0.35 * x + 1.8;
export const slopeAt = (x) => 0.2 * x ** 3 - 0.8 * x + 0.35;
export const stepDown = (x, rate) => Math.max(-1e6, Math.min(1e6, x - rate * slopeAt(x)));
export function descend({ start, rate, steps }) {
  const pts = [{ x: start, loss: lossAt(start), slope: slopeAt(start) }]; let x = start;
  for (let i = 0; i < steps; i++) { x = stepDown(x, rate); pts.push({ x, loss: lossAt(x), slope: slopeAt(x) }); }
  return pts;
}

// raw scores to chances. Temperature 0 means the top score always wins
export function softmax(logits, T = 1) {
  const top = Math.max(...logits);
  if (!(T > 0)) { const i = logits.indexOf(top); return logits.map((_, k) => (k === i ? 1 : 0)); }
  const e = logits.map((l) => Math.exp((l - top) / T)), s = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / s);
}
// keep the likeliest tokens until their chances add up to p, drop the rest, and share 100% among the kept ones
export function topP(probs, p) {
  const order = probs.map((_, i) => i).sort((a, b) => probs[b] - probs[a]), keep = probs.map(() => false); let run = 0;
  for (const i of order) { keep[i] = true; run += probs[i]; if (run >= p - 1e-9) break; }
  return { keep, probs: probs.map((x, i) => (keep[i] ? x / run : 0)) };
}
// a small repeatable random number maker (mulberry32): the same seed always gives the same run of numbers
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function samplePicks(probs, n, seed) {
  const r = rng(seed), out = [];
  for (let k = 0; k < n; k++) { let u = r(), pick = -1; for (let i = 0; i < probs.length; i++) { if (probs[i] <= 0) continue; pick = i; u -= probs[i]; if (u < 0) break; } out.push(pick); }
  return out;
}

// closeness on the flat map: 1 for the same spot, falling toward 0 with distance (20 map units apart scores 0.5)
export function nearest(points, id, k = 4) {
  const me = points.find((p) => p.id === id); if (!me) return [];
  return points.filter((p) => p !== me).map((p) => { const d = Math.hypot(p.x - me.x, p.y - me.y) / 20; return { id: p.id, g: p.g, d, sim: 1 / (1 + d) }; }).sort((a, b) => a.d - b.d).slice(0, k);
}

export const PAGE_TOKENS = { text: 800, scan: 2000 };
export function contextFill({ window, system, tools, chat, pages, perPage, answer }) {
  const parts = [['system', system], ['tools', tools], ['chat', chat], ['docs', pages * perPage], ['answer', answer]].map(([id, tok]) => ({ id, tok }));
  const used = parts.reduce((a, p) => a + p.tok, 0), left = Math.max(0, window - used);
  return { parts, used, left, over: Math.max(0, used - window), pct: used / window, textPages: Math.floor(left / PAGE_TOKENS.text), scanPages: Math.floor(left / PAGE_TOKENS.scan) };
}

// prices are dollars for a million tokens. Cached input is charged at a tenth of the input price, a batch run at half of everything
export function tokenCost({ inTok, outTok, tasks, inPrice, outPrice, cached = 0, batch = false }) {
  const k = batch ? 0.5 : 1, fresh = (inTok * (1 - cached) * inPrice * k) / 1e6, fromCache = (inTok * cached * inPrice * 0.1 * k) / 1e6, output = (outTok * outPrice * k) / 1e6;
  const perTask = fresh + fromCache + output;
  return { fresh, fromCache, input: fresh + fromCache, output, perTask, perMonth: perTask * tasks, per1000: perTask * 1000, outShare: perTask > 0 ? output / perTask : NaN };
}

// 60 test items that never change: 30 real yes, 30 real no, with scores that overlap in the middle
export const EVAL_ITEMS = (() => {
  const r = rng(20261210), bell = () => (r() + r() + r() + r() - 2) * 0.27, items = [];
  for (let i = 0; i < 60; i++) { const pos = i < 30; items.push({ pos, score: Math.round(Math.min(0.98, Math.max(0.02, (pos ? 0.68 : 0.34) + bell())) * 100) / 100 }); }
  return items.sort((a, b) => a.score - b.score);
})();
// the model says yes at or above the cut-off. Everything below it goes to a person
export function confusion(items, cut) {
  let tp = 0, fp = 0, fn = 0, tn = 0;
  for (const it of items) { const yes = it.score >= cut; if (it.pos) { if (yes) tp++; else fn++; } else if (yes) fp++; else tn++; }
  return { tp, fp, fn, tn, precision: tp + fp ? tp / (tp + fp) : NaN, recall: tp + fn ? tp / (tp + fn) : NaN, review: fn + tn };
}

// ---------- shared pieces ----------
let seq = 0;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ok = (...v) => v.every((x) => typeof x === 'number' && Number.isFinite(x));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const r1 = (v) => Math.round(v * 10) / 10;
const pressed = (on) => ({ 'aria-pressed': String(on), 'aria-selected': String(on) });
const still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
// a signed number with a fixed count of decimals, for arithmetic lines: -0.40, 1.20
const sg = (v, d = 2) => { if (!ok(v)) return '-'; const r = Math.round(v * 10 ** d) / 10 ** d; return (r === 0 ? 0 : r).toFixed(d); };
// slider stops that grow by multiples: 100, 120, 150, 200 ... so one slider can cover a hundred users or a million
const ladder = (lo, hi) => { const out = []; for (let p = 10 ** Math.floor(Math.log10(lo)); p <= hi; p *= 10) for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8]) { const x = Math.round(m * p * 1e6) / 1e6; if (x >= lo && x <= hi) out.push(x); } return out; };
const niceMax = (v) => { if (v <= 0) return 1; const p = 10 ** Math.floor(Math.log10(v)), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; };
// a length of time in plain words, from hours: "8 hours 46 min"
const span = (hrs) => {
  if (!ok(hrs)) return '-'; const s = hrs * 3600, pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, two = (a, b) => (b ? `${a} ${b}` : a);
  if (s < 0.0005) return 'None'; if (s < 1) return `${Math.round(s * 1000)} ms`; if (s < 60) return `${s < 10 ? r1(s) : Math.round(s)} s`;
  if (s < 3600) { const t = Math.round(s); return two(`${Math.floor(t / 60)} min`, t % 60 ? `${t % 60} s` : ''); }
  if (s < 172800) { const t = Math.round(s / 60); return two(pl(Math.floor(t / 60), 'hour'), t % 60 ? `${t % 60} min` : ''); }
  const t = Math.round(s / 3600); return two(pl(Math.floor(t / 24), 'day'), t % 24 ? pl(t % 24, 'hour') : '');
};
const brief = (hrs) => (hrs >= 48 ? `${r1(hrs / 24)} days` : hrs >= 1 ? `${r1(hrs)} hours` : hrs * 60 >= 1 ? `${r1(hrs * 60)} min` : `${r1(hrs * 3600)} s`);
// an availability with as many decimals as it needs and no more: 99.9%, 99.95%, 99.7%
const nines = (a) => { const u = (1 - a) * 100; if (!(u > 1e-10)) return '100%'; return String(Number((a * 100).toFixed(clamp(Math.ceil(-Math.log10(u)) + 1, 0, 8)))) + '%'; };
// seven fills for a bar cut into many slices. All of them are theme variables
const FILLS = ['var(--s-a)', 'var(--s-b)', 'var(--s-c)', 'var(--s-d)', 'var(--s-n)', 'var(--ink)', 'var(--wt-7)'];
// a straight arrow in an SVG drawing
const arrow = (x1, y1, x2, y2, c, dash) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, t) => `${(x2 - 8 * Math.cos(a) + d * Math.cos(a + t)).toFixed(1)} ${(y2 - 8 * Math.sin(a) + d * Math.sin(a + t)).toFixed(1)}`;
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x2 - 4 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 4 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="1.8"${dash ? ' stroke-dasharray="5 4"' : ''}/><path d="M${p(5, Math.PI / 2)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${p(5, -Math.PI / 2)}" fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`; };

function kit(app) {
  const { h, fmt, renderViz } = app;
  const f = (v, kind = 'num') => (ok(v) ? fmt(v, kind) : '-');
  // a count a second or a minute: one decimal only while it is small and not whole
  const rate = (v) => f(v, ok(v) && v < 100 && Math.abs(v - Math.round(v)) > 0.04 ? 'num1' : 'num');
  const chip = (tone, text) => h('span', { class: 'status ' + tone }, text);
  const out = (label, value, o = {}) => h('div', { class: 'out' + (o.key ? ' key' : '') + (o.words ? ' wt-words' : '') }, h('b', null, label), h('em', null, value), o.note ? h('small', null, o.note) : null, o.status ? chip(...o.status) : null);
  const tiles = () => h('div', { class: 'card w-outs wt-outs' });
  const table = (head, rows) => h('div', { class: 'tablewrap' }, h('table', { class: 't' }, h('thead', null, h('tr', null, head.map((c, i) => h('th', { class: i ? 'r' : null, scope: 'col' }, c)))), h('tbody', null, rows.map((r) => h('tr', { class: r.total ? 'total' : null }, (r.cells || r).map((c, i) => h('td', { class: i ? 'r' : null }, c)))))));
  // d: { id, label, min, max, step, list, show, half }. With a list the slider walks the listed values. The number and its unit sit beside the label
  const slider = (vals, d, onChange) => { const id = 'wt' + ++seq, show = d.show || ((x) => f(x)), L = d.list;
    const at = L ? L.reduce((b, x, i) => (Math.abs(x - vals[d.id]) < Math.abs(L[b] - vals[d.id]) ? i : b), 0) : vals[d.id];
    const val = h('output', { class: 'num', for: id }, show(vals[d.id]));
    const inp = h('input', { type: 'range', id, min: L ? 0 : d.min, max: L ? L.length - 1 : d.max, step: L ? 1 : d.step || 1, value: at, 'aria-valuetext': show(vals[d.id]) });
    inp.addEventListener('input', () => { const n = Number(inp.value); vals[d.id] = L ? L[n] : n; const t = show(vals[d.id]); val.textContent = t; inp.setAttribute('aria-valuetext', t); onChange(); });
    return h('div', { class: 'field wt-slider' + (d.half ? '' : ' wide') }, h('div', { class: 'wt-lab' }, h('label', { for: id }, d.label), val), inp); };
  // a row of buttons where one is on. opts: [[value, words]]. el.mark(value) moves the highlight without a click
  const pick = (label, opts, cur, onPick) => { const id = 'wt' + ++seq, mark = (x) => btns.forEach((b, i) => Object.entries(pressed(opts[i][0] === x)).forEach(([k, s]) => b.setAttribute(k, s)));
    const btns = opts.map(([x, words]) => h('button', { class: 'tab', type: 'button', ...pressed(x === cur), onclick: () => { mark(x); onPick(x); } }, words));
    const el = h('div', { class: 'field wide' }, h('span', { class: 'wt-cap', id }, label), h('div', { class: 'tabs w-pick', role: 'group', 'aria-labelledby': id }, btns)); el.mark = mark; return el; };
  // a number box. An empty or broken box is NaN, and the results show a dash until it is fixed. el.put(value) fills it
  const box = (vals, d, onChange) => { const id = 'wt' + ++seq, typed = (x) => (ok(x) ? String(Math.round(x * 1e4) / 1e4) : '');
    const inp = h('input', { class: 'input num', type: 'text', inputmode: 'decimal', autocomplete: 'off', id, value: typed(vals[d.id]) });
    inp.addEventListener('input', () => { const s = inp.value.replace(/[$,\s]/g, ''), n = s ? Number(s) : NaN; vals[d.id] = n >= 0 ? n : NaN; onChange(); }); inp.addEventListener('blur', () => { inp.value = typed(vals[d.id]); });
    const el = h('div', { class: 'field' + (d.wide ? ' wide' : '') }, h('label', { for: id }, d.label), inp); el.put = (x) => { vals[d.id] = x; inp.value = typed(x); }; return el; };
  const check = (vals, d, onChange) => { const id = 'wt' + ++seq; return h('div', { class: 'w-check wide' }, h('input', { type: 'checkbox', id, checked: !!vals[d.id], onchange: (e) => { vals[d.id] = e.target.checked; onChange(); } }), h('label', { for: id }, d.label)); };
  const set = (legend, kids, note) => h('fieldset', { class: 'w-set' }, h('legend', null, legend), h('div', { class: 'w-fields' }, kids), note ? h('p', { class: 'small muted' }, note) : null);
  const note = (text) => h('p', { class: 'small muted' }, text);
  // a figure card. el.cap(words) changes the caption
  const figure = (title, body, cap) => { const c = h('figcaption', null, cap || ''); c.hidden = !cap; const el = h('figure', { class: 'viz' }, title ? h('div', { class: 'viz-head' }, h('span', { class: 'viz-title' }, title)) : null, h('div', { class: 'viz-body' }, body), c); el.cap = (t) => { c.textContent = t || ''; c.hidden = !t; }; return el; };
  const viz = (spec) => { const el = renderViz(spec); el.classList.remove('enter'); return el; };
  // An SVG drawing that is drawn again at the width it really has, so the words in it stay the same size on a phone and on a desktop.
  // set(fn): fn(width) returns { h, g, label, role, after }
  const canvas = (label) => { const el = h('div', { class: 'wt-svg' }); let fn = null, w = 0;
    const draw = () => { if (!fn) return; const W = clamp(Math.round(w || el.clientWidth) || 640, 240, 760), r = fn(W);
      el.innerHTML = `<svg viewBox="0 0 ${W} ${Math.round(r.h)}" role="${r.role || 'img'}" aria-label="${esc(r.label || label)}">${r.g}</svg>`; if (r.after) r.after(el); };
    if (typeof ResizeObserver === 'function') new ResizeObserver((es) => { const nw = es[0].contentRect.width; if (nw && Math.abs(nw - w) >= 1) { w = nw; draw(); } }).observe(el);
    return { el, set(next) { fn = next; draw(); } }; };
  // a bar cut into slices, with a key under it. items: [{ label, v, fill }]
  const segbar = (label, items, kind) => { const total = items.reduce((a, g) => a + g.v, 0);
    return [h('div', { class: 'seg wt-seg', role: 'img', 'aria-label': label }, items.filter((g) => g.v > 0).map((g) => h('i', { style: { '--tone': g.fill, flex: `${Math.max(1, Math.round((g.v / total) * 1000))} 1 0` }, tabindex: 0, 'data-tip': `${g.label}: ${f(g.v, kind)} (${f(g.v / total, 'pct')})` }))),
      h('div', { class: 'seg-legend' }, items.map((g) => h('div', { style: { '--tone': g.fill } }, h('i', { class: 'sw' }), h('span', null, g.label), h('em', null, `${f(g.v, kind)}, ${f(total ? g.v / total : 0, 'pct0')}`))))]; };
  // inputs on the left, results and the drawing on the right. Stacks to one column in a narrow place
  const shell = (host, o) => host.replaceChildren(h('div', { class: 'w-grid wt-grid' }, h('div', { class: 'card w-in wt-in' }, h('div', { class: 'w-head' }, h('b', null, o.head || 'Move any slider'), o.reset ? h('button', { class: 'btn btn-sm btn-quiet', type: 'button', onclick: o.reset }, 'Reset') : null), o.left), h('div', { class: 'w-res' }, o.right)));
  return { h, f, rate, chip, out, tiles, table, slider, pick, box, check, set, note, figure, viz, canvas, segbar, shell };
}

// ---------- fixed data ----------
const LEVELS = [0.99, 0.995, 0.999, 0.9995, 0.9999, 0.99999];
const PART_NAMES = ['Web server', 'App code', 'Database', 'File storage', 'Login service', 'Outside API'];
const SLICES = { dns: 'DNS lookup', tls: 'Connect and TLS', net: 'Network travel', app: 'App code', db: 'Database queries', api: 'Outside API call', render: 'Rendering in the browser' };
const BILL = { servers: 'App servers', db: 'Managed database', storage: 'File storage', transfer: 'Data transfer out', workers: 'Background workers', monitor: 'Monitoring and logs', ai: 'AI model calls' };
const DB_SIZES = [[90, 'Small'], [250, 'Medium'], [1200, 'Large'], [2800, 'Extra large']];
const TOKENS = [['loan', 4.2], ['application', 3.4], ['request', 2.9], ['merger', 2.3], ['deal', 2.0], ['budget', 1.6], ['plan', 1.2], ['banana', -1.5]];
const MODEL_PRICES = { small: [0.5, 2.5], mid: [3, 15], large: [8, 40] };
const WINDOW_PARTS = { system: 'System prompt', tools: 'Tool definitions', chat: 'Conversation so far', docs: 'Documents', answer: 'Room kept for the answer' };
// the map of meaning: x runs 0 to 100, y runs 0 to 130, placed by hand so the labels do not sit on each other
const MAP_GROUPS = { money: ['Money', 'var(--s-a)'], software: ['Software', 'var(--s-b)'], food: ['Food', 'var(--s-c)'], animals: ['Animals', 'var(--s-d)'], nature: ['Weather and water', 'var(--s-n)'], legal: ['Law', 'var(--ink)'] };
const MAP_WORDS = [['mortgage', 14, 6, 'money'], ['interest', 40, 9, 'money'], ['loan', 9, 17, 'money'], ['credit', 43, 20, 'money'], ['deposit', 13, 31, 'money'],
  ['server', 68, 6, 'software'], ['database', 86, 15, 'software'], ['API', 62, 18, 'software'], ['bug', 76, 26, 'software'],
  ['contract', 68, 40, 'legal'], ['court', 90, 36, 'legal'], ['lawsuit', 80, 50, 'legal'],
  ['river', 38, 60, 'nature'], ['stream', 18, 68, 'nature'], ['shore', 54, 68, 'nature'], ['rain', 34, 78, 'nature'], ['storm', 12, 82, 'nature'], ['snow', 50, 86, 'nature'], ['wind', 28, 92, 'nature'],
  ['bread', 72, 66, 'food'], ['cheese', 91, 74, 'food'], ['apple', 68, 78, 'food'], ['soup', 86, 86, 'food'],
  ['dog', 30, 106, 'animals'], ['cat', 48, 112, 'animals'], ['horse', 66, 104, 'animals'], ['cow', 56, 122, 'animals']];
const BANK_AT = { none: [36, 38, 'money'], money: [26, 22, 'money'], river: [35, 50, 'nature'] };
export const mapPoints = (ctx = 'none') => [...MAP_WORDS, ['bank', ...(BANK_AT[ctx] || BANK_AT.none)]].map(([id, x, y, g]) => ({ id, x, y, g }));
const AGENT_TASK = 'Find out which of Alder & Finch\'s client files are still missing a bank statement and draft reminders';
// at: the part of the loop that lights up. tok: tokens this step adds. calls: tool calls this step makes
const AGENT_STEPS = [
  { kind: 'Think', tone: 'b', at: 'model', x: 'Plan: list the open client files, read the checklist for each one, then draft a reminder for every file with no bank statement', tok: 420 },
  { kind: 'Call a tool', tone: 'a', at: 'tool', tool: 'search_files', arg: 'client: "Alder & Finch", status: "open"', x: 'The model cannot open the files itself. It asks a tool to look', tok: 160, calls: 1 },
  { kind: 'Read the result', tone: 'n', at: 'result', x: '14 open client files came back, each with a name and a file number', tok: 640 },
  { kind: 'Call a tool', tone: 'a', at: 'tool', tool: 'read_checklist', arg: 'files: all 14', x: 'It asks for every checklist in one go', tok: 150, calls: 1 },
  { kind: 'Read the result', tone: 'bad', at: 'result', x: 'Error: too many files in one call. The limit is 5', tok: 90 },
  { kind: 'Decide', tone: 'b', at: 'model', x: 'The tool said why it failed, so the same call would fail again. Split the 14 files into groups of 5, 5 and 4', tok: 230 },
  { kind: 'Call a tool, three times', tone: 'a', at: 'tool', tool: 'read_checklist', arg: 'files: 1 to 5, then 6 to 10, then 11 to 14', x: 'The same job done differently, in three smaller calls', tok: 330, calls: 3 },
  { kind: 'Read the result', tone: 'n', at: 'result', x: 'All 14 checklists came back. Three files have no bank statement: Sam Rivera, Harlow Dental and Pine Street Bakery', tok: 1480 },
  { kind: 'Call a tool', tone: 'a', at: 'tool', tool: 'draft_message', arg: 'to: 3 clients, about: "bank statement still needed"', x: 'It writes one reminder for each of the three. This tool saves drafts and sends nothing', tok: 520, calls: 1 },
  { kind: 'Stop and ask a person', tone: 'c', at: 'person', tool: 'ask_person', arg: '"3 reminders are drafted. Send them?"', x: 'A message to a client cannot be taken back, so the agent waits here for a yes', tok: 140, calls: 1, wait: true },
  { kind: 'Finish', tone: 'good', at: 'model', x: 'Approved. The 3 reminders are sent. Report: 14 files checked, 3 were missing a bank statement, 3 reminders sent', tok: 310 },
];

export const WIDGETS = {
  // ================= Software school =================
  uptime: { title: 'Uptime and the nines', school: 'software', x: 'How much downtime each level of availability allows, and what happens to it when one request has to pass through several parts in a row.',
    mount(host, app) { const { h, out, tiles, slider, pick, set, figure, shell } = kit(app);
      const v = { a: 0.999, n: 3, parts: PART_NAMES.map(() => ({ a: 0.999, doubled: false })) };
      const one = tiles(), bars = h('div', { class: 'bars' }), all = tiles(), chain = h('div', { class: 'wt-chain' }), rows = h('div', { class: 'w-fields' });
      const paint = () => { const d = downtimeHours(v.a), top = Math.log10(HOURS.year * 0.01), low = Math.log10(HOURS.year * 0.00001) - 0.7;
        one.replaceChildren(out('Down in a year', span(d.year), { key: true }), out('Down in a month', span(d.month)), out('Down in a week', span(d.week)), out('Down in a day', span(d.day)));
        bars.replaceChildren(...LEVELS.map((a) => { const hrs = (1 - a) * HOURS.year, on = a === v.a;
          return h('div', { class: 'bar-row t-' + (on ? 'a' : 'n') }, h('span', { class: 'bl' }, on ? h('b', null, nines(a)) : nines(a)), h('span', { class: 'bt' }, h('i', { style: { left: '0', width: ((Math.log10(hrs) - low) / (top - low)) * 100 + '%' } })), h('span', { class: 'bv' }, brief(hrs))); }));
        const used = v.parts.slice(0, v.n), A = availabilityChain(used), D = downtimeHours(A), link = () => h('i', { class: 'wt-arrow', 'aria-hidden': 'true' });
        chain.replaceChildren(h('span', { class: 'wt-end' }, 'Request'), ...used.map((p, i) => h('div', { class: 'wt-part' }, link(), h('div', { class: 'wt-stack' }, (p.doubled ? [1, 2] : [1]).map(() => h('div', { class: 'box t-' + (p.doubled ? 'a' : 'b') }, h('b', null, PART_NAMES[i]), h('span', null, nines(p.a)))),
          p.doubled ? h('span', { class: 'wt-end' }, `Either one: ${nines(1 - (1 - p.a) ** 2)}`) : null))), h('div', { class: 'wt-part' }, link(), h('span', { class: 'wt-end' }, 'Answer')));
        all.replaceChildren(out('All of it working at once', nines(A), { key: true, note: v.n === 1 ? 'One part, so the chain is as good as that part' : `${v.n} parts in a row. Every one has to work, so the chain is worse than its weakest part` }), out('Down in a year', span(D.year)), out('Down in a month', span(D.month))); };
      const paintRows = () => rows.replaceChildren(...v.parts.slice(0, v.n).flatMap((p, i) => { const sid = 'wt' + ++seq, cid = 'wt' + ++seq;
        const sel = h('select', { class: 'input', id: sid, onchange: () => { p.a = Number(sel.value); paint(); } }, LEVELS.map((a) => h('option', { value: a, selected: a === p.a }, nines(a))));
        return [h('div', { class: 'field' }, h('label', { for: sid }, `${i + 1}. ${PART_NAMES[i]}`), sel),
          h('div', { class: 'w-check wt-two' }, h('input', { type: 'checkbox', id: cid, checked: p.doubled, 'aria-label': `${PART_NAMES[i]}, run two side by side`, onchange: (e) => { p.doubled = e.target.checked; paint(); } }), h('label', { for: cid }, 'Two side by side'))]; }));
      shell(host, { reset: () => WIDGETS.uptime.mount(host, app), head: 'Pick and change',
        left: [set('One part', [pick('Availability, the share of time it works', LEVELS.map((a) => [a, nines(a)]), v.a, (a) => { v.a = a; paint(); })]),
          set('A chain of parts', [slider(v, { id: 'n', label: 'Parts in the chain', min: 1, max: 6, show: (n) => `${n} ${n === 1 ? 'part' : 'parts'}` }, () => { paintRows(); paint(); })], 'A part run twice side by side keeps working when one copy fails'),
          h('fieldset', { class: 'w-set' }, h('legend', null, 'Each part'), rows)],
        right: [one, figure('Downtime in a year at each level', bars, 'Each extra nine cuts the downtime to a tenth. The bars shrink by even steps because the scale is drawn in tens'),
          figure('What one request passes through', chain, 'Parts in a row multiply, so three parts at 99.9% each make 99.7% together. Two copies side by side fail only when both fail'), all] });
      paintRows(); paint(); } },

  capacity: { title: 'From users to servers', school: 'software', x: 'Turn a count of users into requests a second, then into servers and a monthly cost.',
    mount(host, app) { const { h, f, rate, out, tiles, slider, check, set, figure, shell } = kit(app);
      const v = { users: 1500, perUser: 25, peak: 5, perServer: 60, headroom: 0.3, price: 60, spare: true };
      const res = tiles(), rack = h('div', { class: 'wt-servers' }), fig = figure('The servers at the busiest moment', rack);
      const paint = () => { const P = capacityPlan(v), shown = Math.min(40, P.servers), carry = Math.ceil(P.peak / P.usable - 1e-9), pctBusy = clamp(P.busy, 0, 1) * 100;
        res.replaceChildren(out('Average requests a second', rate(P.avg), { note: `${f(v.users * v.perUser)} requests in the busy hour, spread over 3,600 seconds` }), out('Peak requests a second', rate(P.peak), { note: `${v.peak} times the average` }),
          out('Servers needed', f(P.servers), { key: true, note: P.servers > P.bare ? 'One would carry the load. The second is the spare, so losing a server does not stop the product' : `Each one is asked for no more than ${rate(P.usable)} requests a second` }),
          out('Cost a month', f(P.cost, 'usd')), out('Cost for each user', f(P.perUser, P.perUser < 0.1 ? 'usd3' : 'usd2')));
        rack.replaceChildren(...Array.from({ length: shown }, (_, i) => h('div', { class: 'wt-srv' + (i >= carry ? ' wt-spare' : ''), title: `Server ${i + 1}` }, h('i', { style: { height: pctBusy + '%' } }), h('u', { style: { bottom: (1 - v.headroom) * 100 + '%' } }))),
          ...(P.servers > shown ? [h('span', { class: 'chip' }, `+${f(P.servers - shown)} more`)] : []));
        rack.setAttribute('role', 'img'); rack.setAttribute('aria-label', `${f(P.servers)} servers, each ${f(P.busy, 'pct0')} busy at the peak`);
        fig.cap(`Each box is one server. The fill is how busy it is at the peak, ${f(P.busy, 'pct0')} here. The dashed line is the most you are willing to ask of it`); };
      shell(host, { reset: () => WIDGETS.capacity.mount(host, app),
        left: [set('The load', [slider(v, { id: 'users', label: 'Active users in the busy hour', list: ladder(100, 1e6) }, paint), slider(v, { id: 'perUser', label: 'Requests from each user an hour', min: 1, max: 200 }, paint),
          slider(v, { id: 'peak', label: 'Peak, compared with the average', min: 1, max: 20, step: 0.5, show: (x) => `${x} times` }, paint)], 'A request is one ask from the browser to the server: load a page, save a form, fetch a list'),
        set('One server', [slider(v, { id: 'perServer', label: 'Requests it handles a second', min: 10, max: 500, step: 10 }, paint), slider(v, { id: 'headroom', label: 'Headroom, the share kept free', min: 0, max: 0.7, step: 0.05, show: (x) => f(x, 'pct0') }, paint),
          slider(v, { id: 'price', label: 'Price a month', min: 10, max: 500, step: 10, show: (x) => f(x, 'usd') }, paint), check(v, { id: 'spare', label: 'Keep a spare, never fewer than 2' }, paint)])],
        right: [res, fig] });
      paint(); } },

  cacheSim: { title: 'What a cache buys', school: 'software', x: 'A cache keeps recent answers close by. See how the share of requests it answers changes the speed and the load on the database.',
    mount(host, app) { const { f, rate, out, tiles, slider, set, figure, canvas, viz, shell, h } = kit(app);
      const v = { rps: 200, hit: 0.8, hitMs: 2, dbMs: 40 }, N = 30, rank = (i) => (((i * 7) % N) + 0.5) / N;
      const res = tiles(), cv = canvas('Requests splitting between the cache and the database'), cmp = h('div'); let geo = null, dots = [], clock = 0, last = 0, live = false, idle = 0;
      const place = () => { if (geo) dots.forEach((c, i) => { const p = geo((i / N + clock) % 1, rank(i) < v.hit); c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1)); }); };
      const paint = () => { const S = cacheStats(v);
        res.replaceChildren(out('Average response time', f(S.avgMs, 'ms'), { key: true, note: `${f(S.without, 'ms')} with no cache` }), out('Database queries a second', rate(S.dbQps), { note: `Down from ${f(v.rps)}` }), out('Load taken off the database', f(S.removed, 'pct0')));
        cv.set((W) => { const H = 222, x0 = 14, x1 = W - 14, xs = x0 + (x1 - x0) * 0.3, xe = x0 + (x1 - x0) * 0.52, mx = (xs + xe) / 2, ym = 115, yc = 70, yd = 160, wide = (share) => 6 + 28 * share;
          const lane = (y, c, share) => `<path d="M${xs} ${ym} C${mx} ${ym} ${mx} ${y} ${xe} ${y} L${x1} ${y}" fill="none" stroke="${c}" stroke-width="${wide(share)}" stroke-linecap="round" opacity=".2"/>`;
          // a dot rides the same curve the lane is drawn with: straight in, round the bend, straight out
          geo = (t, hit) => { const y = hit ? yc : yd, a = xs - x0, b = (xe - xs) * 1.3, s = t * (a + b + x1 - xe); if (s < a) return [x0 + s, ym]; if (s < a + b) { const k = (s - a) / b; return [xs + (xe - xs) * (1.5 * k - 1.5 * k * k + k * k * k), ym + (y - ym) * (3 * k * k - 2 * k * k * k)]; } return [xe + s - a - b, y]; };
          let g = `<path d="M${x0} ${ym} L${xs} ${ym}" fill="none" stroke="var(--s-n)" stroke-width="34" stroke-linecap="round" opacity=".2"/>` + (v.hit > 0 ? lane(yc, 'var(--s-a)', v.hit) : '') + lane(yd, 'var(--s-d)', 1 - v.hit);
          g += `<text class="lbl" x="${x0}" y="${ym - 26}">Requests</text><text x="${x0}" y="${ym + 38}">${esc(f(v.rps))} a second</text>`;
          g += `<text class="lbl" x="${x1}" y="22" text-anchor="end">Answered from cache</text><text x="${x1}" y="38" text-anchor="end">${esc(f(v.hit, 'pct0'))}, ${esc(rate(S.cacheQps))} a second, ${esc(f(v.hitMs, 'ms'))} each</text>`;
          g += `<text class="lbl" x="${x1}" y="198" text-anchor="end">Goes to database</text><text x="${x1}" y="214" text-anchor="end">${esc(f(1 - v.hit, 'pct0'))}, ${esc(rate(S.dbQps))} a second, ${esc(f(v.dbMs, 'ms'))} each</text>`;
          for (let i = 0; i < N; i++) g += `<circle class="wt-dot" r="4" fill="var(--s-${rank(i) < v.hit ? 'a' : 'd'})" stroke="var(--surface)" stroke-width="1.5"/>`;
          return { h: H, g, label: `${f(v.hit, 'pct0')} of requests are answered from the cache and ${f(1 - v.hit, 'pct0')} go to the database`, after: (el) => { dots = [...el.querySelectorAll('.wt-dot')]; place(); } }; });
        cmp.replaceChildren(viz({ kind: 'bars', title: 'Average time for one request', fmt: 'ms', multi: true, cap: 'Every request the cache answers is one the database never sees. The gain grows fast as the hit rate nears 100%',
          items: [{ label: 'With no cache', v: S.without, tone: 'd' }, { label: 'With the cache', v: S.avgMs, tone: 'a' }] })); };
      // the dots drift along while the widget is on the page. Reduced motion gets the still picture
      const tick = (ts) => { if (cv.el.isConnected) live = true; else if (live || ++idle > 600) return; if (last) clock = (clock + Math.min(0.1, (ts - last) / 1000) * 0.09) % 1; last = ts; place(); requestAnimationFrame(tick); };
      shell(host, { reset: () => WIDGETS.cacheSim.mount(host, app),
        left: [set('Traffic', [slider(v, { id: 'rps', label: 'Requests a second', list: ladder(10, 5000) }, paint), slider(v, { id: 'hit', label: 'Cache hit rate, the share it can answer', min: 0, max: 0.99, step: 0.01, show: (x) => f(x, 'pct0') }, paint)]),
          set('Speed', [slider(v, { id: 'hitMs', label: 'Time for a cache hit', min: 1, max: 20, show: (x) => f(x, 'ms') }, paint), slider(v, { id: 'dbMs', label: 'Time for a database read', min: 5, max: 500, step: 5, show: (x) => f(x, 'ms') }, paint)], 'ms is a millisecond, a thousandth of a second')],
        right: [res, figure('Where each request goes', cv.el), cmp] });
      paint(); if (!still() && typeof requestAnimationFrame === 'function') requestAnimationFrame(tick); } },

  queueSim: { title: 'A queue under load', school: 'software', x: 'Jobs arrive, workers take them one at a time. Watch what an hour looks like when the workers can keep up, and when they cannot.',
    mount(host, app) { const { h, f, rate, out, tiles, slider, set, figure, canvas, shell } = kit(app);
      const v = { perMin: 60, workers: 4, secsEach: 3, spike: false };
      const res = tiles(), cv = canvas('Backlog over one hour'), fig = figure('Jobs waiting, minute by minute', cv.el);
      const spikeBtn = h('button', { class: 'btn', type: 'button', 'aria-pressed': 'false', onclick: () => { v.spike = !v.spike; spikeBtn.setAttribute('aria-pressed', String(v.spike)); spikeBtn.textContent = v.spike ? 'Remove the spike' : 'Add a spike'; paint(); } }, 'Add a spike');
      const paint = () => { const Q = simulateQueue(v), u = Q.utilisation;
        res.replaceChildren(out('Jobs the workers can finish a minute', rate(Q.capacity), { note: `${v.workers} ${v.workers === 1 ? 'worker' : 'workers'}, ${v.secsEach} s a job` }),
          out('How busy the workers are', f(u, 'pct0'), { key: true, status: Q.grows ? ['bad', 'More arrives than can be done. The backlog grows without limit'] : u > 0.999 ? ['warn', 'Exactly at the limit. Any backlog stays forever'] : u >= 0.85 ? ['warn', 'Close to the limit. A backlog drains slowly'] : ['good', 'Below the limit. A backlog drains'] }),
          out('Biggest backlog', `${f(Q.maxBacklog)} jobs`), out('Longest wait', span(Q.longestWait / 3600), { note: Q.endBacklog > 0.5 ? `${f(Q.endBacklog)} jobs still waiting at the end, ${span(Q.endWait / 3600)} behind` : 'Nothing is waiting at the end of the hour' }));
        cv.set((W) => { const H = W < 420 ? 230 : 270, L = 46, R = 16, T = 18, B = 32, top = niceMax(Math.max(10, Q.maxBacklog)), X = (t) => L + ((W - L - R) * t) / 60, Y = (q) => T + (H - T - B) * (1 - q / top), c = Q.grows ? 'var(--s-d)' : 'var(--s-a)'; let g = '';
          if (v.spike) g += `<rect x="${X(SPIKE.from)}" y="${T}" width="${X(SPIKE.to) - X(SPIKE.from)}" height="${H - T - B}" fill="var(--warn-bg)"/><text x="${X((SPIKE.from + SPIKE.to) / 2)}" y="${T + 14}" text-anchor="middle">Spike</text>`;
          const cuts = Math.round(top / 10 ** Math.floor(Math.log10(top))) === 2 ? 4 : 5; // 5 even steps, or 4 when the top is 2, 20, 200
          for (let i = 0; i <= cuts; i++) { const q = (top * i) / cuts; g += `<line class="gridl" x1="${L}" x2="${W - R}" y1="${Y(q)}" y2="${Y(q)}"/><text x="${L - 8}" y="${Y(q) + 4}" text-anchor="end">${esc(f(q, 'compact'))}</text>`; }
          for (const t of [0, 15, 30, 45, 60]) g += `<text x="${X(t)}" y="${H - B + 18}" text-anchor="${t === 60 ? 'end' : t ? 'middle' : 'start'}">${t ? t : '0 min'}</text>`;
          const pts = Q.backlog.map((q, t) => `${X(t).toFixed(1)} ${Y(q).toFixed(1)}`), ey = Y(Q.endBacklog);
          g += `<path d="M${X(0)} ${Y(0)} L${pts.join(' L')} L${X(60)} ${Y(0)} Z" fill="${c}" opacity=".12"/><path d="M${pts.join(' L')}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/><line class="axis" x1="${L}" x2="${W - R}" y1="${Y(0)}" y2="${Y(0)}"/>`;
          g += `<circle cx="${X(60)}" cy="${ey}" r="4.5" fill="${c}" stroke="var(--surface)" stroke-width="2"/><text class="lbl wt-halo" x="${X(60) - 8}" y="${clamp(ey - 10, T + 12, H - B - 8)}" text-anchor="end">${Q.maxBacklog < 0.5 ? 'No backlog' : esc(f(Q.endBacklog)) + ' waiting'}</text>`;
          return { h: H, g, label: `Backlog over 60 minutes. The biggest is ${f(Q.maxBacklog)} jobs and ${f(Q.endBacklog)} are waiting at the end` }; });
        fig.cap(Q.grows ? `Each minute ${f(v.perMin)} jobs arrive and only ${rate(Q.capacity)} get done, so the line keeps climbing for as long as that lasts` : Q.maxBacklog < 0.5 ? 'The workers finish jobs faster than they arrive, so nothing waits. Add a spike, or slow the workers down, to see a backlog form' : Q.endBacklog > 0.5 ? 'The spike is over, but the workers have little to spare, so the backlog it left drains slowly' : 'The spike built a backlog. Once it passed, the spare capacity drained it'); };
      shell(host, { reset: () => WIDGETS.queueSim.mount(host, app),
        left: [set('Jobs coming in', [slider(v, { id: 'perMin', label: 'Jobs arriving a minute', min: 5, max: 600, step: 5 }, paint), h('div', { class: 'field wide' }, spikeBtn)], 'The spike triples arrivals from minute 15 to minute 25'),
          set('Workers', [slider(v, { id: 'workers', label: 'Number of workers', min: 1, max: 20 }, paint), slider(v, { id: 'secsEach', label: 'Time each job takes', min: 1, max: 60, show: (x) => `${x} s` }, paint)], 'A worker is a program that takes one job at a time off the queue')],
        right: [res, fig] });
      paint(); } },

  latencyBudget: { title: 'Where the time goes', school: 'software', x: 'One request, cut into the steps that make it up. Find the slice worth fixing.',
    mount(host, app) { const { h, f, out, tiles, slider, set, figure, canvas, shell } = kit(app);
      const v = { dns: 20, tls: 60, net: 80, app: 50, dbN: 4, dbMs: 15, api: 200, render: 150 }, ids = Object.keys(SLICES);
      const res = tiles(), cv = canvas('One request as a stacked bar'), key = h('div', { class: 'seg-legend' }), t = (ms) => (ms >= 1000 ? f(ms / 1000, 'sec') : f(ms, 'ms'));
      const paint = () => { const B = latencyBudget(v), total = B.total;
        res.replaceChildren(out('Total time', t(total), { key: true, status: total <= 100 ? ['good', 'Feels instant'] : total < 1000 ? ['good', 'Noticed, but fine'] : total < 3000 ? ['warn', 'Feels slow'] : ['bad', 'People leave'] }),
          out('Biggest slice', total ? SLICES[B.biggest.id] : '-', { words: true, note: total ? `${t(B.biggest.ms)}, ${f(B.biggest.ms / total, 'pct0')} of the total. Start here` : null }),
          total < 1000 ? out('Left before it feels slow', t(1000 - total)) : out('Over the one second mark by', t(total - 1000)));
        // on top the request stretched to the full width, so thin slices can be read. Under it the same request at its true size on a scale of seconds
        cv.set((W) => { const L = 8, R = 8, M = Math.max(3300, total * 1.04), X = (ms) => L + ((W - L - R) * ms) / M, F = (ms) => L + ((W - L - R) * ms) / (total || 1), y1 = 70, gap = W > 400 ? 1 : 0; let g = '', words2 = '', at = 0;
          if (!total) g += `<rect x="${L}" y="6" width="${W - L - R}" height="34" rx="6" fill="var(--wash)" stroke="var(--line-2)"/>`;
          else g += `<path d="M${L} 42 L${W - R} 42 L${X(total)} ${y1 - 2} L${L} ${y1 - 2} Z" fill="var(--raised)"/>`;
          B.parts.forEach((p, i) => { if (p.ms > 0) g += `<rect x="${F(at)}" y="6" width="${Math.max(1, F(at + p.ms) - F(at) - gap)}" height="34" fill="${FILLS[i]}" tabindex="0" data-tip="${esc(`${SLICES[p.id]}: ${t(p.ms)}`)}"/><rect x="${X(at)}" y="${y1}" width="${Math.max(0.5, X(at + p.ms) - X(at))}" height="14" fill="${FILLS[i]}"/>`; at += p.ms; });
          [[0, 100, 'var(--good)'], [100, 1000, 'var(--s-n)'], [1000, 3000, 'var(--warn)'], [3000, M, 'var(--bad)']].forEach(([a, b, c]) => { g += `<rect x="${X(a)}" y="${y1 + 18}" width="${Math.max(0, X(b) - X(a) - 1)}" height="5" fill="${c}"/>`; });
          // each mark gets its own row, the furthest mark on the top row, so no line runs through another mark's words. The words go to the right of the line while there is room, otherwise to the left
          [[3000, '3 s, people leave'], [1000, '1 s, feels slow'], [100, '100 ms, feels instant']].forEach(([ms, words], row) => { const y = y1 + 42 + row * 16, x = X(ms), tw = words.length * 6.9, fits = x + 5 + tw <= W - R;
            g += `<line x1="${x}" x2="${x}" y1="${y1 - 4}" y2="${y - 4}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>`; words2 += `<text class="lbl wt-halo" x="${fits ? x + 5 : Math.max(x - 5, L + tw)}" y="${y}" text-anchor="${fits ? 'start' : 'end'}">${words}</text>`; });
          g += words2;
          return { h: y1 + 80, g, label: `One request takes ${t(total)}. The biggest slice is ${SLICES[B.biggest.id]}` }; });
        key.replaceChildren(...B.parts.map((p, i) => h('div', { style: { '--tone': FILLS[i] } }, h('i', { class: 'sw' }), h('span', null, SLICES[p.id] + (p.id === 'db' ? `, ${v.dbN} at ${v.dbMs} ms` : '')), h('em', null, `${t(p.ms)}, ${f(total ? p.ms / total : 0, 'pct0')}`)))); };
      const ms = (id, label, max, step) => slider(v, { id, label, min: 0, max, step, show: (x) => t(x) }, paint);
      shell(host, { reset: () => WIDGETS.latencyBudget.mount(host, app),
        left: [set('Getting there', [ms('dns', 'DNS lookup, finding the server\'s address', 200, 5), ms('tls', 'Connect and TLS, opening a private line', 300, 5), ms('net', 'Network travel, there and back', 400, 5)]),
          set('On the server', [ms('app', 'App code', 1000, 10), slider(v, { id: 'dbN', label: 'Database queries', min: 0, max: 40, half: true, show: (x) => `${x}` }, paint), slider(v, { id: 'dbMs', label: 'Time for each', min: 1, max: 200, half: true, show: (x) => f(x, 'ms') }, paint), ms('api', 'Outside API call, another company\'s service', 3000, 25)]),
          set('On the screen', [ms('render', 'Rendering in the browser', 2000, 25)])],
        right: [res, figure('One request, start to finish', [cv.el, key], 'The wide bar is the request stretched out so each slice can be read. The small bar under it is the same request at its true length. The marks are rules of thumb for how a wait feels')] });
      paint(); } },

  cloudBill: { title: 'A monthly cloud bill', school: 'software', x: 'Build a month of cloud costs line by line and see which line the money really goes to.',
    mount(host, app) { const { h, f, out, tiles, slider, pick, box, set, note, figure, segbar, shell } = kit(app);
      const v = { servers: 2, serverPrice: 150, dbPrice: 1200, storage: 1500, storagePrice: 0.023, transfer: 450, transferPrice: 0.09, workers: 3, workerPrice: 100, monitor: 525, docs: 180000, docPrice: 0.03, customers: 150 };
      const res = tiles(), body = h('div'), fig = figure('Where the month\'s money goes', body, 'Example prices, edit them to match your provider');
      const paint = () => { const B = cloudBill(v), good = ok(B.total);
        res.replaceChildren(out('Total a month', f(B.total, 'usd'), { key: true }), out('For each paying customer', f(B.perCustomer, 'usd2'), { note: `${f(v.customers)} customers share the bill` }),
          out('Biggest line', good ? BILL[B.biggest.id] : '-', { words: true, note: good && B.total ? `${f(B.biggest.cost, 'usd')}, ${f(B.biggest.cost / B.total, 'pct0')} of the bill` : null }));
        body.replaceChildren(...(good ? segbar('The bill by line', B.items.map((it, i) => ({ label: BILL[it.id], v: it.cost, fill: FILLS[i] })), 'usd') : [h('div', { class: 'empty' }, 'The picture needs a number in every price box')])); };
      const size = pick('Size', DB_SIZES.map(([p, words]) => [p, `${words}, ${f(p, 'usd')}`]), v.dbPrice, (p) => { dbBox.put(p); paint(); }), dbBox = box(v, { id: 'dbPrice', label: 'Price a month ($)', wide: true }, () => { size.mark(v.dbPrice); paint(); });
      const qty = (id, label, o) => slider(v, { id, label, half: true, ...o }, paint), price = (id, label) => box(v, { id, label }, paint);
      shell(host, { reset: () => WIDGETS.cloudBill.mount(host, app), head: 'Change any line',
        left: [note('Example prices, edit them to match your provider'),
          set(BILL.servers, [qty('servers', 'How many', { min: 1, max: 40 }), price('serverPrice', 'Each a month ($)')]), set(BILL.db, [size, dbBox]),
          set(BILL.storage, [qty('storage', 'Stored', { list: ladder(100, 50000), show: (x) => f(x, 'gb') }), price('storagePrice', 'For each GB ($)')]),
          set(BILL.transfer, [qty('transfer', 'Sent out', { list: ladder(10, 20000), show: (x) => f(x, 'gb') }), price('transferPrice', 'For each GB ($)')], 'Data your servers send out to the internet. Data coming in is usually free'),
          set(BILL.workers, [qty('workers', 'How many', { min: 0, max: 20 }), price('workerPrice', 'Each a month ($)')]), set(BILL.monitor, [box(v, { id: 'monitor', label: 'Price a month ($)', wide: true }, paint)]),
          set(BILL.ai, [qty('docs', 'Documents read', { min: 0, max: 1000000, step: 10000, show: (x) => f(x, 'compact') }), price('docPrice', 'For each document ($)')]),
          set('Customers', [slider(v, { id: 'customers', label: 'Paying customers', min: 10, max: 2000, step: 10 }, paint)])],
        right: [res, fig] });
      paint(); } },

  // ================= AI school =================
  neuron: { title: 'One neuron', school: 'ai', x: 'The smallest part of a neural network: multiply each input by a weight, add them up, and pass the total through one simple rule.',
    mount(host, app) { const { f, out, tiles, table, slider, pick, set, figure, canvas, shell, h } = kit(app);
      const v = { x0: 0.8, x1: 0.4, x2: 0.6, w0: 1.5, w1: -1, w2: 0.5, b: -0.3, act: 'sigmoid' }, NAMES = { step: 'Step', relu: 'ReLU', sigmoid: 'Sigmoid' };
      const res = tiles(), cv = canvas('One neuron'), sums = h('div');
      const paint = () => { const x = [v.x0, v.x1, v.x2], w = [v.w0, v.w1, v.w2], N = neuron({ x, w, b: v.b, act: v.act }), big = N.products.reduce((b, p, i) => (Math.abs(p) > Math.abs(N.products[b]) ? i : b), 0);
        res.replaceChildren(out('Weighted sum', sg(N.sum)), out('Output', sg(N.out), { key: true, note: v.act === 'step' ? 'Step is all or nothing: 1 when the sum is zero or more, otherwise 0' : v.act === 'relu' ? 'ReLU passes the sum through when it is above zero and gives 0 when it is not' : 'Sigmoid squeezes any sum into a number between 0 and 1' }),
          out('Biggest push', N.products[big] === 0 ? '-' : `Input ${big + 1}`, { note: N.products[big] === 0 ? null : `It moves the sum by ${sg(N.products[big])}, ${N.products[big] > 0 ? 'upward' : 'downward'}` }));
        cv.set((W) => { const wide = W >= 540, gw = wide ? W * 0.56 : W, H = wide ? 222 : 404, ix = 32, sx = gw * 0.58, ox = gw - 30, cy = 112, ys = [46, 112, 178]; let g = '';
          x.forEach((xi, i) => { const c = w[i] > 0 ? 'var(--s-a)' : 'var(--s-d)', x1 = ix + 18, x2 = sx - 30, lx = x1 + (x2 - x1) * 0.42, ly = ys[i] + (cy - ys[i]) * 0.42;
            g += w[i] === 0 ? `<line x1="${x1}" y1="${ys[i]}" x2="${x2}" y2="${cy}" stroke="var(--line-2)" stroke-width="1" stroke-dasharray="3 4"/>` : `<line x1="${x1}" y1="${ys[i]}" x2="${x2}" y2="${cy}" stroke="${c}" stroke-width="${(1 + 3.5 * Math.abs(w[i])).toFixed(1)}" stroke-linecap="round" opacity="${(0.35 + 0.65 * xi).toFixed(2)}"/>`;
            g += `<rect x="${lx - 21}" y="${ly - 10}" width="42" height="20" rx="10" fill="var(--surface)" stroke="var(--line)"/><text class="lbl" x="${lx}" y="${ly + 4}" text-anchor="middle">x ${sg(w[i], 1)}</text>`;
            g += `<circle cx="${ix}" cy="${ys[i]}" r="18" fill="var(--raised)" stroke="var(--line-2)" stroke-width="1.5"/><text class="lbl" x="${ix}" y="${ys[i] + 4}" text-anchor="middle">${sg(xi)}</text><text x="${ix}" y="${ys[i] - 23}" text-anchor="middle">in ${i + 1}</text>`; });
          g += `<line x1="${sx}" y1="38" x2="${sx}" y2="${cy - 30}" stroke="var(--ink-3)" stroke-width="1.5"/><rect x="${sx - 36}" y="14" width="72" height="24" rx="12" fill="var(--raised)" stroke="var(--line-2)"/><text class="lbl" x="${sx}" y="30" text-anchor="middle">bias ${sg(v.b, 1)}</text>`;
          g += `<circle cx="${sx}" cy="${cy}" r="30" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><text x="${sx}" y="${cy - 5}" text-anchor="middle">sum</text><text class="lbl" x="${sx}" y="${cy + 12}" text-anchor="middle">${sg(N.sum)}</text>`;
          g += arrow(sx + 31, cy, ox - 23, cy, 'var(--ink-3)') + `<text x="${(sx + ox) / 2 + 4}" y="${cy + 46}" text-anchor="middle">${NAMES[v.act]}</text>`;
          g += `<circle cx="${ox}" cy="${cy}" r="22" fill="var(--ink)"/><text x="${ox}" y="${cy + 4}" text-anchor="middle" style="fill:var(--page);font-weight:700">${sg(N.out)}</text><text x="${ox}" y="${cy - 28}" text-anchor="middle">out</text>`;
          // the rule, drawn as a curve with a dot where this neuron sits on it
          const px = wide ? gw + 34 : 36, pw = W - px - 14, py = wide ? 34 : 250, ph = wide ? 140 : 110, top = v.act === 'relu' ? 4 : 1, PX = (z) => px + (pw * (clamp(z, -4, 4) + 4)) / 8, PY = (y) => py + ph * (1 - clamp(y, 0, top) / top), pts = [];
          for (let k = 0; k <= 80; k++) { const z = -4 + k / 10; if (v.act === 'step' && k === 40) pts.push(`${PX(0)} ${PY(0)}`); pts.push(`${PX(z).toFixed(1)} ${PY(activate(v.act, z)).toFixed(1)}`); }
          g += `<text class="lbl" x="${px}" y="${py - 14}">The ${NAMES[v.act]} rule</text><line class="gridl" x1="${px}" x2="${px + pw}" y1="${PY(top)}" y2="${PY(top)}"/><line class="axis" x1="${px}" x2="${px + pw}" y1="${PY(0)}" y2="${PY(0)}"/><line class="axis" x1="${PX(0)}" x2="${PX(0)}" y1="${py}" y2="${py + ph}"/>`;
          g += `<text x="${px - 6}" y="${PY(top) + 4}" text-anchor="end">${top}</text><text x="${px - 6}" y="${PY(0) + 4}" text-anchor="end">0</text><text x="${px}" y="${py + ph + 16}">-4</text><text x="${PX(0)}" y="${py + ph + 16}" text-anchor="middle">0</text><text x="${px + pw}" y="${py + ph + 16}" text-anchor="end">sum 4</text>`;
          g += `<path d="M${pts.join(' L')}" fill="none" stroke="var(--s-b)" stroke-width="2.5" stroke-linejoin="round"/><line x1="${PX(N.sum)}" x2="${PX(N.sum)}" y1="${PY(0)}" y2="${PY(N.out)}" stroke="var(--ink-3)" stroke-width="1" stroke-dasharray="3 3"/><circle cx="${PX(N.sum)}" cy="${PY(N.out)}" r="6.5" fill="var(--s-c)" stroke="var(--surface)" stroke-width="2"/>`;
          return { h: H, g, label: `Three inputs give a weighted sum of ${sg(N.sum)}. After the ${NAMES[v.act]} rule the output is ${sg(N.out)}` }; });
        sums.replaceChildren(table(['Step', 'Working', 'Result'], [...x.map((xi, i) => [`Input ${i + 1} times its weight`, `${sg(xi)} x ${sg(w[i], 1)}`, sg(N.products[i])]), ['Bias', 'added as it is', sg(v.b)], { total: true, cells: ['Weighted sum', 'add the four lines', sg(N.sum)] }, { total: true, cells: ['Output', `${NAMES[v.act]} of ${sg(N.sum)}`, sg(N.out)] }])); };
      const inp = (i) => slider(v, { id: 'x' + i, label: `Input ${i + 1}`, min: 0, max: 1, step: 0.05, half: true, show: (x) => sg(x) }, paint), wt = (i) => slider(v, { id: 'w' + i, label: `Weight ${i + 1}`, min: -2, max: 2, step: 0.1, half: true, show: (x) => sg(x, 1) }, paint);
      shell(host, { reset: () => WIDGETS.neuron.mount(host, app),
        left: [set('Inputs and their weights', [0, 1, 2].flatMap((i) => [inp(i), wt(i)]), 'A weight says how much an input counts. Below zero, the input pushes the sum down'),
          set('Bias', [slider(v, { id: 'b', label: 'Bias, a number added every time', min: -2, max: 2, step: 0.1, show: (x) => sg(x, 1) }, paint)]),
          set('Activation', [pick('The rule applied to the sum', Object.entries(NAMES), v.act, (a) => { v.act = a; paint(); })])],
        right: [res, figure('The neuron', cv.el, 'A thick line is a large weight. Green lines push the sum up and red lines push it down. A network is millions of these wired together, and training is the search for good weights'), sums] });
      paint(); } },

  gradient: { title: 'Rolling downhill', school: 'ai', x: 'Training is rolling downhill on a curve of how wrong the model is. The learning rate is the size of each step.',
    mount(host, app) { const { h, f, out, tiles, slider, set, figure, canvas, shell } = kit(app);
      const v = { start: -0.4, rate: 0.3 }, X0 = -3.2, X1 = 3.1, TOP = 3.8; let trail = [], timer = null, left = 0;
      const res = tiles(), cv = canvas('The loss curve and the path taken'), now = () => trail[trail.length - 1], gone = () => Math.abs(now().x) > 3.6;
      const stop = () => { if (timer) clearInterval(timer); timer = null; left = 0; };
      const verdict = () => { const n = trail.length - 1, p = now(); if (gone()) return ['bad', 'The steps are too big. It flew off the chart']; if (!n) return null;
        if (Math.abs(p.slope) < 0.02 && Math.abs(p.x) > 1) return p.x < 0 ? ['good', 'Settled at the lowest point'] : ['warn', 'Settled in the shallow dip, not the lowest point'];
        if (n >= 6 && Math.abs(p.slope) > 0.1 && [0, 1, 2, 3, 4, 5].filter((k) => trail[n - k].slope * trail[n - k - 1].slope < 0).length >= 3) return ['warn', 'Bouncing from side to side without settling'];
        if (n >= 10 && v.rate <= 0.05) return ['warn', 'Crawling. It needs many more steps at this rate'];
        return null; };
      const paint = () => { const n = trail.length - 1, p = now(), off = gone();
        res.replaceChildren(out('Loss now', off ? 'Off the chart' : sg(p.loss, 3), { key: true, note: 'Loss is how wrong the model is. Lower is better' }), out('Slope here', off ? '-' : sg(p.slope, 3), { note: off ? null : Math.abs(p.slope) < 0.02 ? 'Flat, so the next step barely moves' : `Downhill is to the ${p.slope > 0 ? 'left' : 'right'}` }), out('Steps taken', String(n), { status: verdict() }));
        stepBtn.disabled = runBtn.disabled = off;
        cv.set((W) => { const H = W < 420 ? 250 : 290, L = 36, R = 12, T = 16, B = 30, X = (x) => L + ((W - L - R) * (clamp(x, X0, X1) - X0)) / (X1 - X0), Y = (y) => T + (H - T - B) * (1 - clamp(y, 0, TOP) / TOP), at = (q) => `${X(q.x).toFixed(1)} ${Y(Math.abs(q.x) > 3.3 ? TOP : q.loss).toFixed(1)}`; let g = '', curve = [];
          for (let y = 0; y <= 3; y++) g += `<line class="gridl" x1="${L}" x2="${W - R}" y1="${Y(y)}" y2="${Y(y)}"/><text x="${L - 8}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`;
          for (let k = 0; k <= 126; k++) { const x = X0 + (k * (X1 - X0)) / 126; curve.push(`${X(x).toFixed(1)} ${Y(lossAt(x)).toFixed(1)}`); }
          g += `<text x="${L}" y="${T - 4}">loss</text><text x="${W - R}" y="${H - 8}" text-anchor="end">value of one weight</text><path d="M${curve.join(' L')}" fill="none" stroke="var(--s-b)" stroke-width="2.5" stroke-linejoin="round"/>`;
          g += `<text x="${X(-2.19)}" y="${Y(lossAt(-2.19)) + 18}" text-anchor="middle">lowest point</text><text x="${X(1.72)}" y="${Y(lossAt(1.72)) + 18}" text-anchor="middle">shallow dip</text>`;
          const seen = trail.slice(-60); if (seen.length > 1) g += `<path d="M${seen.map(at).join(' L')}" fill="none" stroke="var(--ink-3)" stroke-width="1.2" stroke-dasharray="3 3"/>`;
          seen.slice(0, -1).forEach((q) => { g += `<circle cx="${at(q).split(' ')[0]}" cy="${at(q).split(' ')[1]}" r="3.5" fill="var(--s-c)" stroke="var(--surface)" stroke-width="1"/>`; });
          const [cx, cyy] = at(p).split(' '); g += `<circle cx="${cx}" cy="${cyy}" r="7" fill="var(--s-d)" stroke="var(--surface)" stroke-width="2"/>` + (off ? `<text class="lbl" x="${p.x < 0 ? L + 6 : W - R - 6}" y="${T + 26}" text-anchor="${p.x < 0 ? 'start' : 'end'}">off the chart</text>` : '');
          return { h: H, g, label: off ? `After ${n} steps the point has flown off the chart` : `After ${n} steps the loss is ${sg(p.loss, 3)}` }; }); };
      const fresh = () => { stop(); trail = descend({ start: v.start, rate: v.rate, steps: 0 }); paint(); };
      const step = () => { if (gone()) return; const x = stepDown(now().x, v.rate); trail.push({ x, loss: lossAt(x), slope: slopeAt(x) }); };
      // Run shows a step every moment or so. With reduced motion it jumps straight to the end
      const run = () => { if (timer) return; if (still()) { for (let i = 0; i < 20; i++) step(); paint(); return; } left = 20;
        timer = setInterval(() => { if (!cv.el.isConnected) { stop(); return; } step(); left--; paint(); if (!left || gone()) stop(); }, 140); };
      const stepBtn = h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { stop(); step(); paint(); } }, 'Step'), runBtn = h('button', { class: 'btn', type: 'button', onclick: run }, 'Run 20 steps');
      shell(host, { head: 'Set it up, then step',
        left: [set('The setup', [slider(v, { id: 'start', label: 'Starting point', min: -3, max: 3, step: 0.1, show: (x) => sg(x, 1) }, fresh), slider(v, { id: 'rate', label: 'Learning rate, the size of a step', list: [0.01, 0.02, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5], show: (x) => String(x) }, fresh)], 'Each step moves against the slope, by the slope times the learning rate. Moving either slider starts again'),
          h('div', { class: 'row' }, stepBtn, runBtn, h('button', { class: 'btn btn-quiet', type: 'button', onclick: fresh }, 'Reset')),
          h('p', { class: 'small muted' }, 'Try a rate of 0.01 (it crawls), 0.3 (it settles), 1.2 (it bounces) and 2 (it flies off). Then start at 2.5 and see where a good rate ends up')],
        right: [res, figure('The hill and the path', cv.el, 'The red dot is where the weight is now. The trail shows every step so far. Real training does this for billions of weights at once')] });
      fresh(); } },

  sampler: { title: 'Temperature', school: 'ai', x: 'A model does not pick the next word. It gives every candidate a chance, and two dials decide how adventurous the pick is.',
    mount(host, app) { const { h, f, out, tiles, slider, set, figure, shell } = kit(app);
      const v = { T: 1, p: 1 }; let seed = 7;
      const res = tiles(), bars = h('div', { class: 'bars' }), tally = h('div', { class: 'row', role: 'status' }), words = TOKENS.map((t) => t[0]), logits = TOKENS.map((t) => t[1]);
      const paint = () => { const raw = softmax(logits, v.T), cut = topP(raw, v.p), kept = cut.keep.filter(Boolean).length, picks = samplePicks(cut.probs, 20, seed), count = words.map((_, i) => picks.filter((k) => k === i).length), order = words.map((_, i) => i).filter((i) => count[i]).sort((a, b) => count[b] - count[a]);
        res.replaceChildren(out('Most likely next word', words[0], { key: true, note: `${f(cut.probs[0], 'pct')} chance of being picked` + (kept < words.length ? ', once the cut words are out' : '') }), out('Words still in play', `${kept} of ${words.length}`, { note: kept < words.length ? 'The rest are cut by top-p and can never be picked' : null }), out('Different words in 20 picks', String(order.length)));
        bars.replaceChildren(...words.map((wd, i) => h('div', { class: 'bar-row t-' + (cut.keep[i] ? 'a' : 'n') + (cut.keep[i] ? '' : ' wt-cut') }, h('span', { class: 'bl' }, wd, ' ', h('span', { class: 'small muted wt-score' }, `score ${sg(logits[i], 1)}`)), h('span', { class: 'bt' }, h('i', { style: { left: '0', width: Math.max(raw[i] * 100, 0.6) + '%' } })), h('span', { class: 'bv' }, cut.keep[i] ? f(raw[i], 'pct') : 'cut'))));
        tally.replaceChildren(...order.map((i) => h('span', { class: 'chip tone t-' + (i ? 'b' : 'a') }, h('b', null, wd(i)), ` ${count[i]} of 20`))); };
      const wd = (i) => words[i];
      shell(host, { reset: () => WIDGETS.sampler.mount(host, app),
        left: [set('The two dials', [slider(v, { id: 'T', label: 'Temperature', min: 0, max: 2, step: 0.05, show: (x) => sg(x) }, paint), slider(v, { id: 'p', label: 'Top-p', min: 0.1, max: 1, step: 0.05, show: (x) => sg(x) }, paint)],
          'Temperature 0 always takes the top word. Higher values flatten the chances, so unlikely words get picked more. Top-p keeps only the likeliest words whose chances add up to that share, and drops the rest'),
          h('div', { class: 'row' }, h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { seed += 1; paint(); } }, 'Sample 20 times')),
          h('p', { class: 'small muted' }, 'The same 20 draws are replayed while you move the dials, so you can see what each dial changes. Press the button for a new set of draws')],
        right: [res, figure('Chance of each next word', [h('div', { class: 'chipline wt-prompt' }, ['The', ' bank', ' approved', ' the'].map((t) => h('span', { class: 'tk t-n' }, h('em', null, t))), h('span', { class: 'tk t-c' }, h('em', null, ' ?'))), bars], 'The score is what the model gives each word before the dials. A greyed word has been cut by top-p'),
          figure('20 picks', tally, 'At a low temperature nearly every pick is the same word. Raise it and the tail starts to show up, banana included')] });
      paint(); } },

  embeddingMap: { title: 'A map of meaning', school: 'ai', x: 'An embedding turns a word into a position, so that words with close meanings sit close together. Pick a word and see its neighbours.',
    mount(host, app) { const { h, f, out, tiles, pick, set, figure, canvas, shell } = kit(app);
      const v = { word: 'bank', ctx: 'none' }, sid = 'wt' + ++seq; let refocus = false;
      const res = tiles(), cv = canvas('A map of 28 words');
      const sel = h('select', { class: 'input', id: sid, onchange: () => { v.word = sel.value; paint(); } }, mapPoints().map((p) => p.id).sort((a, b) => a.localeCompare(b)).map((id) => h('option', { value: id }, id)));
      const choose = (id, key) => { v.word = id; sel.value = id; refocus = key; paint(); };
      const paint = () => { const pts = mapPoints(v.ctx), me = pts.find((p) => p.id === v.word), near = nearest(pts, v.word, 4), ids = near.map((n) => n.id);
        res.replaceChildren(out('Picked word', v.word, { key: true, note: `A ${MAP_GROUPS[me.g][0].toLowerCase()} word` + (v.word === 'bank' && v.ctx === 'none' ? '. On its own it sits between money and the river, because it can mean either' : '') }),
          ...near.map((n, i) => out(`${i + 1}. ${n.id}`, sg(n.sim), { note: i ? null : 'Closeness: 1 is the same spot, 0 is far away' })));
        cv.set((W) => { const H = W < 420 ? 500 : 440, X = (x) => 14 + ((W - 28) * x) / 100, Y = (y) => 14 + ((H - 44) * y) / 130; let g = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="var(--raised)"/>`;
          near.forEach((n) => { const p = pts.find((q) => q.id === n.id); g += `<line x1="${X(me.x)}" y1="${Y(me.y)}" x2="${X(p.x)}" y2="${Y(p.y)}" stroke="var(--ink-3)" stroke-width="1.5" stroke-dasharray="4 4"/>`; });
          pts.forEach((p) => { const on = p.id === v.word, nb = ids.includes(p.id), tw = p.id.length * (on || nb ? 7.4 : 6.8) + 6, cx = X(p.x), cy = Y(p.y), tx = clamp(cx, tw / 2 + 4, W - tw / 2 - 4);
            g += `<g class="wt-word" tabindex="0" role="button" aria-pressed="${on}" aria-label="${esc(p.id)}, ${esc(MAP_GROUPS[p.g][0].toLowerCase())}${nb ? ', a close neighbour' : ''}" data-w="${esc(p.id)}"><rect class="wt-hit" x="${Math.min(tx - tw / 2, cx - 10)}" y="${cy - 10}" width="${Math.max(tw, 20)}" height="33" rx="6" fill="transparent"/>`
              + (on ? `<circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="var(--ink)" stroke-width="2"/>` : '') + `<circle cx="${cx}" cy="${cy}" r="${on ? 7 : 5.5}" fill="${MAP_GROUPS[p.g][1]}" stroke="var(--surface)" stroke-width="1.5"/><text class="${on || nb ? 'lbl' : ''}" x="${tx}" y="${cy + 19}" text-anchor="middle">${esc(p.id)}</text></g>`; });
          return { h: H, g, role: 'group', label: `A map of 28 words. ${v.word} is picked. Its closest words are ${ids.join(', ')}`, after: (el) => { if (refocus) { refocus = false; const t = el.querySelector(`[data-w="${v.word}"]`); if (t) t.focus(); } } }; }); };
      cv.el.addEventListener('click', (e) => { const t = e.target.closest && e.target.closest('[data-w]'); if (t) choose(t.getAttribute('data-w'), false); });
      cv.el.addEventListener('keydown', (e) => { const t = e.target.closest && e.target.closest('[data-w]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(t.getAttribute('data-w'), true); } });
      sel.value = v.word;
      shell(host, { reset: () => WIDGETS.embeddingMap.mount(host, app), head: 'Pick a word',
        left: [set('The word', [h('div', { class: 'field wide' }, h('label', { for: sid }, 'Word to look up'), sel)], 'You can also click a word on the map, or tab to it and press Enter'),
          set('One word, two meanings', [pick('The sentence around "bank"', [['none', 'The word alone'], ['money', 'deposit at the bank'], ['river', 'sat on the river bank']], v.ctx, (c) => { v.ctx = c; v.word = 'bank'; sel.value = 'bank'; paint(); })], 'A modern model places a word by the words around it, so the same word lands in a different spot in each sentence')],
        right: [figure('28 words, placed by meaning', [cv.el, h('div', { class: 'viz-legend' }, Object.values(MAP_GROUPS).map(([name, fill]) => h('span', { style: { '--tone': fill } }, h('i', { class: 'sw' }), name)))],
          'This is a flat picture with made-up positions. A real embedding places each word with hundreds or thousands of numbers, not two, and no one can draw that. The idea is the same: close together means close in meaning'), res] });
      paint(); } },

  contextWindow: { title: 'What fills the window', school: 'ai', x: 'Everything a model reads for one answer has to fit in its context window. See what takes up the room.',
    mount(host, app) { const { h, f, out, tiles, slider, pick, set, figure, canvas, shell } = kit(app);
      const v = { window: 200000, system: 2000, tools: 8000, chat: 20000, pages: 60, perPage: 800, answer: 8000 }, tok = (x) => f(x, 'tok');
      const res = tiles(), cv = canvas('The context window as one bar'), key = h('div', { class: 'seg-legend' }), hatch = 'wt' + ++seq;
      const paint = () => { const C = contextFill(v);
        res.replaceChildren(out('Tokens used', f(C.used, 'compact'), { note: `Of a window of ${f(v.window, 'compact')}` }),
          out('How full the window is', f(C.pct, 'pct0'), { key: true, status: C.over ? ['bad', `Over by ${f(C.over, 'compact')} tokens. Something has to be left out`] : C.pct >= 0.9 ? ['warn', 'Nearly full'] : ['good', 'It fits'] }),
          out('Pages of text it could still take', f(C.textPages), { note: `Or ${f(C.scanPages)} scanned pages. Example figures: about ${f(PAGE_TOKENS.text)} tokens for a page of text and ${f(PAGE_TOKENS.scan)} for a scanned page image` }));
        cv.set((W) => { const L = 8, R = 8, M = Math.max(v.window, C.used), X = (t) => L + ((W - L - R) * t) / M, y0 = 34, bh = 36, wx = X(v.window); let g = '', at = 0;
          g += `<rect x="${L}" y="${y0}" width="${wx - L}" height="${bh}" rx="6" fill="var(--wash)" stroke="var(--line-2)"/>`;
          C.parts.forEach((p, i) => { if (p.tok > 0) g += `<rect x="${X(at)}" y="${y0}" width="${Math.max(1, X(at + p.tok) - X(at))}" height="${bh}" fill="${FILLS[i]}" tabindex="0" data-tip="${esc(`${WINDOW_PARTS[p.id]}: ${tok(p.tok)}`)}"/>`; at += p.tok; });
          if (C.over) g += `<defs><pattern id="${hatch}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="var(--bad)"/><rect width="3" height="8" fill="var(--bad-bg)"/></pattern></defs><rect x="${wx}" y="${y0 - 3}" width="${X(C.used) - wx}" height="${bh + 6}" fill="url(#${hatch})" stroke="var(--bad)" stroke-width="1.5" tabindex="0" data-tip="${esc(`Does not fit: ${tok(C.over)}`)}"/><text class="lbl" x="${W - R}" y="${y0 + bh + 20}" text-anchor="end">${esc(f(C.over, 'compact'))} over</text>`;
          else if (wx - X(C.used) > 76) g += `<text x="${(X(C.used) + wx) / 2}" y="${y0 + bh / 2 + 4}" text-anchor="middle">${esc(f(C.left, 'compact'))} free</text>`;
          g += `<line x1="${wx}" x2="${wx}" y1="${y0 - 12}" y2="${y0 + bh + 8}" stroke="var(--ink)" stroke-width="2"/><text class="lbl" x="${wx > W / 2 ? wx - (C.over ? 6 : 0) : wx + 6}" y="${y0 - 16}" text-anchor="${wx > W / 2 ? 'end' : 'start'}">Window, ${esc(f(v.window, 'compact'))}</text><text x="${L}" y="${y0 + bh + 20}">0</text>`;
          return { h: 96, g, label: `${tok(C.used)} used of a ${tok(v.window)} window` + (C.over ? `, over by ${tok(C.over)}` : '') }; });
        key.replaceChildren(...C.parts.map((p, i) => h('div', { style: { '--tone': FILLS[i] } }, h('i', { class: 'sw' }), h('span', null, WINDOW_PARTS[p.id]), h('em', null, f(p.tok, 'compact'))))); };
      const t = (id, label, max, step) => slider(v, { id, label, min: 0, max, step, show: tok }, paint);
      shell(host, { reset: () => WIDGETS.contextWindow.mount(host, app),
        left: [set('The window', [pick('Window size, in tokens', [[200000, '200K'], [400000, '400K'], [1000000, '1M']], v.window, (w) => { v.window = w; paint(); })], 'A token is a piece of a word. 1,000 tokens is about 550 to 750 words, depending on the model'),
          set('Sent every time', [t('system', 'System prompt, the standing instructions', 20000, 500), t('tools', 'Tool definitions', 60000, 1000)]),
          set('This task', [t('chat', 'Conversation so far', 500000, 5000), slider(v, { id: 'pages', label: 'Document pages', min: 0, max: 2000, step: 10, half: true }, paint), slider(v, { id: 'perPage', label: 'Tokens a page', min: 200, max: 3000, step: 100, half: true }, paint), t('answer', 'Room kept for the answer', 64000, 1000)])],
        right: [res, figure('One request, filling the window', [cv.el, key], 'The answer needs room too. When the total passes the window edge, the striped red part is what does not fit')] });
      paint(); } },

  tokenCost: { title: 'What a task costs', school: 'ai', x: 'Models are billed by the token, and the tokens they write cost more than the tokens they read. Price one task, then a month of them.',
    mount(host, app) { const { h, f, out, tiles, slider, pick, box, check, set, note, figure, segbar, shell } = kit(app);
      const v = { inTok: 12000, outTok: 1500, tasks: 50000, inPrice: 3, outPrice: 15, cached: 0, batch: false }, small = (x) => f(x, x < 1 ? 'usd4' : 'usd2');
      const res = tiles(), body = h('div'), which = () => (Object.entries(MODEL_PRICES).find(([, p]) => p[0] === v.inPrice && p[1] === v.outPrice) || [null])[0];
      const paint = () => { const C = tokenCost(v), good = ok(C.perTask);
        res.replaceChildren(out('Cost for one task', small(C.perTask), { key: true }), out('Cost a month', f(C.perMonth, 'usd'), { note: `${f(v.tasks, 'compact')} tasks` }), out('Cost for 1,000 tasks', f(C.per1000, 'usd2')),
          out('Share that is output', f(C.outShare, 'pct0'), { note: good ? `${f(v.outTok / (v.inTok + v.outTok), 'pct0')} of the tokens, ${f(C.outShare, 'pct0')} of the cost` : null }));
        body.replaceChildren(...(good ? segbar('One task, by kind of token', [{ label: 'Input at full price', v: C.fresh, fill: FILLS[0] }, { label: 'Input read from cache', v: C.fromCache, fill: FILLS[6] }, { label: 'Output', v: C.output, fill: FILLS[2] }], 'usd4') : [h('div', { class: 'empty' }, 'The picture needs a number in both price boxes')])); };
      const priced = () => { preset.mark(which()); paint(); }, inBox = box(v, { id: 'inPrice', label: 'Input, for a million tokens ($)' }, priced), outBox = box(v, { id: 'outPrice', label: 'Output, for a million tokens ($)' }, priced);
      const preset = pick('Start from an example', [['small', 'Small model'], ['mid', 'Mid model'], ['large', 'Large model']], which(), (m) => { inBox.put(MODEL_PRICES[m][0]); outBox.put(MODEL_PRICES[m][1]); paint(); });
      const count = (id, label, lo, hi) => slider(v, { id, label, list: ladder(lo, hi), show: (x) => f(x, 'compact') }, paint);
      shell(host, { reset: () => WIDGETS.tokenCost.mount(host, app),
        left: [set('One task', [count('inTok', 'Input tokens, what the model reads', 100, 1e6), count('outTok', 'Output tokens, what it writes', 50, 64000), count('tasks', 'Tasks a month', 100, 1e7)]),
          set('Price', [preset, inBox, outBox], 'Example prices; check the provider\'s price page'),
          set('Ways to pay less', [slider(v, { id: 'cached', label: 'Input served from cache', min: 0, max: 0.95, step: 0.05, show: (x) => f(x, 'pct0') }, paint), check(v, { id: 'batch', label: 'Batch discount, 50% off' }, paint)],
            'Cached input is text the model has read before, such as a long standing prompt. It is charged here at 10% of the input price. A batch run waits in line for a result later, in return for half price')],
        right: [res, figure('What one task is made of', body, 'Example prices; check the provider\'s price page')] });
      paint(); } },

  evalThreshold: { title: 'Precision and recall', school: 'ai', x: 'A model gives each answer a score for how sure it is. Where you put the cut-off decides which mistakes you get.',
    mount(host, app) { const { h, f, out, tiles, slider, set, figure, canvas, shell } = kit(app);
      const v = { cut: 0.5 }, res = tiles(), cv = canvas('60 test files by score'), grid = h('div');
      const paint = () => { const C = confusion(EVAL_ITEMS, v.cut), cell = (n, name, words, tone) => h('td', { class: 't-' + tone }, h('b', { class: 'num' }, n), h('span', null, name), h('small', null, words));
        res.replaceChildren(out('Precision', f(C.precision, 'pct0'), { note: `When the model says yes, how often it is right: ${C.tp} of ${C.tp + C.fp}` }), out('Recall', f(C.recall, 'pct0'), { note: `Of the real bank statements, how many it says yes to: ${C.tp} of ${C.tp + C.fn}` }),
          out('Sent to a person', `${C.review} of ${EVAL_ITEMS.length}`, { key: true, note: 'Everything below the cut-off gets a human look' }));
        cv.set((W) => { const H = 256, L = 14, R = 14, mid = 132, r = W < 400 ? 3.4 : 5, pitch = 2 * r + 1.5, X = (s) => L + r + (W - L - R - 2 * r) * s, cx = X(v.cut - 0.005), up = [], down = []; let g = '';
          g += `<rect x="${L}" y="20" width="${Math.max(0, cx - L)}" height="${H - 58}" fill="var(--raised)"/><line class="axis" x1="${L}" x2="${W - R}" y1="${mid}" y2="${mid}"/>`;
          for (const [s, words, anchor] of [[0, '0, not sure', 'start'], [0.5, '0.5', 'middle'], [1, 'very sure, 1', 'end']]) g += `<text x="${X(s)}" y="${H - 22}" text-anchor="${anchor}">${words}</text>`;
          g += `<text x="${L + 4}" y="34">${cx - L > 96 ? 'A person checks' : ''}</text><text x="${W - R - 4}" y="34" text-anchor="end">${W - R - cx > 104 ? 'Model says yes' : ''}</text>`;
          // each dot sits at its exact score and takes the lowest free row, so it is always on the right side of the cut-off line
          EVAL_ITEMS.forEach((it) => { const x = X(it.score), rows = it.pos ? up : down; let k = rows.findIndex((last) => x - last >= pitch); if (k < 0) k = rows.length; rows[k] = x; const y = it.pos ? mid - 4 - (k + 0.5) * pitch : mid + 4 + (k + 0.5) * pitch, wrong = it.pos !== (it.score >= v.cut), c = it.pos ? 'var(--s-a)' : 'var(--s-d)';
            g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${wrong ? 'var(--surface)' : c}" stroke="${c}" stroke-width="${wrong ? 2 : 0}"/>`; });
          g += `<line x1="${cx}" x2="${cx}" y1="14" y2="${H - 40}" stroke="var(--ink)" stroke-width="2"/><text class="lbl" x="${clamp(cx, L + 34, W - R - 34)}" y="10" text-anchor="middle">cut-off ${sg(v.cut)}</text><text x="${W / 2}" y="${H - 5}" text-anchor="middle">how sure the model is</text>`;
          return { h: H, g, label: `60 test files along a line from 0 to 1. With the cut-off at ${sg(v.cut)}: ${C.tp} true positives, ${C.fp} false positives, ${C.fn} false negatives, ${C.tn} true negatives` }; });
        grid.replaceChildren(h('table', { class: 'mx wt-mx' }, h('thead', null, h('tr', null, h('th', null, ''), h('th', { scope: 'col' }, 'Model says yes'), h('th', { scope: 'col' }, 'Model says no'))),
          h('tbody', null, h('tr', null, h('th', { class: 'rowh', scope: 'row' }, 'Really yes'), cell(C.tp, 'True positive', 'a hit', 'good'), cell(C.fn, 'False negative', 'a miss', 'bad')), h('tr', null, h('th', { class: 'rowh', scope: 'row' }, 'Really no'), cell(C.fp, 'False positive', 'a false alarm', 'bad'), cell(C.tn, 'True negative', 'rightly passed over', 'good'))))); };
      shell(host, { reset: () => WIDGETS.evalThreshold.mount(host, app), head: 'Move the cut-off',
        left: [set('The test', [slider(v, { id: 'cut', label: 'Cut-off score', min: 0, max: 1, step: 0.01, show: (x) => sg(x) }, paint)],
          'A model looked at 60 uploaded files and scored how sure it is that each one is a bank statement. 30 really are. At or above the cut-off the model\'s yes is trusted. Below it, a person looks'),
          h('p', { class: 'small muted' }, 'Slide right: fewer false alarms, more misses, more work for people. Slide left: the model catches nearly everything and lets more wrong files through')],
        right: [res, figure('60 test files, placed by score', [cv.el, h('div', { class: 'viz-legend' }, h('span', { class: 't-a' }, h('i', { class: 'sw' }), 'Really a bank statement'), h('span', { class: 't-d' }, h('i', { class: 'sw' }), 'Not a bank statement'), h('span', null, h('i', { class: 'sw wt-hollow' }), 'Hollow: the model is wrong here'))],
          'The two groups overlap in the middle, so no cut-off gets everything right. You choose which mistake costs less'), figure('The four outcomes', grid)] });
      paint(); } },

  agentLoop: { title: 'An agent, one step at a time', school: 'ai', x: 'An agent is a model in a loop: think, call a tool, read what came back, decide what to do next. Step through one real task.',
    mount(host, app) { const { h, f, out, tiles, figure, canvas, shell } = kit(app);
      let at = 0, timer = null; const res = tiles(), cv = canvas('The agent loop'), log = h('ol', { class: 'wt-log', role: 'log', 'aria-live': 'polite', 'aria-label': 'What the agent has done so far' });
      const cur = () => AGENT_STEPS[at - 1], waiting = () => !!(cur() && cur().wait), done = () => at >= AGENT_STEPS.length, stop = () => { if (timer) clearInterval(timer); timer = null; };
      const paint = () => { const seen = AGENT_STEPS.slice(0, at), s = cur(), stage = s ? s.at : null;
        res.replaceChildren(out('Steps', `${at} of ${AGENT_STEPS.length}`), out('Tool calls', String(seen.reduce((a, x) => a + (x.calls || 0), 0))), out('Tokens used so far', f(seen.reduce((a, x) => a + x.tok, 0)), { key: true, note: 'Every step adds to the bill. A real agent also reads the whole history again at each step, so the true count climbs faster' }));
        nextBtn.textContent = waiting() ? 'Approve and send' : 'Next step'; nextBtn.disabled = done(); runBtn.disabled = done() || waiting() || !!timer;
        cv.set((W) => { const bw = clamp(W * 0.27, 66, 150), bh = 44, lx = 8, rx = W - 8 - bw, H = 214, sub = bw >= 118;
          const N = { model: [lx, 62, 'Model', 'thinks and decides'], tool: [rx, 14, 'Tool', 'does one job'], result: [rx, 110, 'Result', 'comes back as text'], person: [lx, 160, 'Person', 'says yes or no'] }, hot = (k) => stage === k, col = (k) => (hot(k) ? 'var(--accent)' : 'var(--ink-3)'); let g = '';
          g += arrow(lx + bw + 4, 74, rx - 4, 40, col('tool')) + arrow(rx + bw / 2, 14 + bh + 4, rx + bw / 2, 106, col('result')) + arrow(rx - 4, 128, lx + bw + 4, 94, hot('model') && at > 1 ? 'var(--accent)' : 'var(--ink-3)') + arrow(lx + bw / 2, 62 + bh + 4, lx + bw / 2, 156, col('person'), true);
          Object.entries(N).forEach(([k, [x, y, name, words]]) => { g += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${hot(k) ? 'var(--accent-soft)' : 'var(--raised)'}" stroke="${hot(k) ? 'var(--accent)' : 'var(--line-2)'}" stroke-width="${hot(k) ? 2.5 : 1.5}"/><text class="lbl" x="${x + bw / 2}" y="${y + (sub ? 19 : 27)}" text-anchor="middle">${name}</text>` + (sub ? `<text x="${x + bw / 2}" y="${y + 35}" text-anchor="middle">${words}</text>` : ''); });
          g += `<text x="${W / 2}" y="${H - 4}" text-anchor="middle">${!s ? 'Not started' : done() ? 'Finished' : waiting() ? 'Waiting for a person' : esc(s.kind)}</text>`;
          return { h: H, g, label: !s ? 'The loop: model, tool, result, back to the model. Not started' : `The loop, at step ${at}: ${s.kind}` }; });
        log.replaceChildren(...(seen.length ? seen.map((x, i) => h('li', { class: 't-' + x.tone, 'aria-current': i === at - 1 ? 'step' : null }, h('b', null, `${i + 1}. ${x.kind}`), x.tool ? h('code', null, `${x.tool}(${x.arg})`) : null, h('span', null, x.x))) : [h('li', { class: 't-n' }, h('span', null, 'Nothing yet. Press Next step'))])); };
      const next = () => { if (!done()) at += 1; };
      // Run plays a step every moment or so and always stops at the approval. With reduced motion it jumps straight there
      const run = () => { if (timer || done() || waiting()) return; if (still()) { do next(); while (!done() && !waiting()); paint(); return; }
        timer = setInterval(() => { if (!cv.el.isConnected) { stop(); return; } next(); if (done() || waiting()) stop(); paint(); }, 900); paint(); };
      const nextBtn = h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { stop(); next(); paint(); } }, 'Next step'), runBtn = h('button', { class: 'btn', type: 'button', onclick: run }, 'Run');
      shell(host, { head: 'The task',
        left: [h('p', null, AGENT_TASK), h('div', { class: 'row' }, nextBtn, runBtn, h('button', { class: 'btn btn-quiet', type: 'button', onclick: () => { stop(); at = 0; paint(); } }, 'Reset')),
          h('p', { class: 'small muted' }, 'The agent has four tools: search_files finds files, read_checklist reads what each file still needs, draft_message writes a message without sending it, and ask_person stops to get a yes from a human')],
        right: [res, figure('The loop', cv.el, 'The model never touches a file. It asks for a tool, reads the result as text, and goes round again until the task is done'), figure('What it has done so far', log)] });
      paint(); } },
};
