// Checks every content file against the rules in docs/AUTHORING.md.
// Run: node tools/validate.mjs            (all three schools)
//      node tools/validate.mjs m05 s06 a02  (only these modules)
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { runCalc, FORMATS, dig, evaluate } from '../js/calc.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const KINDS = ['flow', 'formula', 'stack', 'balance', 'tree', 'timeline', 'cycle', 'compare', 'tiles', 'matrix', 'anatomy', 'scale', 'segbar', 'bars', 'cols', 'line', 'waterfall', 'graph', 'seq', 'net', 'scatter', 'chips', 'code'];
const TONES = ['a', 'b', 'c', 'd', 'n', 'good', 'warn', 'bad'];
const BLOCKS = ['p', 'h', 'h3', 'list', 'steps', 'callout', 'table', 'viz', 'calc', 'widget'];
const CALLOUTS = ['key', 'watch', 'job', 'rule', 'law', 'real', 'now', 'think'];
const WIDGETS = ['payment', 'dscr', 'cre', 'borrowingBase', 'globalCashFlow', 'ratios', 'spreadIt', 'riskRating', 'flashcards', 'docChecklist',
  'uptime', 'capacity', 'cacheSim', 'queueSim', 'latencyBudget', 'cloudBill', 'tokenCost', 'contextWindow', 'sampler', 'embeddingMap', 'gradient', 'evalThreshold', 'agentLoop', 'neuron'];
const errs = []; const warns = []; let where = '';
const E = (m) => errs.push(`${where}: ${m}`); const W = (m) => warns.push(`${where}: ${m}`);
const load = (p) => { try { return JSON.parse(readFileSync(join(root, p), 'utf8')); } catch (e) { where = p; E('not valid JSON: ' + e.message); return null; } };

const cfg = load('content/schools.json') || { schools: [] }; const caseFile = load('content/case.json') || {};
const schools = cfg.schools.map((s) => ({ ...s, cur: existsSync(join(root, s.curriculum)) ? load(s.curriculum) : null, gloss: existsSync(join(root, s.glossary)) ? load(s.glossary) || [] : [] }));
const glossary = schools.flatMap((s) => s.gloss);
const gl = new Set(glossary.map((g) => g.id));

// ---- text rules ----
const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
function text(s, kind) { // kind: 'body' keeps sentence punctuation, 'label' must not end with a period
  if (typeof s !== 'string') return;
  if (/[—–]/.test(s)) E(`em or en dash in "${s.slice(0, 60)}"`);
  if (/·/.test(s)) E(`middle dot in "${s.slice(0, 60)}"`);
  if (/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(s)) E(`emoji or symbol in "${s.slice(0, 60)}"`);
  if (/\b(delve|leverage[sd]? (?:our|your|the power)|seamless|robust|utilize|in today's|it's important to note|crucial)\b/i.test(s)) W(`stock phrase in "${s.slice(0, 70)}"`);
  if (kind === 'label') { const t = s.trim(); if (/[^.]\.$/.test(t) && !/\.\s/.test(t.slice(0, -1)) && !/(etc|Inc|Co|vs|a\.m|p\.m)\.$/.test(t)) E(`label ends with a period: "${t.slice(0, 60)}"`); }
  for (const m of s.matchAll(/\{\{\s*([^}|]+?)\s*(?:\|\s*([a-z0-9]+)\s*)?\}\}/g)) { const v = dig(caseFile, m[1].replace(/^case\./, '')); if (v === undefined || (v !== null && typeof v === 'object')) E(`case token not found: ${m[0]}`); if (m[2] && !FORMATS.includes(m[2])) E(`unknown format in ${m[0]}`); if (typeof v === 'number' && !m[2]) W(`number token without a format: ${m[0]}`); }
  if (/\{\{|\}\}/.test(s.replace(/\{\{[^}]*\}\}/g, ''))) E(`broken token braces in "${s.slice(0, 60)}"`);
  for (const m of s.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) { const id = m[1].trim().toLowerCase(); if (gl.size && !gl.has(id)) E(`glossary word not found: [[${m[1]}]]`); }
  for (const m of s.matchAll(/\]\(([^)]+)\)/g)) if (!/^https:\/\//.test(m[1]) && !/^#\/(p|l|m|tools|glossary|resources|case|atlas|docs)\b/.test(m[1])) E(`link must start with https:// (or be a page of this site such as #/p/company): ${m[1]}`);
}
const words = (s) => (typeof s === 'string' ? s.replace(/\{\{[^}]*\}\}/g, 'x').split(/\s+/).filter(Boolean).length : 0);
const tone = (t) => { if (t !== undefined && !TONES.includes(t)) E(`unknown tone "${t}"`); };
const numv = (v, what) => { if (typeof v !== 'number' || !Number.isFinite(v)) E(`${what} must be a number`); };
const arr = (v, what, min = 1, max = 99) => { if (!Array.isArray(v) || v.length < min || v.length > max) { E(`${what} must be a list of ${min} to ${max} items`); return []; } return v; };
const fmtOk = (f) => { if (f !== undefined && !FORMATS.includes(f)) E(`unknown format "${f}"`); };
const boxy = (o, what) => { if (!o || !isStr(o.h)) { E(`${what} needs "h"`); return; } text(o.h, 'label'); text(o.x, 'label'); tone(o.tone); if (o.v !== undefined && typeof o.v !== 'number') text(String(o.v), 'label'); fmtOk(o.fmt); if (words(o.h) > 9) W(`${what} heading is long: "${o.h}"`); if (words(o.x) > 28) W(`${what} text is long (${words(o.x)} words)`); };

