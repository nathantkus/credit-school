// Small, safe expression evaluator and number formats. Shared by the site and the Node validator.
// Grammar: numbers, names, + - * / ^, unary minus, comparisons (> >= < <= == !=), parentheses, function calls.
// No property access, no assignment, no strings: a lesson file can only describe arithmetic.

const FUNCS = {
  min: Math.min, max: Math.max, abs: Math.abs, sqrt: Math.sqrt, pow: Math.pow, ln: Math.log, exp: Math.exp,
  floor: Math.floor, ceil: Math.ceil,
  round: (x, n = 0) => { const p = 10 ** n; return Math.round((x + Number.EPSILON) * p) / p; },
  if: (c, a, b) => (c ? a : b),
  sum: (...a) => a.reduce((s, v) => s + v, 0),
  avg: (...a) => a.reduce((s, v) => s + v, 0) / a.length,
  // level payment per period: annual rate r, payments per year m, number of payments n, principal pv
  pmt: (r, m, n, pv) => { const i = r / m; return i === 0 ? pv / n : (pv * i) / (1 - (1 + i) ** -n); },
  // balance left after k payments
  bal: (r, m, n, pv, k) => { const i = r / m; if (i === 0) return pv * (1 - k / n); const p = (pv * i) / (1 - (1 + i) ** -n); return pv * (1 + i) ** k - (p * ((1 + i) ** k - 1)) / i; },
  // principal that a level payment p supports
  pv: (r, m, n, p) => { const i = r / m; return i === 0 ? p * n : (p * (1 - (1 + i) ** -n)) / i; },
};

function tokenize(src) {
  const out = []; let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === ' ' || c === '\t' || c === '\n') { i++; continue; }
    if ((c >= '0' && c <= '9') || (c === '.' && src[i + 1] >= '0' && src[i + 1] <= '9')) {
      let j = i + 1; while (j < src.length && /[0-9._]/.test(src[j])) j++;
      if (src[j] === 'e' || src[j] === 'E') { j++; if (src[j] === '-' || src[j] === '+') j++; while (j < src.length && /[0-9]/.test(src[j])) j++; }
      out.push({ t: 'n', v: Number(src.slice(i, j).replace(/_/g, '')) }); i = j; continue;
    }
    if (/[A-Za-z_]/.test(c)) { let j = i + 1; while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++; out.push({ t: 'id', v: src.slice(i, j) }); i = j; continue; }
    const two = src.slice(i, i + 2);
    if (['>=', '<=', '==', '!='].includes(two)) { out.push({ t: 'op', v: two }); i += 2; continue; }
    if ('+-*/^()<>,'.includes(c)) { out.push({ t: 'op', v: c }); i++; continue; }
    throw new Error(`Unexpected character "${c}" in "${src}"`);
  }
  return out;
}

export function evaluate(src, vars = {}) {
  const tk = tokenize(String(src)); let p = 0;
  const peek = () => tk[p]; const take = (v) => { if (tk[p] && tk[p].v === v) { p++; return true; } return false; };
  const need = (v) => { if (!take(v)) throw new Error(`Expected "${v}" in "${src}"`); };
  function cmp() { let a = add(); for (;;) { const t = peek(); if (!t || t.t !== 'op' || !['>', '>=', '<', '<=', '==', '!='].includes(t.v)) return a; p++; const b = add();
    a = t.v === '>' ? +(a > b) : t.v === '>=' ? +(a >= b) : t.v === '<' ? +(a < b) : t.v === '<=' ? +(a <= b) : t.v === '==' ? +(a === b) : +(a !== b); } }
  function add() { let a = mul(); for (;;) { if (take('+')) a += mul(); else if (take('-')) a -= mul(); else return a; } }
  function mul() { let a = una(); for (;;) { if (take('*')) a *= una(); else if (take('/')) a /= una(); else return a; } }
  function una() { if (take('-')) return -una(); if (take('+')) return una(); return pw(); }
  function pw() { const a = atom(); return take('^') ? a ** una() : a; }
  function atom() {
    const t = tk[p++]; if (!t) throw new Error(`Unexpected end of "${src}"`);
    if (t.t === 'n') return t.v;
    if (t.t === 'id') {
      if (take('(')) { const fn = FUNCS[t.v]; if (!fn) throw new Error(`Unknown function "${t.v}"`); const args = [];
        if (!take(')')) { do args.push(cmp()); while (take(',')); need(')'); } return fn(...args); }
      if (!Object.prototype.hasOwnProperty.call(vars, t.v)) throw new Error(`Unknown name "${t.v}" in "${src}"`);
      return Number(vars[t.v]);
    }
    if (t.v === '(') { const v = cmp(); need(')'); return v; }
    throw new Error(`Unexpected "${t.v}" in "${src}"`);
  }
  const v = cmp(); if (p < tk.length) throw new Error(`Unexpected "${tk[p].v}" in "${src}"`);
  return v;
}

