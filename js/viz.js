// Diagram engine. Every figure in a lesson is data: {t:"viz", kind:"flow", ...}.
// Box and arrow diagrams are HTML (text wraps), charts are SVG. Text always wears ink, colour sits on the mark.
import { h, rich, esc, fmt } from './ui.js';
import { evaluate } from './calc.js';

export const KINDS = ['flow', 'formula', 'stack', 'balance', 'tree', 'timeline', 'cycle', 'compare', 'tiles', 'matrix', 'anatomy', 'scale', 'segbar', 'bars', 'cols', 'line', 'waterfall', 'graph'];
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
    const marks = (s.marks || []).map((m) => { const at = Math.min(100, Math.max(0, ((m.v - s.min) / span) * 100)); return h('div', { class: 'mark' + (at > 80 ? ' mark-end' : at < 20 ? ' mark-start' : ''), style: { left: `${at}%` } }, `${m.label} ${fmt(m.v, s.fmt || 'num2')}`); }); // labels near an end hang inward so they stay on the card
    return [h('div', { class: 'scale' }, marks, h('div', { class: 'zones' }, zones)), h('div', { class: 'scale-ends' }, h('span', null, fmt(s.min, s.fmt || 'num2')), h('span', null, fmt(s.max, s.fmt || 'num2')))];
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
    const W = 640, H = 300, L = 56, Rr = 12, T = 14, B = 44; const all = s.series.flatMap((x) => x.vals); const lo = Math.min(0, ...all) < 0 ? -niceMax(-Math.min(...all)) : 0; const cnt = s.fmt === 'num' && lo === 0 ? countAxis(Math.max(0, ...all, s.ref ? s.ref.v : 0)) : null; const hi = cnt ? cnt[0] : niceMax(Math.max(0, ...all, s.ref ? s.ref.v : 0));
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
    const W = 640, H = 300, L = 56, Rr = 86, T = 14, B = 40; const all = s.series.flatMap((x) => x.vals).filter((v) => v !== null); const mx = Math.max(...all, s.ref ? s.ref.v : -Infinity); const mn = Math.min(...all, s.ref ? s.ref.v : Infinity);
    const lo = s.zero === false ? mn - (mx - mn) * 0.15 : Math.min(0, mn); const cnt = s.fmt === 'num' && s.zero !== false && lo === 0 ? countAxis(mx) : null; const hi = cnt ? cnt[0] : s.zero === false ? mx + (mx - mn) * 0.15 : niceMax(mx);
    const xs = (i) => L + ((W - L - Rr) * i) / Math.max(1, s.x.length - 1); const y = (v) => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
    let g = ''; for (const t of ticks(lo, hi, cnt ? cnt[1] : 4)) g += `<line class="gridl" x1="${L}" x2="${W - Rr}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${esc(short(t, s.fmt))}</text>`;
    s.x.forEach((c, i) => { g += `<text x="${xs(i)}" y="${H - B + 20}" text-anchor="middle">${esc(c)}</text>`; });
    if (s.ref) g += `<line x1="${L}" x2="${W - Rr}" y1="${y(s.ref.v)}" y2="${y(s.ref.v)}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4"/><text class="lbl" x="${L + 4}" y="${y(s.ref.v) - 6}">${esc(s.ref.label)} ${esc(fmt(s.ref.v, s.fmt))}</text>`;
    s.series.forEach((sr, si) => { const c = `var(--s-${ORDER.includes(sr.tone) ? sr.tone : ORDER[si % 4]})`; const pts = sr.vals.map((v, i) => (v === null ? null : [xs(i), y(v)])).filter(Boolean);
      if (s.area && si === 0) g += `<path d="M${pts[0][0]} ${y(lo)} ${pts.map((p) => `L${p[0]} ${p[1]}`).join(' ')} L${pts[pts.length - 1][0]} ${y(lo)} Z" fill="${c}" opacity=".1"/>`;
      g += `<path d="M${pts.map((p) => `${p[0]} ${p[1]}`).join(' L')}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
      sr.vals.forEach((v, i) => { if (v !== null) g += `<circle cx="${xs(i)}" cy="${y(v)}" r="4.5" fill="${c}" stroke="var(--surface)" stroke-width="2" tabindex="0" data-tip="${esc(`${sr.name}, ${s.x[i]}: ${fmt(v, s.fmt)}`)}"/>`; });
      const last = pts[pts.length - 1]; g += `<text class="lbl" x="${last[0] + 10}" y="${last[1] + 4}">${esc(s.series.length > 1 ? sr.name : short(sr.vals[sr.vals.length - 1], s.fmt))}</text>`; });
    return { body: svg(W, H, g), legend: s.series.length > 1 ? s.series.map((sr, si) => [ORDER.includes(sr.tone) ? sr.tone : ORDER[si % 4], sr.name]) : null, table: [[s.xname || ''].concat(s.series.map((x) => x.name)), s.x.map((c, i) => [c].concat(s.series.map((x) => (x.vals[i] === null ? '' : fmt(x.vals[i], s.fmt)))))] };
  },

  waterfall(s) {
    const W = 640, H = 320, L = 56, Rr = 12, T = 22, B = 64; let run = 0; const steps = s.items.map((it) => { let a, b; if (it.kind === 'start' || it.kind === 'total') { a = 0; b = it.v; run = it.v; } else { a = run; run += it.kind === 'sub' ? -Math.abs(it.v) : it.v; b = run; } return { ...it, a, b }; });
    const [lo, hi, nt] = niceAxis(Math.min(0, ...steps.map((x) => Math.min(x.a, x.b))), Math.max(0, ...steps.map((x) => Math.max(x.a, x.b)))); const y = (v) => T + (H - T - B) * (1 - (v - lo) / (hi - lo)); const gw = (W - L - Rr) / steps.length; const bw = Math.min(46, gw - 14);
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
    const cols = Math.max(...s.nodes.map((n) => n.col)); const el = h('div', { class: 'graph', style: { '--cols': cols } }); const map = {};
    s.nodes.forEach((n, i) => { const b = box(n, n.tone ? undefined : i); b.style.gridColumn = n.span ? `${n.col} / span ${n.span}` : n.col; b.style.gridRow = n.row; map[n.id] = b; el.append(b); });
    const layer = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.append(layer);
    const paint = () => { const R = el.getBoundingClientRect(); if (!R.width) return; let g = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--ink-3)" stroke-width="1.6"/></marker></defs>';
      for (const e of s.edges || []) { const a = map[e.from].getBoundingClientRect(), b = map[e.to].getBoundingClientRect(); const ac = [a.left + a.width / 2 - R.left, a.top + a.height / 2 - R.top], bc = [b.left + b.width / 2 - R.left, b.top + b.height / 2 - R.top];
        const clip = (r, from, to) => { const dx = to[0] - from[0], dy = to[1] - from[1]; const sx = dx ? (r.width / 2 + 4) / Math.abs(dx) : Infinity, sy = dy ? (r.height / 2 + 4) / Math.abs(dy) : Infinity; const k = Math.min(sx, sy); return [from[0] + dx * k, from[1] + dy * k]; };
        const p1 = clip(a, ac, bc), p2 = clip(b, bc, ac);
        g += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="var(--ink-3)" stroke-width="1.6" ${e.dash ? 'stroke-dasharray="5 4"' : ''} marker-end="url(#ah)" ${e.both ? 'marker-start="url(#ah)"' : ''}/>`;
        if (e.label) { const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2; const w = e.label.length * 6.2 + 10; g += `<rect x="${mx - w / 2}" y="${my - 9}" width="${w}" height="18" rx="9" fill="var(--surface)"/><text x="${mx}" y="${my + 4}" text-anchor="middle">${esc(e.label)}</text>`; } }
      layer.innerHTML = g; };
    new ResizeObserver(paint).observe(el); requestAnimationFrame(paint);
    return el;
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