const VIZ = {
  flow: (s) => arr(s.nodes, 'flow.nodes', 2, 7).forEach((n) => boxy(n, 'flow node')),
  formula: (s) => { arr(s.parts, 'formula.parts', 1, 5).forEach((p, i) => { boxy(p, 'formula part'); if (i && !isStr(p.op)) E('formula part after the first needs "op"'); }); boxy(s.result, 'formula result'); },
  stack: (s) => { arr(s.layers, 'stack.layers', 2, 9).forEach((l) => boxy(l, 'stack layer')); fmtOk(s.fmt); if (s.scale || s.share) s.layers.forEach((l) => numv(l.v, 'stack layer v (needed with scale or share)')); text(s.top, 'label'); text(s.bottom, 'label'); },
  balance: (s) => { for (const side of ['left', 'right']) { const d = s[side]; if (!d || !isStr(d.h)) { E(`balance.${side} needs "h" and "items"`); continue; } arr(d.items, `balance.${side}.items`, 1, 8).forEach((l) => { boxy(l, 'balance item'); numv(l.v, 'balance item v'); }); }
    if (s.left && s.right && Array.isArray(s.left.items) && Array.isArray(s.right.items)) { const a = s.left.items.reduce((x, l) => x + l.v, 0), b = s.right.items.reduce((x, l) => x + l.v, 0); if (Math.abs(a - b) > 1) E(`balance sides differ: ${a} vs ${b}`); } fmtOk(s.fmt); },
  tree: (s) => { let n = 0; (function walk(o, d) { n++; boxy(o, 'tree node'); text(o.edge, 'label'); if (d > 4) E('tree is deeper than 4 levels'); if (o.kids) arr(o.kids, 'tree kids', 1, 5).forEach((k) => walk(k, d + 1)); })(s.root || {}, 1); if (n > 14) W('tree has more than 14 nodes and may not fit'); },
  timeline: (s) => arr(s.items, 'timeline.items', 2, 9).forEach((i) => { if (!isStr(i.when)) E('timeline item needs "when"'); text(i.when, 'label'); boxy(i, 'timeline item'); }),
  cycle: (s) => { arr(s.nodes, 'cycle.nodes', 3, 6).forEach((n) => { boxy(n, 'cycle node'); if (words(n.h) > 4) W(`cycle node heading should be 4 words or fewer: "${n.h}"`); if (words(n.x) > 9) W('cycle node text should be 9 words or fewer'); }); text(s.center, 'label'); },
  compare: (s) => arr(s.cols, 'compare.cols', 2, 4).forEach((c) => { boxy(c, 'compare column'); arr(c.items, 'compare items', 1, 7).forEach((i) => text(i, 'label')); }),
  tiles: (s) => arr(s.items, 'tiles.items', 2, 6).forEach((t) => { if (t.v === undefined || !isStr(t.label)) E('tile needs "v" and "label"'); text(t.label, 'label'); text(t.note, 'label'); if (typeof t.v === 'string') text(t.v, 'label'); tone(t.tone); fmtOk(t.fmt); }),
  matrix: (s) => { const xs = arr(s.xs, 'matrix.xs', 2, 6), ys = arr(s.ys, 'matrix.ys', 2, 7); const c = arr(s.cells, 'matrix.cells', ys.length, ys.length); c.forEach((r) => { if (!Array.isArray(r) || r.length !== xs.length) E('matrix row length must match xs'); else r.forEach((x) => { const o = typeof x === 'object' ? x : { x }; text(String(o.x), 'label'); tone(o.tone); }); }); xs.concat(ys).forEach((x) => text(x, 'label')); },
  anatomy: (s) => { if (!isStr(s.doc)) E('anatomy needs "doc"'); let notes = 0; arr(s.rows, 'anatomy.rows', 3, 22).forEach((r) => { if (r.sec) { text(r.sec, 'label'); return; } if (!isStr(r.label)) E('anatomy row needs "label"'); text(r.label, 'label'); text(r.note, 'label'); tone(r.tone); fmtOk(r.fmt); if (r.note) notes++; if (r.v !== undefined && typeof r.v !== 'number') text(String(r.v), 'label'); }); if (!notes) E('anatomy needs at least one row with a "note"'); fmtOk(s.fmt); },
  scale: (s) => { numv(s.min, 'scale.min'); numv(s.max, 'scale.max'); let p = s.min; arr(s.zones, 'scale.zones', 2, 6).forEach((z) => { numv(z.to, 'zone.to'); if (z.to <= p) E('scale zones must rise'); p = z.to; if (!isStr(z.label)) E('zone needs "label"'); text(z.label, 'label'); tone(z.tone); }); if (p !== s.max) E('last scale zone must end at max'); (s.marks || []).forEach((m) => { numv(m.v, 'mark.v'); if (m.v < s.min || m.v > s.max) E('scale mark is outside the scale'); text(m.label, 'label'); }); fmtOk(s.fmt); },
  segbar: (s) => { arr(s.segs, 'segbar.segs', 2, 6).forEach((g) => { if (!isStr(g.label)) E('segment needs "label"'); numv(g.v, 'segment v'); if (g.v <= 0) E('segment v must be above zero'); text(g.label, 'label'); tone(g.tone); }); fmtOk(s.fmt); },
  bars: (s) => { arr(s.items, 'bars.items', 2, 12).forEach((i) => { if (!isStr(i.label)) E('bar needs "label"'); numv(i.v, 'bar v'); text(i.label, 'label'); text(i.note, 'label'); tone(i.tone); fmtOk(i.fmt); }); fmtOk(s.fmt); if (s.ref) { numv(s.ref.v, 'bars.ref.v'); text(s.ref.label, 'label'); } },
  cols: (s) => { const c = arr(s.cats, 'cols.cats', 2, 8); arr(s.series, 'cols.series', 1, 4).forEach((x) => { if (!isStr(x.name)) E('series needs "name"'); if (!Array.isArray(x.vals) || x.vals.length !== c.length) E('series vals must match cats'); else x.vals.forEach((v) => v === null || numv(v, 'series value')); if (x.tone && !['a', 'b', 'c', 'd'].includes(x.tone)) E('series tone must be a, b, c or d'); }); fmtOk(s.fmt); if (s.ref) numv(s.ref.v, 'cols.ref.v'); },
  line: (s) => { const c = arr(s.x, 'line.x', 2, 14); arr(s.series, 'line.series', 1, 4).forEach((x) => { if (!isStr(x.name)) E('series needs "name"'); if (!Array.isArray(x.vals) || x.vals.length !== c.length) E('series vals must match x'); else x.vals.forEach((v) => v === null || numv(v, 'series value')); if (x.tone && !['a', 'b', 'c', 'd'].includes(x.tone)) E('series tone must be a, b, c or d'); }); fmtOk(s.fmt); if (s.ref) numv(s.ref.v, 'line.ref.v'); },
  waterfall: (s) => { const it = arr(s.items, 'waterfall.items', 3, 9); it.forEach((i) => { if (!isStr(i.label)) E('waterfall item needs "label"'); numv(i.v, 'waterfall v'); if (!['start', 'add', 'sub', 'total'].includes(i.kind)) E('waterfall kind must be start, add, sub or total'); text(i.label, 'label'); }); if (it[0] && it[0].kind !== 'start') E('waterfall must begin with kind "start"');
    let run = 0; it.forEach((i) => { if (i.kind === 'start') run = i.v; else if (i.kind === 'add') run += i.v; else if (i.kind === 'sub') run -= Math.abs(i.v); else if (i.kind === 'total' && Math.abs(run - i.v) > 1) E(`waterfall total ${i.v} does not match the running total ${run}`); }); fmtOk(s.fmt); },
  graph: (s) => { const ids = new Set(); arr(s.nodes, 'graph.nodes', 2, 14).forEach((n) => { boxy(n, 'graph node'); if (!isStr(n.id)) E('graph node needs "id"'); ids.add(n.id); if (!Number.isInteger(n.col) || !Number.isInteger(n.row) || n.col < 1 || n.col > 5 || n.row < 1 || n.row > 5) E('graph node needs col and row from 1 to 5'); });
    (s.zones || []).forEach((z) => { if (!isStr(z.h)) E('graph zone needs "h"'); text(z.h, 'label'); tone(z.tone); if (![z.col, z.row].every((v) => Number.isInteger(v) && v >= 1 && v <= 5)) E('graph zone needs col and row from 1 to 5'); if (words(z.h) > 4) W('graph zone label should be 4 words or fewer'); }); (s.edges || []).forEach((e) => { if (s.zones && e.label && String(e.label).length > 12) W(`graph edge label "${e.label}" is long and will be clipped between boxes; keep it to 12 characters`); if (!ids.has(e.from) || !ids.has(e.to)) E(`graph edge points at a missing node: ${e.from} to ${e.to}`); text(e.label, 'label'); if (words(e.label) > 3) W('graph edge label should be 3 words or fewer'); }); },
  seq: (s) => { const ids = new Set(); arr(s.actors, 'seq.actors', 2, 5).forEach((a) => { boxy(a, 'seq actor'); if (!isStr(a.id)) E('seq actor needs "id"'); ids.add(a.id); if (words(a.h) > 3) W(`seq actor name should be 3 words or fewer: "${a.h}"`); if (a.x) W('seq actors take a name only; put detail in the steps'); });
    arr(s.steps, 'seq.steps', 2, 12).forEach((st) => { if (!ids.has(st.from) || (st.to !== undefined && !ids.has(st.to))) E(`seq step points at a missing actor: ${st.from} to ${st.to}`); if (!isStr(st.x)) E('seq step needs "x"'); text(st.x, 'label'); if (words(st.x) > 14) W(`seq step text should be 14 words or fewer (${words(st.x)})`); }); },
  net: (s) => arr(s.layers, 'net.layers', 2, 6).forEach((l) => { if (!isStr(l.h)) E('net layer needs "h"'); text(l.h, 'label'); text(l.x, 'label'); if (!Number.isInteger(l.n) || l.n < 1 || l.n > 8) E('net layer "n" must be a whole number from 1 to 8 (the dots drawn)'); if (words(l.h) > 3 || words(l.x) > 4) W('net layer labels must be very short (h 3 words, x 4 words)'); if (l.tone && !['a', 'b', 'c', 'd', 'n'].includes(l.tone)) E('net layer tone must be a, b, c, d or n'); }),
  scatter: (s) => { arr(s.points, 'scatter.points', 2, 30).forEach((p) => { numv(p.x, 'point x'); numv(p.y, 'point y'); if (!isStr(p.label)) E('point needs "label"'); text(p.label, 'label'); text(p.note, 'label'); if (p.tone && !['a', 'b', 'c', 'd', 'n'].includes(p.tone)) E('point tone must be a, b, c, d or n'); if (words(p.label) > 4) W(`point label should be 4 words or fewer: "${p.label}"`); });
    [s.fmt, s.xfmt, s.yfmt].forEach(fmtOk); text(s.xname, 'label'); text(s.yname, 'label'); (s.legend || []).forEach((l) => { text(l.label, 'label'); tone(l.tone); }); (s.links || []).forEach((l) => { if (!Array.isArray(l) || l.length !== 2 || !s.points[l[0]] || !s.points[l[1]]) E('scatter link must be a pair of point positions, counting from 0'); }); if (!s.bare && (!isStr(s.xname) || !isStr(s.yname))) E('scatter needs "xname" and "yname" (or "bare": true for a map with no numbers)'); },
  chips: (s) => { const rows = s.rows || [{ chips: s.chips }]; arr(rows, 'chips.rows', 1, 5).forEach((r) => { text(r.h, 'label'); text(r.x, 'label'); arr(r.chips, 'chips', 1, 40).forEach((c) => { const o = typeof c === 'string' ? { x: c } : c; if (typeof o.x !== 'string' || !o.x.length) E('chip needs text'); tone(o.tone); if (String(o.x).length > 28) W(`chip text is long: "${o.x}"`); }); }); },
  code: (s) => { let notes = 0; arr(s.lines, 'code.lines', 2, 18).forEach((l) => { const o = typeof l === 'string' ? { x: l } : l; if (typeof o.x !== 'string') E('code line needs "x"'); else { if (/[—–]/.test(o.x)) E('em or en dash in a code line'); if (o.x.length > 64) W(`code line is ${o.x.length} characters; keep it under 64 so it does not wrap`); } text(o.note, 'label'); tone(o.tone); if (o.note) notes++; if (words(o.note) > 18) W('code note should be 18 words or fewer'); }); if (!notes) E('code needs at least one line with a "note"'); text(s.lang, 'label'); },
};