const group = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const FORMATS = ['usd', 'usd2', 'usd3', 'usd4', 'usdk', 'usdm', 'num', 'num1', 'num2', 'compact', 'tok', 'x', 'x1', 'pct', 'pct0', 'pct2', 'pct3', 'days', 'yrs', 'mos', 'ms', 'sec', 'mins', 'hrs', 'gb', 'sig', 'sig1', 'sig2', 'sig3', 'text'];
const compact = (a) => (a >= 1e12 ? group(a / 1e12, a >= 1e13 ? 0 : 1) + 'T' : a >= 1e9 ? group(a / 1e9, a >= 1e10 ? 0 : 1) + 'B' : a >= 1e6 ? group(a / 1e6, a >= 1e7 ? 0 : 1) + 'M' : a >= 1e4 ? group(a / 1e3, 0) + 'K' : a >= 1e3 ? group(a / 1e3, 1) + 'K' : group(a, a % 1 ? 1 : 0)).replace(/\.0(?=[KMBT]|$)/, '');

export function fmt(v, kind = 'num') {
  if (kind === 'text') return String(v);
  if (v === null || v === undefined || Number.isNaN(Number(v))) return 'n/a';
  const n = Number(v); if (!Number.isFinite(n)) return 'n/a';
  const neg = n < 0; const a = Math.abs(n); const wrap = (s) => (neg ? `(${s})` : s);
  switch (kind) {
    case 'sig': return (neg ? '-' : '') + group(a, a % 1 ? 2 : 0);
    case 'sig1': return (neg ? '-' : '') + group(a, 1);
    case 'sig2': return (neg ? '-' : '') + group(a, 2);
    case 'sig3': return (neg ? '-' : '') + group(a, 3);
    case 'usd': return wrap('$' + group(Math.round(a)));
    case 'usd2': return wrap('$' + group(a, 2));
    case 'usd3': return wrap('$' + group(a, 3));
    case 'usd4': return wrap('$' + group(a, 4));
    case 'compact': return wrap(compact(a));
    case 'tok': return compact(a) + ' tokens';
    case 'pct3': return (neg ? '-' : '') + group(a * 100, 3) + '%';
    case 'ms': return group(a, a < 10 && a % 1 ? 1 : 0) + ' ms';
    case 'sec': return group(a, a < 10 && a % 1 ? 1 : 0) + ' s';
    case 'mins': return group(a, a < 10 && a % 1 ? 1 : 0) + ' min';
    case 'hrs': return group(a, a < 10 && a % 1 ? 1 : 0) + (a === 1 ? ' hour' : ' hours');
    case 'gb': return a >= 1000 ? group(a / 1000, a >= 1e4 ? 0 : 1) + ' TB' : group(a, a < 10 && a % 1 ? 1 : 0) + ' GB';
    case 'usdk': return wrap('$' + group(Math.round(a / 1000)) + 'K');
    case 'usdm': return wrap('$' + group(a / 1e6, 2) + 'M');
    case 'num1': return wrap(group(a, 1));
    case 'num2': return wrap(group(a, 2));
    case 'x': return (neg ? '-' : '') + group(a, 2) + 'x';
    case 'x1': return (neg ? '-' : '') + group(a, 1) + 'x';
    case 'pct': return (neg ? '-' : '') + group(a * 100, 1) + '%';
    case 'pct0': return (neg ? '-' : '') + group(a * 100, 0) + '%';
    case 'pct2': return (neg ? '-' : '') + group(a * 100, 2) + '%';
    case 'days': return group(Math.round(a)) + ' days';
    case 'yrs': return group(a, a % 1 ? 1 : 0) + (a === 1 ? ' year' : ' years');
    case 'mos': return group(Math.round(a)) + ' months';
    default: return wrap(group(Math.round(a)));
  }
}

// Read "opco.fy2025.revenue" out of a nested object.
export function dig(obj, path) {
  return path.split('.').reduce((o, k) => (o === null || o === undefined ? undefined : o[k]), obj);
}

// Run a calc block: inputs first, then outputs in order (an output may use earlier outputs by id).
export function runCalc(block, values) {
  const vars = {}; for (const i of block.inputs || []) vars[i.id] = values && values[i.id] !== undefined ? Number(values[i.id]) : Number(i.v);
  const outs = [];
  for (const o of block.outs || []) {
    const v = evaluate(o.f, vars); if (o.id) vars[o.id] = v;
    let pass = null; if (o.test) pass = !!evaluate(`(${o.f}) ${o.test.op} (${o.test.v})`, vars);
    outs.push({ ...o, value: v, pass });
  }
  return outs;
}
