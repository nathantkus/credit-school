// Diagram engine. Every figure in a lesson is data: {t:"viz", kind:"flow", ...}.
// Box and arrow diagrams are HTML (text wraps), charts are SVG. Text always wears ink, colour sits on the mark.
import { h, rich, esc, fmt } from './ui.js';
import { evaluate } from './calc.js';

export const KINDS = ['flow', 'formula', 'stack', 'balance', 'tree', 'timeline', 'cycle', 'compare', 'tiles', 'matrix', 'anatomy', 'scale', 'segbar', 'bars', 'cols', 'line', 'waterfall', 'graph', 'seq', 'net', 'scatter', 'chips', 'code'];
export const TONES = ['a', 'b', 'c', 'd', 'n', 'good', 'warn', 'bad'];
const ORDER = ['a', 'b', 'c', 'd'];
const tone = (t, i) => 't-' + (TONES.includes(t) ? t : i === undefined ? 'n' : ORDER[i % 4]);
const F = (v, kind) => (typeof v === 'number' ? fmt(v, kind || 'num') : rich(v === undefined ? '' : v));
const num = (v) => (typeof v === 'string' ? evaluate(v, {}) : Number(v));

function box(o, i, extra) {
  return h('div', { class: `box ${tone(o.tone, i)} ${extra || ''}` }, h('b', { html: rich(o.h || '') }), o.x ? h('span', { html: rich(o.x) }) : null, o.v !== undefined ? h('em', { html: F(o.v, o.fmt) }) : null);
}
function dataTable(head, rows) {
  return h('div', { class: 'tablewrap viz-table', hidden: true }, h('table', { class: 't' }, h('thead', null, h('tr', null, head.map((c, i) => h('th', { class: i ? 'r' : null }, c)))),
    h('tbody', null, rows.map((r) => h('tr', null, r.map((c, i) => h('td', { class: i ? 'r' : null }, c)))))));
}
function svg(w, ht, inner) { const d = h('div', { class: 'scrollx' }); d.innerHTML = `<svg viewBox="0 0 ${w} ${ht}" role="img">${inner}</svg>`; return d; }
function niceMax(v) { if (v <= 0) return 1; const p = 10 ** Math.floor(Math.log10(v)); const m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
function countAxis(mx) { for (let p = 1; ; p *= 10) for (const m of [1, 2, 5]) { const st = m * p; if (mx / st <= 5) { const hi = st * Math.max(1, Math.ceil(mx / st)); return [hi, hi / st]; } } }
function niceAxis(mn, mx) { const span = mx - mn || 1; for (let p = 10 ** Math.floor(Math.log10(span) - 1); ; p *= 10) for (const m of [1, 2, 2.5, 5]) { const st = m * p; const lo = Math.floor(mn / st) * st; const hi = Math.ceil(mx / st) * st; if ((hi - lo) / st <= 6) return [lo, hi, Math.round((hi - lo) / st)]; } }
function ticks(lo, hi, n = 4) { const out = []; for (let i = 0; i <= n; i++) out.push(lo + ((hi - lo) * i) / n); return out; }
const short = (v, kind) => { if (kind && kind.startsWith('usd')) { const a = Math.abs(v); if (a === 0) return '$0'; if (a >= 1e6) return (v < 0 ? '-' : '') + '$' + (a / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M'; if (a >= 1e3) return (v < 0 ? '-' : '') + '$' + Math.round(a / 1e3) + 'K'; } return fmt(v, kind); };

const draw = {
  flow(s) { return h('ol', { class: 'flow' + (s.dir === 'v' ? ' v' : '') }, s.nodes.map((n, i) => h('li', null, box(n, s.mono ? undefined : i)))); },

  formula(s) {
    const kids = [];
    s.parts.forEach((p, i) => { if (i && p.op) kids.push(h('span', { class: 'op' }, p.op)); kids.push(box(p, i)); });
    kids.push(h('span', { class: 'op' }, '='), box(s.result, undefined, 'result'));
    return h('div', { class: 'formula' }, kids);
  },

  stack(s) {
    const total = s.layers.reduce((a, l) => a + (typeof l.v === 'number' ? l.v : 0), 0);
    const el = h('div', { class: 'stack' }, s.layers.map((l, i) => h('div', { class: `layer ${tone(l.tone, i)}`, style: s.scale && total ? { flex: `${l.v} 1 0` } : null },
      h('div', null, h('b', { html: rich(l.h) }), l.x ? h('span', { html: rich(l.x) }) : null), l.v !== undefined ? h('em', { html: F(l.v, l.fmt || s.fmt) + (s.share && total ? ` <span class="muted small">${fmt(l.v / total, 'pct0')}</span>` : '') }) : null)));
    if (s.scale) el.style.setProperty('--h', (s.height || 320) + 'px');
    return [s.top ? h('div', { class: 'stack-ends' }, h('span', null, s.top)) : null, el, s.bottom ? h('div', { class: 'stack-ends' }, h('span', null, s.bottom)) : null];
  },

  balance(s) {
    const side = (d, start) => { const total = d.items.reduce((a, l) => a + l.v, 0);
      return h('div', null, h('h4', null, h('span', null, d.h), h('span', { class: 'num' }, fmt(total, s.fmt || 'usd'))),
        h('div', { class: 'stack', style: { '--h': (s.height || 340) + 'px' } }, d.items.map((l, i) => h('div', { class: `layer ${tone(l.tone, i + start)}`, style: { flex: `${Math.max(l.v, total * 0.07)} 1 0` } },
          h('div', null, h('b', null, l.h), l.x ? h('span', { html: rich(l.x) }) : null), h('em', null, fmt(l.v, s.fmt || 'usd')))))); };
    return h('div', { class: 'balance' }, side(s.left, 0), side(s.right, 2));
  },

  tree(s) {
    const node = (n, depth) => h('li', null, n.edge ? h('span', { class: 'edge' }, n.edge) : null, box(n, n.tone ? undefined : depth), n.kids && n.kids.length ? h('ul', null, n.kids.map((k) => node(k, depth + 1))) : null);
    return h('div', { class: 'tree-wrap' }, h('ul', { class: 'tree' }, node(s.root, 0)));
  },

  timeline(s) { return h('ol', { class: 'tl' }, s.items.map((it, i) => h('li', { class: tone(it.tone, s.mono ? undefined : i) }, h('time', null, it.when), h('b', { html: rich(it.h) }), it.x ? h('span', { html: rich(it.x) }) : null))); },

  cycle(s) {
    const n = s.nodes.length; const R = 36; const el = h('div', { class: 'cycle' });
    let arcs = '';
    for (let i = 0; i < n; i++) { const a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + 0.42; const a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - 0.42;
      const p = (a) => `${50 + R * Math.cos(a)} ${50 + R * Math.sin(a)}`; const tip = [50 + R * Math.cos(a1), 50 + R * Math.sin(a1)]; const ang = (a1 * 180) / Math.PI + 90;
      arcs += `<path d="M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}" fill="none" stroke="var(--line-2)" stroke-width="0.6"/><path d="M -1.6 -1.2 L 0 1.4 L 1.6 -1.2" transform="translate(${tip[0]} ${tip[1]}) rotate(${ang - 90})" fill="none" stroke="var(--ink-3)" stroke-width="0.6"/>`; }
    el.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${arcs}</svg>`;
    s.nodes.forEach((nd, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; const b = box(nd, i); b.style.left = 50 + R * Math.cos(a) + '%'; b.style.top = 50 + R * Math.sin(a) + '%'; el.append(b); });
    if (s.center) el.append(h('div', { class: 'mid', html: rich(s.center) }));
    return el;
  },

  compare(s) { return h('div', { class: 'cmp' }, s.cols.map((c, i) => h('section', { class: `box ${tone(c.tone, i)}` }, h('b', { html: rich(c.h) }), c.x ? h('span', { html: rich(c.x) }) : null, h('ul', null, c.items.map((it) => h('li', { html: rich(it) })))))); },

  tiles(s) { return h('div', { class: 'tiles' }, s.items.map((t, i) => h('div', { class: `tile ${tone(t.tone, s.mono ? undefined : i)}` }, h('em', { html: F(t.v, t.fmt) }), h('b', { html: rich(t.label) }), t.note ? h('span', { html: rich(t.note) }) : null))); },

  matrix(s) {
    return [h('table', { class: 'mx' }, h('thead', null, h('tr', null, h('th', null, s.corner || ''), s.xs.map((x) => h('th', null, x)))),
      h('tbody', null, s.ys.map((y, r) => h('tr', null, h('th', { class: 'rowh' }, y), s.cells[r].map((c) => { const o = typeof c === 'object' ? c : { x: c }; return h('td', { class: o.tone ? tone(o.tone) : null, html: rich(o.x) }); }))))),
      s.xlabel || s.ylabel ? h('div', { class: 'mx-axis' }, [s.ylabel ? 'Rows: ' + s.ylabel : '', s.xlabel ? 'Columns: ' + s.xlabel : ''].filter(Boolean).join('. ')) : null];
  },

  anatomy(s) {
    return h('div', { class: 'doc' }, h('header', null, h('b', null, s.doc), s.sub ? h('span', null, s.sub) : null),
      s.rows.map((r) => r.sec ? h('div', { class: 'doc-row sec' }, h('span', null, ''), h('span', { style: { gridColumn: '2 / -1' } }, r.sec))
        : h('div', { class: 'doc-row' + (r.note || r.hl ? ` hl ${tone(r.tone || 'a')}` : '') }, h('span', { class: 'ln' }, r.line || ''), h('span', { class: 'lb', html: rich(r.label) }),
          h('span', { class: 'val', html: r.v === undefined ? '' : F(r.v, r.fmt || s.fmt || 'num') }), h('span', { class: 'note', html: r.note ? rich(r.note) : '' }))));
  },

  scale(s) {
    const span = s.max - s.min; let prev = s.min;
    const zones = s.zones.map((z, i) => { const w = ((z.to - prev) / span) * 100; prev = z.to; return h('div', { class: `zone ${tone(z.tone, i)}`, style: { flex: `0 0 calc(${w}% - 2px)` } }, h('span', null, z.label)); });
    const marks = (s.marks || []).map((m) => { const at = Math.min(100, Math.max(0, ((m.v - s.min) / span) * 100)); return h('div', { class: 'mark' + (at > 80 ? ' mark-end' : at < 20 ? ' mark-start' : ''), style: { left: `${at}%` } }, h('span', null, `${m.label} ${fmt(m.v, s.fmt || 'num2')}`)); }); // labels near an end hang inward so they stay on the card
    const el = h('div', { class: 'scale' }, marks, h('div', { class: 'zones' }, zones));
    const key = h('div', { class: 'scale-key' }, s.zones.map((z, i) => h('span', { class: tone(z.tone, i) }, h('i'), z.label))); // on a phone the zone names move here, where they have room
    // once on the page: keep every label inside the card, and lift a label onto a higher row when it would sit on top of another
    const place = () => { const box = el.getBoundingClientRect(); if (!box.width) return;
      const items = marks.map((m) => { const sp = m.firstChild; sp.style.transform = ''; m.style.setProperty('--up', '0px'); const r = sp.getBoundingClientRect(); const x = box.left + (parseFloat(m.style.left) / 100) * box.width; const dx = r.left < box.left ? box.left - r.left : r.right > box.right ? Math.max(box.left - r.left, box.right - r.right) : 0; if (dx) sp.style.transform = `translateX(${dx}px)`; return { m, x, l: r.left + dx, r: r.right + dx, ht: r.height }; }).sort((p, q) => q.x - p.x);
      const over = (lab, pin) => pin.x > lab.l - 4 && pin.x < lab.r + 4; // a label never sits on another marker's line
      const rows = []; for (const it of items) { let k = rows.findIndex((row, i) => row.every((o) => it.l > o.r + 10 || it.r < o.l - 10) && rows.slice(0, i).every((low) => low.every((o) => !over(o, it))) && rows.slice(i + 1).every((hi) => hi.every((o) => !over(it, o)))); if (k < 0) k = rows.push([]) - 1; rows[k].push(it); }
      let up = 0; for (const row of rows) { for (const it of row) it.m.style.setProperty('--up', up + 'px'); up += Math.max(...row.map((o) => o.ht)) + 4; }
      const pad = Math.round(up + 12) + 'px'; if (el.style.paddingTop !== pad) el.style.paddingTop = pad; };
    if (marks.length) { if (typeof ResizeObserver !== 'undefined') new ResizeObserver(place).observe(el); else if (typeof requestAnimationFrame !== 'undefined') requestAnimationFrame(place); }
    return [el, h('div', { class: 'scale-ends' }, h('span', null, fmt(s.min, s.fmt || 'num2')), h('span', null, fmt(s.max, s.fmt || 'num2'))), key];
  },

  segbar(s) {
    const total = s.segs.reduce((a, g) => a + g.v, 0);
    return [h('div', { class: 'seg', role: 'img', 'aria-label': s.title || 'Composition' }, s.segs.map((g, i) => h('i', { class: tone(g.tone, i), style: { flex: `${g.v} 1 0` }, tabindex: 0, 'data-tip': `${g.label}: ${fmt(g.v, s.fmt || 'usd')} (${fmt(g.v / total, 'pct')})` }))),
      h('div', { class: 'seg-legend' }, s.segs.map((g, i) => h('div', { class: tone(g.tone, i) }, h('i', { class: 'sw' }), h('span', null, g.label), h('em', null, `${fmt(g.v, s.fmt || 'usd')}, ${fmt(g.v / total, 'pct0')}`))),
        s.total !== false ? h('div', null, h('span', null, ''), h('span', null, s.totalLabel || 'Total'), h('em', null, fmt(total, s.fmt || 'usd'))) : null)];
  },

  bars(s) {
    const vals = s.items.map((i) => i.v).concat(s.ref ? [s.ref.v] : []); const hi = Math.max(0, ...vals); const lo = Math.min(0, ...vals); const span = hi - lo || 1; const zero = ((0 - lo) / span) * 100;
    const rows = s.items.map((it, i) => { const w = (Math.abs(it.v) / span) * 100; const left = it.v >= 0 ? zero : zero - w;
      return h('div', { class: `bar-row ${tone(it.tone, s.multi ? i : 0)}`, tabindex: 0, 'data-tip': `${it.label}: ${fmt(it.v, it.fmt || s.fmt)}${it.note ? '. ' + it.note : ''}` }, h('span', { class: 'bl', html: rich(it.label) }),
        h('span', { class: 'bt' }, h('i', { class: it.v < 0 ? 'neg' : null, style: { left: left + '%', width: Math.max(w, 0.6) + '%' } }), s.ref ? h('u', { style: { left: `calc(${((s.ref.v - lo) / span) * 100}% - 1px)` } }) : null), h('span', { class: 'bv' }, fmt(it.v, it.fmt || s.fmt))); });
    return [h('div', { class: 'bars' }, rows), s.ref ? h('div', { class: 'bars-ref' }, h('u'), `${s.ref.label} ${fmt(s.ref.v, s.fmt)}`) : null];
  },

  cols(s) {
    let L = 56; const W = 640, H = 300, Rr = 12, T = 14, B = 44; const all = s.series.flatMap((x) => x.vals); const lo = Math.min(0, ...all) < 0 ? -niceMax(-Math.min(...all)) : 0; const cnt = s.fmt === 'num' && lo === 0 ? countAxis(Math.max(0, ...all, s.ref ? s.ref.v : 0)) : null; const hi = cnt ? cnt[0] : niceMax(Math.max(0, ...all, s.ref ? s.ref.v : 0));
    L = Math.max(56, Math.round(Math.max(...ticks(lo, hi, cnt ? cnt[1] : 4).map((t) => String(short(t, s.fmt)).length)) * 6.6 + 14)); // room for the widest label on the left
    const y = (v) => T + (H - T - B) * (1 - (v - lo) / (hi - lo)); const gw = (W - L - Rr) / s.cats.length; const n = s.series.length; const bw = Math.min(24, (gw - 18) / n);
    let g = ''; for (const t of ticks(lo, hi, cnt ? cnt[1] : 4)) g += `<line class="gridl" x1="${L}" x2="${W - Rr}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${esc(short(t, s.fmt))}</text>`;
    s.cats.forEach((c, ci) => { const x0 = L + gw * ci + (gw - (bw + 2) * n + 2) / 2;
      s.series.forEach((sr, si) => { const v = sr.vals[ci]; if (v === null || v === undefined) return; const x = x0 + si * (bw + 2); const top = Math.min(y(v), y(0)); const ht = Math.max(Math.abs(y(v) - y(0)), 1); const r = Math.min(4, ht);
        const d = v >= 0 ? `M${x} ${y(0)} V${top + r} Q${x} ${top} ${x + r} ${top} H${x + bw - r} Q${x + bw} ${top} ${x + bw} ${top + r} V${y(0)} Z` : `M${x} ${y(0)} V${top + ht - r} Q${x} ${top + ht} ${x + r} ${top + ht} H${x + bw - r} Q${x + bw} ${top + ht} ${x + bw} ${top + ht - r} V${y(0)} Z`;
        g += `<path d="${d}" fill="var(--s-${ORDER.includes(sr.tone) ? sr.tone : ORDER[si % 4]})" tabindex="0" data-tip="${esc(`${sr.name}, ${c}: ${fmt(v, s.fmt)}`)}"/>`;
        if (n === 1 || s.labels) g += `<text class="lbl" x="${x + bw / 2}" y="${(v >= 0 ? top : top + ht + 14) - 5}" text-anchor="middle">${esc(short(v, s.fmt))}</text>`; });
      g += `<text x="${L + gw * ci + gw / 2}" y="${H - B + 18}" text-anchor="middle">${esc(c)}</text>`; });
    g += `<line class="axis" x1="${L}" x2="${W - Rr}" y1="${y(0)}" y2="${y(0)}"/>`;
    if (s.ref) g += `<line x1="${L}" x2="${W - Rr}" y1="${y(s.ref.v)}" y2="${y(s.ref.v)}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4"/><text class="lbl" x="${W - Rr}" y="${y(s.ref.v) - 6}" text-anchor="end">${esc(s.ref.label)} ${esc(fmt(s.ref.v, s.fmt))}</text>`;
    return { body: svg(W, H, g), legend: n > 1 ? s.series.map((sr, si) => [ORDER.includes(sr.tone) ? sr.tone : ORDER[si % 4], sr.name]) : null, table: [[s.xname || ''].concat(s.series.map((x) => x.name)), s.cats.map((c, i) => [c].concat(s.series.map((x) => fmt(x.vals[i], s.fmt))))] };
  },

  line(s) {
    let L = 56; const W = 640, H = 300, T = 14, B = 40; const need = s.series.length > 1 ? Math.round(Math.max(...s.series.map((x) => String(x.name).length)) * 7 + 18) : 86; const endNames = need <= 190; const Rr = endNames ? Math.max(86, need) : Math.max(30, Math.round(String(s.x[s.x.length - 1]).length * 3.4 + 8)); const all = s.series.flatMap((x) => x.vals).filter((v) => v !== null); const mx = Math.max(...all, s.ref ? s.ref.v : -Infinity); const mn = Math.min(...all, s.ref ? s.ref.v : Infinity);
    const lo = s.zero === false ? mn - (mx - mn) * 0.15 : Math.min(0, mn); const cnt = s.fmt === 'num' && s.zero !== false && lo === 0 ? countAxis(mx) : null; const hi = cnt ? cnt[0] : s.zero === false ? mx + (mx - mn) * 0.15 : niceMax(mx);
    const xs = (i) => L + ((W - L - Rr) * i) / Math.max(1, s.x.length - 1); const l0 = s.log ? Math.floor(Math.log10(mn) + 1e-9) : 0, l1 = s.log ? Math.max(l0 + 1, Math.ceil(Math.log10(mx) - 1e-9)) : 1; // log: each gridline is ten times the one below
    const y = s.log ? (v) => T + (H - T - B) * (1 - (Math.log10(v) - l0) / (l1 - l0)) : (v) => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
    const tk = s.log ? Array.from({ length: l1 - l0 + 1 }, (_, i) => 10 ** (l0 + i)).filter((_, i, a) => a.length <= 7 || i % 2 === 0 || i === a.length - 1) : ticks(lo, hi, cnt ? cnt[1] : 4);
    L = Math.max(56, Math.round(Math.max(...tk.map((t) => String(short(t, s.fmt)).length)) * 6.6 + 14)); // room for the widest label on the left
    let g = ''; for (const t of tk) g += `<line class="gridl" x1="${L}" x2="${W - Rr}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${esc(short(t, s.fmt))}</text>`;
    const every = Math.max(1, Math.ceil((s.x.length * (Math.max(...s.x.map((c) => String(c).length)) * 6.4 + 10)) / (W - L - Rr + 40))); // crowded labels: show every second or third, always the last
    s.x.forEach((c, i) => { if ((s.x.length - 1 - i) % every === 0) g += `<text x="${xs(i)}" y="${H - B + 20}" text-anchor="middle">${esc(c)}</text>`; });
    if (s.ref) g += `<line x1="${L}" x2="${W - Rr}" y1="${y(s.ref.v)}" y2="${y(s.ref.v)}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4"/><text class="lbl" x="${L + 4}" y="${y(s.ref.v) - 6}">${esc(s.ref.label)} ${esc(fmt(s.ref.v, s.fmt))}</text>`;
    s.series.forEach((sr, si) => { const c = `var(--s-${ORDER.includes(sr.tone) ? sr.tone : ORDER[si % 4]})`; const pts = sr.vals.map((v, i) => (v === null ? null : [xs(i), y(v)])).filter(Boolean);
      if (s.area && si === 0 && !s.log) g += `<path d="M${pts[0][0]} ${y(lo)} ${pts.map((p) => `L${p[0]} ${p[1]}`).join(' ')} L${pts[pts.length - 1][0]} ${y(lo)} Z" fill="${c}" opacity=".1"/>`;
      g += `<path d="M${pts.map((p) => `${p[0]} ${p[1]}`).join(' L')}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
      sr.vals.forEach((v, i) => { if (v !== null) g += `<circle cx="${xs(i)}" cy="${y(v)}" r="4.5" fill="${c}" stroke="var(--surface)" stroke-width="2" tabindex="0" data-tip="${esc(`${sr.name}, ${s.x[i]}: ${fmt(v, s.fmt)}`)}"/>`; });
      const last = pts[pts.length - 1]; if (endNames) g += `<text class="lbl" x="${last[0] + 10}" y="${last[1] + 4}">${esc(s.series.length > 1 ? sr.name : short(sr.vals[sr.vals.length - 1], s.fmt))}</text>`; });
    return { body: svg(W, H, g), legend: s.series.length > 1 ? s.series.map((sr, si) => [ORDER.includes(sr.tone) ? sr.tone : ORDER[si % 4], sr.name]) : null, table: [[s.xname || ''].concat(s.series.map((x) => x.name)), s.x.map((c, i) => [c].concat(s.series.map((x) => (x.vals[i] === null ? '' : fmt(x.vals[i], s.fmt)))))] };
  },

  waterfall(s) {
    let L = 56; const W = 640, H = 320, Rr = 12, T = 22, B = 64; let run = 0; const steps = s.items.map((it) => { let a, b; if (it.kind === 'start' || it.kind === 'total') { a = 0; b = it.v; run = it.v; } else { a = run; run += it.kind === 'sub' ? -Math.abs(it.v) : it.v; b = run; } return { ...it, a, b }; });
    const [lo, hi, nt] = niceAxis(Math.min(0, ...steps.map((x) => Math.min(x.a, x.b))), Math.max(0, ...steps.map((x) => Math.max(x.a, x.b)))); L = Math.max(56, Math.round(Math.max(...ticks(lo, hi, nt).map((t) => String(short(t, s.fmt || 'usd')).length)) * 6.6 + 14));
    const y = (v) => T + (H - T - B) * (1 - (v - lo) / (hi - lo)); const gw = (W - L - Rr) / steps.length; const bw = Math.min(46, gw - 14);
    let g = ''; for (const t of ticks(lo, hi, nt)) g += `<line class="gridl" x1="${L}" x2="${W - Rr}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${esc(short(t, s.fmt || 'usd'))}</text>`;
    steps.forEach((st, i) => { const x = L + gw * i + (gw - bw) / 2; const top = Math.min(y(st.a), y(st.b)); const ht = Math.max(Math.abs(y(st.a) - y(st.b)), 1.5); const solid = st.kind === 'start' || st.kind === 'total';
      const c = solid ? 'var(--ink)' : st.kind === 'sub' ? 'var(--s-d)' : 'var(--s-a)';
      g += `<rect x="${x}" y="${top}" width="${bw}" height="${ht}" rx="3" fill="${c}" tabindex="0" data-tip="${esc(`${st.label}: ${st.kind === 'sub' ? 'less ' : st.kind === 'add' ? 'plus ' : ''}${fmt(Math.abs(st.v), s.fmt || 'usd')}`)}"/>`;
      if (i < steps.length - 1) g += `<line x1="${x + bw}" x2="${x + gw}" y1="${y(st.b)}" y2="${y(st.b)}" stroke="var(--line-2)" stroke-width="1"/>`;
      g += `<text class="lbl" x="${x + bw / 2}" y="${top - 6}" text-anchor="middle">${esc((st.kind === 'sub' || (solid && st.v < 0) ? '-' : '') + short(Math.abs(st.v), s.fmt || 'usd'))}</text>`;
      const words = String(st.label).split(' '); const lines = ['']; for (const w of words) { if ((lines[lines.length - 1] + ' ' + w).trim().length > Math.max(9, Math.floor(gw / 6.4))) lines.push(w); else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim(); }
      lines.slice(0, 3).forEach((ln, k) => { g += `<text x="${x + bw / 2}" y="${H - B + 18 + k * 14}" text-anchor="middle">${esc(ln)}</text>`; }); });
    g += `<line class="axis" x1="${L}" x2="${W - Rr}" y1="${y(0)}" y2="${y(0)}"/>`;
    return { body: svg(W, H, g), legend: [['n', 'Starting and ending amounts', 'var(--ink)'], ['a', 'Adds'], ['d', 'Takes away']], table: [['Step', 'Amount', 'Running total'], steps.map((st) => [st.label, (st.kind === 'sub' ? '-' : '') + fmt(Math.abs(st.v), s.fmt || 'usd'), fmt(st.b, s.fmt || 'usd')])] };
  },

  graph(s) {
    const cols = Math.max(...s.nodes.map((n) => n.col + (n.span || 1) - 1), ...(s.zones || []).map((z) => z.col + (z.w || 1) - 1)); const el = h('div', { class: 'graph' + (s.zones ? ' zoned' : ''), style: { '--cols': cols } }); const map = {};
    (s.zones || []).forEach((z) => el.append(h('div', { class: `zone-box ${tone(z.tone || 'n')}`, style: { gridColumn: `${z.col} / span ${z.w || 1}`, gridRow: `${z.row} / span ${z.hgt || 1}` } }, h('span', null, z.h))));
    s.nodes.forEach((n, i) => { const b = box(n, n.tone ? undefined : i); b.style.gridColumn = n.span ? `${n.col} / span ${n.span}` : n.col; b.style.gridRow = n.row; map[n.id] = b; el.append(b); });
    const layer = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.append(layer);
    const paint = () => { const R = el.getBoundingClientRect(); if (!R.width) return; let g = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--ink-3)" stroke-width="1.6"/></marker></defs>';
      for (const e of s.edges || []) { const a = map[e.from].getBoundingClientRect(), b = map[e.to].getBoundingClientRect(); const ac = [a.left + a.width / 2 - R.left, a.top + a.height / 2 - R.top], bc = [b.left + b.width / 2 - R.left, b.top + b.height / 2 - R.top];
        const clip = (r, from, to) => { const dx = to[0] - from[0], dy = to[1] - from[1]; const sx = dx ? (r.width / 2 + 4) / Math.abs(dx) : Infinity, sy = dy ? (r.height / 2 + 4) / Math.abs(dy) : Infinity; const k = Math.min(sx, sy); return [from[0] + dx * k, from[1] + dy * k]; };
        const p1 = clip(a, ac, bc), p2 = clip(b, bc, ac);
        g += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="var(--ink-3)" stroke-width="1.6" ${e.dash ? 'stroke-dasharray="5 4"' : ''} marker-end="url(#ah)" ${e.both ? 'marker-start="url(#ah)"' : ''}/>`;
        if (e.label) { const w = e.label.length * 6.2 + 10; const mx = Math.min(Math.max((p1[0] + p2[0]) / 2, w / 2 + 1), Math.max(w / 2 + 1, R.width - w / 2 - 1)), my = (p1[1] + p2[1]) / 2; // a label stays inside the drawing
          g += `<rect x="${mx - w / 2}" y="${my - 9}" width="${w}" height="18" rx="9" fill="var(--surface)"/><text x="${mx}" y="${my + 4}" text-anchor="middle">${esc(e.label)}</text>`; } }
      layer.innerHTML = g; };
    new ResizeObserver(paint).observe(el); requestAnimationFrame(paint);
    // a label on an arrow between two boxes in the same row needs the gap between columns to be as wide as the label
    const rowOf = Object.fromEntries(s.nodes.map((n) => [n.id, n.row])); const longest = Math.max(0, ...(s.edges || []).filter((e) => e.label && rowOf[e.from] === rowOf[e.to]).map((e) => e.label.length));
    const gapX = Math.max(44, Math.round(longest * 6.2 + 10 + 32)); if (gapX > 44) el.style.columnGap = gapX + 'px';
    if (cols >= 5 || gapX > 44) { el.style.minWidth = (gapX > 44 ? cols * 116 + (cols - 1) * gapX : cols * 132) + 'px'; return h('div', { class: 'scrollx graph-scroll' }, el); }
    return el;
  },

  // who says what to whom, in order: actors across the top, one message a row
  seq(s) {
    const n = s.actors.length; const idx = Object.fromEntries(s.actors.map((a, i) => [a.id, i])); const el = h('div', { class: 'seq', style: { '--n': n } });
    el.append(h('div', { class: 'seq-lanes', 'aria-hidden': 'true' }, s.actors.map(() => h('i'))));
    s.actors.forEach((a, i) => { const b = box(a, i, 'seq-actor'); b.style.gridColumn = i + 1; el.append(b); });
    s.steps.forEach((st, k) => { const a = idx[st.from], b = idx[st.to === undefined ? st.from : st.to];
      if (a === b) { el.append(h('div', { class: `seq-self ${tone(s.actors[a].tone, a)}`, style: { gridColumn: a + 1 } }, h('u', null, k + 1), h('span', { html: rich(st.x) }))); return; }
      const lo = Math.min(a, b), span = Math.abs(a - b) + 1;
      el.append(h('div', { class: `seq-msg${b < a ? ' back' : ''}${st.dash ? ' dash' : ''}`, style: { gridColumn: `${lo + 1} / span ${span}`, '--pad': `${50 / span}%` } }, h('span', null, h('u', null, k + 1), h('em', { html: rich(st.x) })), h('i'))); });
    return h('div', { class: 'scrollx' }, el);
  },

  // a neural network drawn as layers of dots. Each layer shows at most 8 of its units
  net(s) {
    const L = s.layers.length; const W = 640, T = 14, colW = L > 1 ? (640 - 152) / (L - 1) : 300;
    // labels under each column wrap to the column's width, so neighbours never run into each other
    const wrap = (str, px) => { const max = Math.max(6, Math.floor((colW - 8) / px)); const out = ['']; for (const w of String(str || '').split(' ')) { const cur = out[out.length - 1]; if (cur && (cur + ' ' + w).length > max) out.push(w); else out[out.length - 1] = cur ? cur + ' ' + w : w; } return out.filter(Boolean); };
    const heads = s.layers.map((l) => wrap(l.h, 7.2)), subs = s.layers.map((l) => wrap(l.x, 6.3)); const hl = Math.max(1, ...heads.map((a) => a.length)), sl = Math.max(0, ...subs.map((a) => a.length));
    const B = 16 + hl * 16 + sl * 15, H = 250 + B; const xs = (i) => 76 + ((W - 152) * i) / Math.max(1, L - 1);
    const pos = s.layers.map((l, i) => { const n = Math.max(1, Math.min(l.n || 3, 8)); return Array.from({ length: n }, (_, k) => [xs(i), T + ((H - T - B) * (k + 0.5)) / n]); });
    let g = '';
    for (let i = 0; i < L - 1; i++) for (const a of pos[i]) for (const b of pos[i + 1]) g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--line-2)" stroke-width="1"/>`;
    s.layers.forEach((l, i) => { const c = `var(--s-${[...ORDER, 'n'].includes(l.tone) ? l.tone : ORDER[i % 4]})`; const r = Math.min(13, 100 / pos[i].length);
      pos[i].forEach((p) => { g += `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}" stroke="var(--surface)" stroke-width="2"/>`; });
      heads[i].forEach((t, k) => { g += `<text class="lbl" x="${xs(i)}" y="${H - B + 24 + k * 16}" text-anchor="middle">${esc(t)}</text>`; });
      subs[i].forEach((t, k) => { g += `<text x="${xs(i)}" y="${H - B + 24 + hl * 16 + k * 15}" text-anchor="middle">${esc(t)}</text>`; }); });
    return svg(W, H, g);
  },

  // points on two axes. bare: true hides the numbers, for maps where only closeness matters
  scatter(s) {
    const W = 640, H = 360, L = s.bare ? 16 : 62, Rr = 26, T = 16, B = s.bare ? 30 : 50; const xf = s.xfmt || s.fmt || 'num', yf = s.yfmt || s.fmt || 'num';
    const ax = (vals, zero) => { const [lo, hi, nt] = niceAxis(zero ? Math.min(0, ...vals) : Math.min(...vals), Math.max(...vals)); return hi === lo ? [lo, lo + 1, 1] : [lo, hi, nt]; };
    const [x0, x1, xn] = ax(s.points.map((p) => p.x), s.xzero), [y0, y1, yn] = ax(s.points.map((p) => p.y), s.yzero);
    const X = (v) => L + ((W - L - Rr) * (v - x0)) / (x1 - x0), Y = (v) => T + (H - T - B) * (1 - (v - y0) / (y1 - y0)); let g = '';
    if (!s.bare) { for (const t of ticks(y0, y1, yn)) g += `<line class="gridl" x1="${L}" x2="${W - Rr}" y1="${Y(t)}" y2="${Y(t)}"/><text x="${L - 8}" y="${Y(t) + 4}" text-anchor="end">${esc(short(t, yf))}</text>`;
      for (const t of ticks(x0, x1, xn)) g += `<text x="${X(t)}" y="${H - B + 18}" text-anchor="middle">${esc(short(t, xf))}</text>`; g += `<line class="axis" x1="${L}" x2="${W - Rr}" y1="${H - B}" y2="${H - B}"/>`; }
    else g += `<rect x="${L}" y="${T}" width="${W - L - Rr}" height="${H - T - B}" rx="10" fill="var(--raised)"/>`;
    if (s.xname) g += `<text x="${(L + W - Rr) / 2}" y="${H - 6}" text-anchor="middle">${esc(s.xname)}</text>`;
    if (s.yname) g += `<text x="${L}" y="${T - 4}">${esc(s.yname)}</text>`;
    for (const ln of s.links || []) { const a = s.points[ln[0]], b = s.points[ln[1]]; if (a && b) g += `<line x1="${X(a.x)}" y1="${Y(a.y)}" x2="${X(b.x)}" y2="${Y(b.y)}" stroke="var(--ink-3)" stroke-width="1.5" stroke-dasharray="4 4"/>`; }
    s.points.forEach((p, i) => { const c = `var(--s-${[...ORDER, 'n'].includes(p.tone) ? p.tone : 'a'})`; const right = X(p.x) < W * 0.72;
      g += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.big ? 8 : 6}" fill="${c}" stroke="var(--surface)" stroke-width="2" tabindex="0" data-tip="${esc(p.label + (s.bare ? '' : `: ${fmt(p.x, xf)}, ${fmt(p.y, yf)}`) + (p.note ? '. ' + p.note : ''))}"/>`;
      if (!p.quiet) g += `<text class="${p.big ? 'lbl' : ''}" x="${X(p.x) + (right ? 10 : -10)}" y="${Y(p.y) + 4}" text-anchor="${right ? 'start' : 'end'}">${esc(p.label)}</text>`; void i; });
    return { body: svg(W, H, g), legend: s.legend ? s.legend.map((l) => [l.tone, l.label]) : null, table: s.bare ? null : [['', s.xname || 'x', s.yname || 'y'], s.points.map((p) => [p.label, fmt(p.x, xf), fmt(p.y, yf)])] };
  },

  // a strip of small pieces: text cut into tokens, the parts of a prompt, items in a queue
  chips(s) {
    const rows = s.rows || [{ chips: s.chips }];
    return h('div', { class: 'chiprows' }, rows.map((r) => h('div', { class: 'chiprow' }, r.h ? h('b', { html: rich(r.h) }) : null, h('div', { class: 'chipline' + (s.join ? ' join' : '') }, r.chips.map((c, i) => { const o = typeof c === 'string' ? { x: c } : c;
      return h('span', { class: `tk ${tone(o.tone, i)}` }, h('em', null, o.x), o.sub !== undefined ? h('small', null, String(o.sub)) : null); })), r.x ? h('span', { class: 'chipnote', html: rich(r.x) }) : null)));
  },

  // a short piece of code, a request, a config file or a prompt, with notes beside the lines that matter
  code(s) {
    return h('div', { class: 'codeblock' }, s.lang ? h('header', null, s.lang) : null, s.lines.map((l, i) => { const o = typeof l === 'string' ? { x: l } : l;
      return h('div', { class: 'code-row' + (o.note || o.hl ? ` hl ${tone(o.tone || 'a')}` : '') }, h('span', { class: 'ln' }, i + 1), h('code', null, o.x), h('span', { class: 'note', html: o.note ? rich(o.note) : '' })); }));
  },
};

export function renderViz(spec) {
  const fn = draw[spec.kind];
  const fig = h('figure', { class: `viz viz-${spec.kind} enter` });
  if (!fn) { fig.append(h('div', { class: 'empty' }, `Unknown figure "${spec.kind}"`)); return fig; }
  let out; try { out = fn(spec); } catch (err) { fig.append(h('div', { class: 'empty' }, 'This figure could not be drawn: ' + err.message)); return fig; }
  const rich_ = out && !out.nodeType && !Array.isArray(out) ? out : { body: out };
  const head = h('div', { class: 'viz-head' }, h('span', { class: 'viz-title', html: rich(spec.title || '') }));
  let table = null;
  if (rich_.table) { table = dataTable(rich_.table[0], rich_.table[1]); const btn = h('button', { class: 'btn btn-sm btn-quiet vt-toggle', type: 'button', 'aria-expanded': 'false', onclick: () => { table.hidden = !table.hidden; btn.textContent = table.hidden ? 'Show table' : 'Hide table'; btn.setAttribute('aria-expanded', String(!table.hidden)); } }, 'Show table'); head.append(btn); }
  if (spec.title || table) fig.append(head);
  fig.append(h('div', { class: 'viz-body' }, rich_.body));
  if (rich_.legend) fig.append(h('div', { class: 'viz-legend' }, rich_.legend.map(([t, label, raw]) => h('span', { class: 't-' + t }, h('i', { class: 'sw', style: raw ? { background: raw } : null }), label))));
  if (table) fig.append(table);
  if (spec.cap) fig.append(h('figcaption', { html: rich(spec.cap) }));
  return fig;
}
export { num };