function checkBlock(b, tally) {
  if (!b || !BLOCKS.includes(b.t)) { E(`unknown block type "${b && b.t}"`); return; }
  tally[b.t] = (tally[b.t] || 0) + 1;
  switch (b.t) {
    case 'p': if (!isStr(b.x)) E('p needs "x"'); text(b.x, 'body'); tally.words += words(b.x); if (words(b.x) > 95) W(`paragraph is ${words(b.x)} words; split it or turn part into a figure`); break;
    case 'h': case 'h3': if (!isStr(b.x)) E('heading needs "x"'); text(b.x, 'label'); break;
    case 'list': arr(b.items, 'list.items', 2, 9).forEach((x) => { text(x, 'label'); tally.words += words(x); }); break;
    case 'steps': arr(b.items, 'steps.items', 2, 8).forEach((s) => { if (!isStr(s.h)) E('step needs "h"'); text(s.h, 'label'); text(s.x, 'body'); tally.words += words(s.h) + words(s.x); }); break;
    case 'callout': if (!CALLOUTS.includes(b.kind)) E(`callout kind must be one of ${CALLOUTS.join(', ')}`); if (!isStr(b.x)) E('callout needs "x"'); text(b.h, 'label'); text(b.x, 'body'); tally.words += words(b.x); break;
    case 'table': { const rows = arr(b.rows, 'table.rows', 1, 16); const n = b.head ? b.head.length : (rows[0] && (rows[0].cells || rows[0]).length); if (b.head) b.head.forEach((c) => text(c, 'label')); rows.forEach((r) => { const c = r.cells || r; if (!Array.isArray(c) || c.length !== n) E('table row length does not match the head'); else c.forEach((x) => { if (typeof x === 'string') text(x, 'label'); else if (typeof x !== 'number') E('table cell must be text or a number'); }); fmtOk(r.fmt); }); fmtOk(b.fmt); text(b.note, 'body'); if (n > 6) W('table has more than 6 columns'); break; }
    case 'viz': if (!KINDS.includes(b.kind)) { E(`unknown figure kind "${b.kind}"`); break; } tally.kinds.add(b.kind); if (!isStr(b.title)) E(`${b.kind} figure needs a "title"`); text(b.title, 'label'); text(b.cap, 'label'); try { VIZ[b.kind](b); } catch (e) { E(`${b.kind} figure is malformed: ${e.message}`); } break;
    case 'calc': { if (!isStr(b.title)) E('calc needs a "title"'); text(b.title, 'label'); text(b.x, 'label'); const ids = new Set(); arr(b.inputs, 'calc.inputs', 1, 8).forEach((i) => { if (!/^[a-z][A-Za-z0-9_]*$/.test(i.id || '')) E(`calc input id "${i.id}" must be a simple name`); if (ids.has(i.id)) E(`calc input id used twice: ${i.id}`); ids.add(i.id); numv(i.v, `calc input ${i.id}`); if (!isStr(i.label)) E('calc input needs "label"'); text(i.label, 'label'); text(i.hint, 'label'); fmtOk(i.fmt); if ((i.min === undefined) !== (i.max === undefined)) E('calc input needs both min and max, or neither'); if (i.min !== undefined && (i.v < i.min || i.v > i.max)) E(`calc input ${i.id} starts outside its range`); });
      arr(b.outs, 'calc.outs', 1, 8).forEach((o) => { if (!isStr(o.label) || !isStr(o.f)) E('calc output needs "label" and "f"'); text(o.label, 'label'); text(o.show, 'label'); fmtOk(o.fmt); if (!o.fmt) E(`calc output "${o.label}" needs a "fmt"`); if (o.test) { if (!['>=', '<=', '>', '<'].includes(o.test.op)) E('calc test op must be >=, <=, > or <'); numv(o.test.v, 'calc test v'); text(o.test.pass, 'label'); text(o.test.fail, 'label'); } });
      try { const r = runCalc(b); r.forEach((o) => { if (!Number.isFinite(o.value)) E(`calc output "${o.label}" is not a number with the starting inputs`); if (o.expect !== undefined && Math.abs(o.value - o.expect) > Math.max(0.005, Math.abs(o.expect) * 0.0005)) E(`calc output "${o.label}" gives ${o.value}, but "expect" says ${o.expect}`); }); if (!r.some((o) => o.expect !== undefined)) E('calc needs "expect" on at least one output (the value you worked out by hand)'); } catch (e) { E('calc does not run: ' + e.message); } break; }
    case 'widget': if (!WIDGETS.includes(b.name)) E(`unknown widget "${b.name}"`); break;
    default:
  }
}

function checkLesson(l, meta, rules = { wpm: 55, visuals: 0 }) {
  if (!isStr(l.big)) E('needs "big" (the one big idea)'); text(l.big, 'body'); if (words(l.big) > 40) E(`"big" is ${words(l.big)} words; keep it to 40`);
  const tally = { words: words(l.big), kinds: new Set() }; arr(l.blocks, 'blocks', 5, 40).forEach((b) => checkBlock(b, tally));
  const visuals = (tally.viz || 0) + (tally.calc || 0) + (tally.widget || 0);
  if ((tally.viz || 0) < 2) E(`needs at least 2 figures (has ${tally.viz || 0})`); if (rules.visuals && visuals < rules.visuals) E(`needs at least ${rules.visuals} visuals: figures, worked examples or a simulator (has ${visuals})`); else if (visuals < 3 && (meta.min || 10) >= 12) W(`a ${meta.min} minute lesson usually carries 3 or more visuals (has ${visuals})`);
  if (rules.visuals && tally.kinds.size < 2) E('use at least 2 different kinds of figure');
  if (l.blocks && l.blocks[0] && !['p', 'viz'].includes(l.blocks[0].t)) W('start with a short paragraph or a figure');
  const target = (meta.min || 10) * rules.wpm; if (tally.words < target * 0.55) E(`too thin: ${tally.words} words of prose for a ${meta.min} minute lesson (aim for about ${target})`); if (tally.words > target * 1.6) E(`too long: ${tally.words} words for a ${meta.min} minute lesson (aim for about ${target})`);
  let run = 0; (l.blocks || []).forEach((b) => { if (b.t === 'p') { run++; if (run === 4) W('four paragraphs in a row with no figure, list or callout'); } else run = 0; });
  arr(l.quiz, 'quiz', 3, 5).forEach((q) => { if (!isStr(q.q) || !isStr(q.why)) E('quiz question needs "q" and "why"'); text(q.q, 'body'); text(q.why, 'body'); const c = arr(q.choices, 'quiz choices', 3, 4); c.forEach((x) => text(x, 'label')); if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= c.length) E('quiz "answer" must be the position of the right choice, counting from 0'); });
  if (Array.isArray(l.quiz) && l.quiz.length >= 3 && new Set(l.quiz.map((q) => q.answer)).size === 1) E('every quiz answer is in the same position; mix them');
  if (!isStr(l.practice)) E('needs "practice"'); text(l.practice, 'body');
  arr(l.terms || [], 'terms', 0, 12).forEach((t) => { if (gl.size && !gl.has(t)) E(`term not in the glossary: ${t}`); });
  (l.deeper || []).forEach((d) => { if (!isStr(d.label) || !/^https:\/\//.test(d.url || '')) E('"deeper" items need a label and an https link'); text(d.label, 'label'); text(d.x, 'label'); });
  return tally;
}

// ---- run ----
const only = process.argv.slice(2).filter((a) => /^[msa]\d\d$/.test(a)); const lessonsOf = {}; const ids = new Set(); const schoolOfMod = {};
for (const sc of schools) { const cur = sc.cur; if (!cur) continue; where = sc.curriculum; const phaseMods = new Set(cur.phases.flatMap((p) => p.modules)); const tracks = new Set(cur.tracks.map((t) => t.id));
  for (const m of cur.modules) { if (!m.id.startsWith(sc.prefix) || !/^[msa]\d\d$/.test(m.id)) E(`module id ${m.id} must be "${sc.prefix}" and two digits`); if (ids.has(m.id)) E(`module id used twice: ${m.id}`); ids.add(m.id); schoolOfMod[m.id] = sc; if (!phaseMods.has(m.id)) E(`${m.id} is in no phase`); if (!tracks.has(m.track)) E(`${m.id} has an unknown track "${m.track}"`); text(m.title, 'label'); text(m.x, 'body'); (m.can || []).forEach((c) => text(c, 'label')); lessonsOf[m.id] = m.lessons;
    for (const l of m.lessons) { if (ids.has(l.id)) E(`lesson id used twice: ${l.id}`); ids.add(l.id); if (!l.id.startsWith(m.id + '-l')) E(`lesson id ${l.id} must start with ${m.id}-l`); text(l.title, 'label'); text(l.covers, 'label'); } }
  for (const p of cur.phases) { text(p.name, 'label'); text(p.x, 'label'); for (const id of p.modules) if (!cur.modules.some((m) => m.id === id)) E(`phase ${p.id} lists a missing module ${id}`); }
  for (const ms of cur.milestones || []) { if (!cur.modules.some((m) => m.id === ms.after)) E(`milestone "${ms.title}" comes after a missing module`); text(ms.title, 'label'); text(ms.x, 'label'); } }
let written = 0, total = 0; const kindUse = {};
for (const sc of schools) for (const m of sc.cur ? sc.cur.modules : []) { total += m.lessons.length; if (only.length && !only.includes(m.id)) continue; const p = `content/modules/${m.id}.json`; if (!existsSync(join(root, p))) { if (only.length) { where = m.id; E('file is missing'); } continue; }
  const f = load(p); if (!f) continue; where = m.id; if (f.id !== m.id) E('"id" does not match the file name');
  const local = []; for (const g of f.glossary || []) { if (!/^[a-z0-9-]+$/.test(g.id || '')) E(`bad glossary id "${g.id}"`); else if (gl.has(g.id)) E(`glossary word "${g.id}" already exists; link it instead of defining it again`); else { gl.add(g.id); local.push(g.id); } if (!isStr(g.term) || !isStr(g.def)) E(`glossary word ${g.id} needs "term" and "def"`); text(g.term, 'label'); text(g.def, 'body'); }
  if (f.viz) checkBlock({ t: 'viz', ...f.viz }, { words: 0, kinds: new Set() }); const modKinds = new Set();
  const got = new Map((f.lessons || []).map((l) => [l.id, l])); for (const meta of m.lessons) { where = meta.id; const l = got.get(meta.id); if (!l) { E('lesson is missing from the module file'); continue; } const t = checkLesson(l, meta, sc.rules); written++; t.kinds.forEach((k) => { kindUse[k] = (kindUse[k] || 0) + 1; modKinds.add(k); }); }
  if (sc.rules.visuals && got.size === m.lessons.length && modKinds.size < 6) { where = m.id; W(`the module uses only ${modKinds.size} kinds of figure; aim for 6 or more`); }
  for (const id of got.keys()) if (!m.lessons.some((l) => l.id === id)) { where = m.id; E(`lesson ${id} is not in the curriculum`); } }
if (!only.length) {
  where = 'glossary'; const seen = new Set(); for (const g of glossary) { where = 'glossary/' + g.id; if (!/^[a-z0-9-]+$/.test(g.id || '')) E(`bad id "${g.id}"`); if (seen.has(g.id)) E(`id used twice: ${g.id}`); seen.add(g.id); if (!isStr(g.term) || !isStr(g.def)) E(`${g.id} needs "term" and "def"`); text(g.term, 'label'); text(g.def.replace(/\[\[[^\]]*\]\]/g, ''), 'body'); (g.see || []).forEach((s) => { if (!gl.has(s)) E(`"see" points at a missing word: ${s}`); }); }
  for (const [file, keys] of [['atlas', ['id', 'name', 'family', 'x', 'purpose', 'repay', 'module']], ['docs', ['id', 'name', 'group', 'x', 'why', 'module']]]) { if (!existsSync(join(root, `content/${file}.json`))) continue; const data = load(`content/${file}.json`) || []; const s2 = new Set(); for (const a of data) { where = `${file}/${a.id}`; keys.forEach((k) => { if (!isStr(a[k])) E(`needs "${k}"`); }); if (s2.has(a.id)) E('id used twice'); s2.add(a.id); if (a.module && !lessonsOf[a.module]) E(`module ${a.module} does not exist`); for (const [k, v] of Object.entries(a)) { if (k === 'viz') checkBlock({ t: 'viz', ...v }, { words: 0, kinds: new Set() }); else if (Array.isArray(v)) v.forEach((x) => text(x, 'label')); else if (typeof v === 'string' && !['id', 'module', 'tone'].includes(k)) text(v, k === 'name' || k === 'family' || k === 'group' ? 'label' : 'body'); } } }
  for (const rf of ['resources', 'resources-software', 'resources-ai']) if (existsSync(join(root, `content/${rf}.json`))) { const r = load(`content/${rf}.json`); where = rf; if (r) { text(r.x, 'body'); for (const g of r.groups || []) { text(g.name, 'label'); text(g.x, 'body'); for (const i of g.items || []) { if (!isStr(i.name) || !isStr(i.x)) E('item needs "name" and "x"'); text(i.name, 'label'); text(i.by, 'label'); text(i.x, 'body'); if (i.url && !/^https?:\/\//.test(i.url)) E(`bad url ${i.url}`); } } } }
  for (const f of readdirSync(join(root, 'content/modules'))) if (!/^[msa]\d\d\.json$/.test(f) || !lessonsOf[f.slice(0, 3)]) { where = f; E('module file does not match any module in the curriculum'); }
  if (existsSync(join(root, 'content/pages'))) for (const f of readdirSync(join(root, 'content/pages'))) { if (!f.endsWith('.json')) continue; const pg = load(`content/pages/${f}`); where = 'pages/' + f; if (!pg) continue; if (!isStr(pg.title)) E('page needs a "title"'); text(pg.title, 'label'); text(pg.x, 'body'); text(pg.asOf, 'body'); const tally = { words: 0, kinds: new Set() }; arr(pg.blocks, 'page blocks', 2, 80).forEach((b) => checkBlock(b, tally)); }
}
for (const w of warns) console.log('warn  ' + w); for (const e of errs) console.log('ERROR ' + e);
console.log(`\n${written} of ${only.length ? only.reduce((a, id) => a + (lessonsOf[id] || []).length, 0) : total} lessons checked, ${errs.length} errors, ${warns.length} warnings`); if (Object.keys(kindUse).length) console.log('figures used: ' + Object.entries(kindUse).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', '));
process.exit(errs.length ? 1 : 0);
