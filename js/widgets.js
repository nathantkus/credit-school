// The calculators. Each widget is { title, x, mount(host, app) } and starts from the running case in app.S.caseFile.
// MATH holds the arithmetic with no page in it, so a Node script can check it against the case.
import { evaluate } from './calc.js';

// pmt, bal and pv are the same functions the lesson examples call: (yearly rate, 12, number of payments, amount)
const fin = (name) => (...a) => evaluate(`${name}(${a.map((_, i) => 'a' + i).join(',')})`, Object.fromEntries(a.map((v, i) => ['a' + i, v])));
const pmt = fin('pmt'), bal = fin('bal'), pv = fin('pv');
const ok = (...v) => v.every((x) => typeof x === 'number' && Number.isFinite(x));
const div = (a, b) => (ok(a, b) && b !== 0 ? a / b : NaN);
const sum = (a) => a.reduce((s, v) => s + v, 0);
const meets = (v, min) => (ok(v, min) ? v >= min - 1e-9 : null);

export const MATH = {
  pmt, bal, pv,
  // level monthly payment, what is owed at the end of the term, and the balance year by year
  loan({ amount, rate, amortYears, termYears }) {
    const n = Math.round(amortYears * 12), k = Math.min(n, Math.round(termYears * 12));
    if (!ok(amount, rate, n, k) || amount <= 0 || rate < 0 || n < 1 || n > 1200 || k < 1) return { payment: NaN, annual: NaN, interest: NaN, balloon: NaN, points: [] };
    const payment = pmt(rate, 12, n, amount), left = (j) => (j >= n ? 0 : Math.max(0, bal(rate, 12, n, amount, j)));
    const yrs = k / 12, fits = [1, 2, 5, 10, 20].filter((s) => yrs / s <= 16), step = fits.find((s) => yrs % s === 0) || fits[0] || 20, points = [];
    for (let y = 0; y < yrs; y += step) points.push({ year: y, balance: left(y * 12) });
    points.push({ year: yrs, balance: left(k) });
    return { payment, annual: payment * 12, balloon: left(k), interest: payment * k - (amount - left(k)), points };
  },
  // business coverage before and after distributions, and the largest new loan the minimum allows
  dscr({ ebitda, taxes, distributions, existing, amount, rate, years, minimum }) {
    const n = Math.round(years * 12), sound = rate >= 0 && n >= 1, cashBefore = ebitda - taxes, cashAfter = cashBefore - distributions;
    const newService = amount === 0 ? 0 : sound && amount > 0 ? pmt(rate, 12, n, amount) * 12 : NaN, service = existing + newService;
    const most = (cash) => { const room = cash / minimum - existing; return !sound || !(minimum > 0) || !ok(room) ? NaN : room > 0 ? pv(rate, 12, n, room / 12) : 0; };
    return { cashBefore, cashAfter, newService, service, before: div(cashBefore, service), after: div(cashAfter, service), down: [0.1, 0.2].map((cut) => div(cashAfter - ebitda * cut, service)), maxBefore: most(cashBefore), maxAfter: most(cashAfter) };
  },
  // property income, value, the three sizing tests and a higher-rate case
  cre({ rent, vacancy, expenses, reserves, capRate, appraised, loan, rate, amortYears, stressAdd, maxLtv, minDscr, minDy }) {
    const n = Math.round(amortYears * 12), sound = rate >= 0 && n >= 1, vacancyLoss = rent * vacancy, noi = rent - vacancyLoss - expenses - reserves, atCap = div(noi, capRate), value = appraised > 0 ? appraised : atCap;
    const service = (r) => (sound && loan > 0 ? pmt(r, 12, n, loan) * 12 : NaN), size = (r) => (sound && minDscr > 0 ? Math.max(0, pv(r, 12, n, noi / minDscr / 12)) : NaN);
    const limits = [{ id: 'ltv', name: 'Loan to value', v: value * maxLtv }, { id: 'dscr', name: 'Coverage', v: size(rate) }, { id: 'dy', name: 'Debt yield', v: div(noi, minDy) }];
    const max = Math.min(...limits.map((l) => l.v)), binding = ok(max) ? limits.find((l) => l.v === max).id : null;
    return { vacancyLoss, noi, atCap, value, annual: service(rate), dscr: div(noi, service(rate)), debtYield: div(noi, loan), ltv: div(loan, value), limits, max, binding,
      stressRate: rate + stressAdd, annualStressed: service(rate + stressAdd), dscrStressed: div(noi, service(rate + stressAdd)), maxStressed: size(rate + stressAdd) };
  },
  borrowingBase({ current, d31, d61, d90, other, arRate, inventory, invOut, invRate, invCap, commitment, outstanding }) {
    const total = current + d31 + d61 + d90, ineligible = d90 + other, eligible = total - ineligible, arAvail = Math.round(eligible * arRate);
    const invEligible = inventory - invOut, invUncapped = Math.round(invEligible * invRate), invAvail = Math.min(invUncapped, invCap), base = arAvail + invAvail, availability = Math.min(base, commitment);
    return { total, ineligible, eligible, arAvail, invEligible, invUncapped, invAvail, capped: invUncapped > invCap, base, availability, excess: availability - outstanding };
  },
  // owners is a list of { income, taxes, living, debt }. distributions are the amounts the classic mistake adds a second time
  global({ business, noi, owners, businessDebt, propertyDebt, distributions }) {
    const personal = sum(owners.map((w) => w.income)), costs = sum(owners.map((w) => w.taxes + w.living)), personalDebt = sum(owners.map((w) => w.debt));
    const income = business + noi + personal, available = income - costs, service = businessDebt + propertyDebt + personalDebt, twice = sum(distributions);
    return { personal, costs, personalDebt, income, available, service, dscr: div(available, service), excess: available - service, twice, wrongAvailable: available + twice, wrongDscr: div(available + twice, service) };
  },
  // p is one period of the operating company. A short period is scaled to a year where a yearly figure is needed
  ratios(p) {
    const days = (p.months / 12) * 365, yr = 12 / p.months, grossProfit = p.revenue - p.cogs, operatingProfit = grossProfit - p.totalOpex, pretax = operatingProfit + p.otherIncome - p.interest;
    const netIncome = pretax - p.taxes, ebit = pretax + p.interest, ebitda = ebit + p.depreciation, ca = p.cash + p.ar + p.inventory + p.otherCurrent, assets = ca + p.netFixed + p.dueFromOwner;
    const cl = p.ap + p.accrued + p.line + p.cpltd, liab = cl + p.ltd + p.subDebt, equity = assets - liab, debt = p.line + p.cpltd + p.ltd + p.subDebt;
    const arDays = div(p.ar, p.revenue / days), invDays = div(p.inventory, p.cogs / days), apDays = div(p.ap, p.cogs / days);
    return { grossProfit, operatingProfit, pretax, netIncome, ebit, ebitda, assets, liab, equity, debt, currentRatio: div(ca, cl), quickRatio: div(p.cash + p.ar, cl), workingCapital: ca - cl, arDays, invDays, apDays, cashCycle: arDays + invDays - apDays,
      debtToWorth: div(liab, equity), debtToTnw: div(liab - p.subDebt, equity - p.dueFromOwner + p.subDebt), debtToEbitda: div(debt, ebitda * yr), interestCoverage: div(ebitda, p.interest), ebitCoverage: div(ebit, p.interest),
      grossMargin: div(grossProfit, p.revenue), opMargin: div(operatingProfit, p.revenue), ebitdaMargin: div(ebitda, p.revenue), netMargin: div(netIncome, p.revenue), returnOnAssets: div(netIncome * yr, assets), returnOnEquity: div(netIncome * yr, equity) };
  },
  // scores run 1 (strongest) to 5 (weakest), null where not scored yet. Scores 1 to 4 land on grades 1, 3, 5 and 7; the last step spreads over 7 to 10, so a loan that meets policy (3) stays pass
  rating(scores, weights) {
    let w = 0, s = 0, scored = 0; scores.forEach((x, i) => { if (x >= 1 && x <= 5) { w += weights[i]; s += x * weights[i]; scored++; } });
    const score = div(s, w), exact = score <= 4 ? 1 + (score - 1) * 2 : 7 + (score - 4) * 3; return { score, exact, scored, grade: ok(exact) ? Math.min(10, Math.max(1, Math.round(exact))) : NaN };
  },
};

// ---------- shared pieces ----------
let seq = 0;
const UNIT = { usd: ' ($)', pct: ' (%)', x: ' (x)', yrs: ' (years)' };
const parse = (raw) => { const s = String(raw === undefined || raw === null ? '' : raw).replace(/[$,%x\s]/gi, ''); if (!s) return NaN; const m = /^\((.+)\)$/.exec(s); const n = Number(m ? m[1] : s); return m ? -n : n; };
const typed = (kind, v) => (!ok(v) ? '' : kind === 'usd' ? Math.round(v).toLocaleString('en-US') : String(Math.round(v * (kind === 'pct' ? 100 : 1) * 1000) / 1000));
const first = (w) => String(w.name).split(' ')[0];
const pressed = (on) => ({ 'aria-pressed': String(on), 'aria-selected': String(on) });

function kit(app) {
  const { h, fmt, renderViz } = app;
  const f = (v, kind = 'usd') => (ok(v) ? fmt(v, kind) : '-');
  const chip = (tone, text) => h('span', { class: 'status ' + tone }, text);
  const out = (label, value, o = {}) => h('div', { class: 'out' + (o.key ? ' key' : '') }, h('b', null, label), h('em', null, value), o.note ? h('small', null, o.note) : null, o.status ? chip(...o.status) : null);
  const outs = (...kids) => h('div', { class: 'card w-outs' }, kids);
  const pass = (v, min, yes = 'Meets the minimum', no = 'Under the minimum') => { const p = meets(v, min); return p === null ? null : [p ? 'good' : 'bad', p ? yes : no]; };
  // a figure is drawn only when every number it needs is there
  const fig = (spec, need, msg) => { if (!ok(...need)) return h('div', { class: 'empty' }, msg || 'The figure needs a number in every box'); const el = renderViz(spec); el.classList.remove('enter'); return el; };
  const table = (head, rows) => h('div', { class: 'tablewrap' }, h('table', { class: 't' }, h('thead', null, h('tr', null, head.map((c, i) => h('th', { class: i ? 'r' : null, scope: 'col' }, c)))), h('tbody', null, rows.map((r) => h('tr', null, r.map((c, i) => h('td', { class: i ? 'r' : null }, c)))))));
  // d: { id, label, kind (usd, pct, x, yrs), wide }. A percent is typed as a percent and kept as a fraction. An empty box is NaN
  const field = (vals, d, onChange) => { const id = 'w' + ++seq, kind = d.kind || 'usd', scale = kind === 'pct' ? 100 : 1;
    const inp = h('input', { class: 'input num', type: 'text', inputmode: 'decimal', autocomplete: 'off', id, value: typed(kind, vals[d.id]) });
    inp.addEventListener('input', () => { vals[d.id] = parse(inp.value) / scale; onChange(); }); inp.addEventListener('blur', () => { inp.value = typed(kind, vals[d.id]); });
    return h('div', { class: 'field' + (d.wide ? ' wide' : '') }, h('label', { for: id }, d.label + (UNIT[kind] || '')), inp); };
  return { h, f, chip, out, outs, pass, fig, table, field };
}

// Inputs on the left, results and a figure on the right. def.paint(vals) returns what goes on the right, and runs on every keystroke.
function panel(host, app, def, arg) {
  const { h, field } = kit(app); const vals = def.start(arg), res = h('div', { class: 'w-res' }), redo = (a) => panel(host, app, def, a);
  const paint = () => res.replaceChildren(...[def.paint(vals)].flat(Infinity).filter(Boolean));
  host.replaceChildren(h('div', { class: 'w-grid' }, h('div', { class: 'card w-in' },
    h('div', { class: 'w-head' }, h('b', null, 'Change any number'), h('button', { class: 'btn btn-sm btn-quiet', type: 'button', onclick: () => redo(arg) }, 'Reset')), def.top ? def.top(arg, redo) : null,
    def.sets(vals, paint).map((s) => h('fieldset', { class: 'w-set' }, h('legend', null, s.legend), h('div', { class: 'w-fields' }, s.fields.map((d) => (d.nodeType ? d : field(vals, d, paint)))), s.note ? h('p', { class: 'small muted' }, s.note) : null))), res));
  paint();
}
function caseOf(host, app) {
  const c = app.S.caseFile; if (c && c.opco && c.propco && c.request && c.collateral && c.global && c.owners) return c;
  host.replaceChildren(app.h('div', { class: 'empty' }, 'The case file is not available yet, so this calculator has no numbers to start from')); return null;
}

export const WIDGETS = {
  payment: { title: 'Payment and amortization', x: 'What a loan costs each month, how much of that is interest, and what is still owed on the day it comes due.',
    mount(host, app) { const c = caseOf(host, app); if (!c) return; const { h, f, out, outs, fig, table } = kit(app), rq = c.request;
      const LOANS = { equip: { ...rq.equip, amortYears: rq.equip.years, termYears: rq.equip.years }, cre: rq.cre };
      panel(host, app, {
        start: (k = 'equip') => { const l = LOANS[k]; return { amount: l.amount, rate: l.rate, amortYears: l.amortYears, termYears: l.termYears }; },
        top: (k = 'equip', redo) => h('div', { class: 'tabs w-pick', role: 'group', 'aria-label': 'Start from a loan in the case' }, Object.entries(LOANS).map(([id, l]) => h('button', { class: 'tab', type: 'button', ...pressed(id === k), onclick: () => redo(id) }, l.name))),
        sets: () => [{ legend: 'The loan', note: 'Payments are monthly, 12 a year. When the term is shorter than the payment schedule, the rest comes due as a balloon', fields: [{ id: 'amount', label: 'Loan amount' }, { id: 'rate', label: 'Interest rate', kind: 'pct' }, { id: 'amortYears', label: 'Payment schedule', kind: 'yrs' }, { id: 'termYears', label: 'Term', kind: 'yrs' }] }],
        paint: (v) => { const L = MATH.loan(v), higher = [0, 1, 2, 3].map((pts) => ({ pts, rate: v.rate + pts / 100, ...MATH.loan({ ...v, rate: v.rate + pts / 100 }) }));
          return [outs(out('Monthly payment', f(L.payment, 'usd2'), { key: true }), out('Yearly debt service', f(L.annual), { note: '12 monthly payments' }), out('Interest paid over the term', f(L.interest)),
            out('Balloon owed at maturity', f(L.balloon), { note: !ok(L.balloon) ? null : L.balloon >= 1 ? 'The term ends before the payment schedule does, so this amount must be repaid or refinanced' : 'The loan is paid off by the end of the term' })),
            fig({ kind: 'line', title: 'Balance left by year', xname: 'Year', x: L.points.map((p) => (p.year ? String(Math.round(p.year * 10) / 10) : 'Start')), fmt: 'usd', area: true, cap: 'Early payments are mostly interest, so the balance falls slowly at first and faster near the end',
              series: [{ name: 'Balance', tone: 'a', vals: L.points.map((p) => p.balance) }] }, [L.payment]),
            h('div', { class: 'w-block' }, h('h3', null, 'What if the rate is higher'), table(['Rate', 'Monthly payment', 'Yearly debt service', 'More each year'],
              higher.map((m) => [`${f(m.rate, 'pct2')}, ${m.pts ? `up ${m.pts} ${m.pts === 1 ? 'point' : 'points'}` : 'as entered'}`, f(m.payment, 'usd2'), f(m.annual), m.pts ? f(m.annual - L.annual) : '-'])))]; } }); } },

  dscr: { title: 'Debt service coverage', x: 'How many times the cash a business makes covers its loan payments, before and after the owners take money out.',
    mount(host, app) { const c = caseOf(host, app); if (!c) return; const { f, out, outs, pass, fig } = kit(app), cv = c.opco.coverage, rq = c.request;
      panel(host, app, {
        start: () => ({ ebitda: cv.ebitda, taxes: cv.taxes, distributions: cv.distributions, existing: cv.existingTermService + rq.line.annualInterest, amount: rq.equip.amount, rate: rq.equip.rate, years: rq.equip.years, minimum: cv.policyMinimum }),
        sets: () => [{ legend: `Cash flow, ${cv.year}`, fields: [{ id: 'ebitda', label: 'EBITDA' }, { id: 'taxes', label: 'Taxes' }, { id: 'distributions', label: 'Distributions to owners' }, { id: 'minimum', label: 'Minimum coverage', kind: 'x' }] },
          { legend: 'Debt', note: 'Existing debt service starts as the old equipment notes plus interest on a fully drawn line of credit. The new loan starts as the equipment loan', fields: [{ id: 'existing', label: 'Existing debt service a year', wide: true }, { id: 'amount', label: 'New loan amount', wide: true }, { id: 'rate', label: 'Interest rate', kind: 'pct' }, { id: 'years', label: 'Time to repay', kind: 'yrs' }] }],
        paint: (v) => { const D = MATH.dscr(v);
          return [outs(out('Cash before distributions', f(D.cashBefore), { note: 'EBITDA less taxes' }), out('Debt service with the new loan', f(D.service), { note: ok(D.service) ? `${f(v.existing)} existing plus ${f(D.newService)} new` : null }),
            out('Coverage before distributions', f(D.before, 'x'), { status: pass(D.before, v.minimum) }), out('Coverage after distributions', f(D.after, 'x'), { key: true, status: pass(D.after, v.minimum) }),
            out('Largest new loan that still meets the minimum', f(D.maxAfter), { note: ok(D.maxAfter, D.maxBefore) ? `Counted after distributions. Before distributions it is ${f(D.maxBefore)}` : null })),
            fig({ kind: 'bars', title: 'Coverage against the minimum', fmt: 'x', ref: { v: v.minimum, label: 'Minimum' }, cap: 'A bar that stops short of the line misses the test. The last two show the same debt if EBITDA slips',
              items: [{ label: 'Before distributions', v: D.before, tone: 'a' }, { label: 'After distributions', v: D.after, tone: 'b' }, { label: 'After distributions, EBITDA down 10%', v: D.down[0], tone: 'c' }, { label: 'After distributions, EBITDA down 20%', v: D.down[1], tone: 'd' }] }, [D.before, D.after, v.minimum, ...D.down])]; } }); } },

  cre: { title: 'Property loan sizing', x: 'Three tests cap a real estate loan: value, coverage and debt yield. The lowest answer is the most the bank will lend.',
    mount(host, app) { const c = caseOf(host, app); if (!c) return; const { h, f, chip, out, outs, pass, fig, table } = kit(app), u = c.propco.underwritten, q = c.request.cre, pr = c.propco.property;
      const r = (x, places) => Math.round(x * 10 ** places) / 10 ** places;
      panel(host, app, {
        // the coverage and debt yield floors are read back out of the loan sizes the case worked out
        start: () => ({ rent: u.grossRent, vacancy: u.vacancy / u.grossRent, expenses: u.management + u.ownerExpenses, reserves: u.reserves, capRate: pr.capRate, appraised: pr.appraised, loan: q.amount, rate: q.rate, amortYears: q.amortYears, stressAdd: c.request.rates.stressAdd,
          maxLtv: c.collateral.realEstate.advance, minDscr: r(u.noi / (pmt(q.rate, 12, q.amortYears * 12, u.maxByDscr) * 12), 2), minDy: r(u.noi / u.maxByDebtYield, 4) }),
        sets: () => [{ legend: 'Income', fields: [{ id: 'rent', label: 'Gross rent a year' }, { id: 'vacancy', label: 'Vacancy rate', kind: 'pct' }, { id: 'expenses', label: 'Expenses' }, { id: 'reserves', label: 'Reserves' }] },
          { legend: 'Value', note: 'Clear the appraised value to use income divided by the cap rate instead', fields: [{ id: 'capRate', label: 'Cap rate', kind: 'pct' }, { id: 'appraised', label: 'Appraised value' }] },
          { legend: 'Loan', fields: [{ id: 'loan', label: 'Loan requested', wide: true }, { id: 'rate', label: 'Interest rate', kind: 'pct' }, { id: 'amortYears', label: 'Amortization', kind: 'yrs' }, { id: 'stressAdd', label: 'Rate rise to test', kind: 'pct', wide: true }] },
          { legend: 'Bank limits', fields: [{ id: 'maxLtv', label: 'Maximum loan to value', kind: 'pct' }, { id: 'minDscr', label: 'Minimum coverage', kind: 'x' }, { id: 'minDy', label: 'Minimum debt yield', kind: 'pct', wide: true }] }],
        paint: (v) => { const P = MATH.cre(v), bound = P.limits.find((l) => l.id === P.binding);
          const tests = [[f(P.ltv, 'pct'), `${f(v.maxLtv, 'pct')} at most`, meets(v.maxLtv, P.ltv)], [f(P.dscr, 'x'), `${f(v.minDscr, 'x')} at least`, meets(P.dscr, v.minDscr)], [f(P.debtYield, 'pct'), `${f(v.minDy, 'pct')} at least`, meets(P.debtYield, v.minDy)]];
          return [outs(out('Net operating income', f(P.noi), { key: true, note: ok(P.noi) ? `Rent less ${f(P.vacancyLoss)} of vacancy, then expenses and reserves` : null }),
            out('Value', f(P.value), { note: v.appraised > 0 ? `The appraised value. Income divided by the cap rate gives ${f(P.atCap)}` : 'Income divided by the cap rate' }), out('Yearly payments on the request', f(P.annual)),
            out('Most the three tests allow', f(P.max), { key: true, note: bound ? `${bound.name} is the binding test` : null, status: ok(P.max, v.loan) ? (v.loan <= P.max ? ['good', 'The request fits'] : ['bad', `The request is ${f(v.loan - P.max)} too large`]) : null }),
            out(`Coverage if the rate rises to ${f(P.stressRate, 'pct2')}`, f(P.dscrStressed, 'x'), { status: pass(P.dscrStressed, v.minDscr), note: ok(P.annualStressed, P.maxStressed) ? `Payments rise to ${f(P.annualStressed)} a year. The coverage test would then allow ${f(P.maxStressed)}` : null })),
            table(['Test', 'This loan', 'Limit', 'Most it allows', 'Result'], P.limits.map((l, i) => [h('span', null, l.name, l.id === P.binding ? h('span', { class: 'chip w-bind' }, 'Binding') : null), tests[i][0], tests[i][1], f(l.v), tests[i][2] === null ? '-' : chip(tests[i][2] ? 'good' : 'bad', tests[i][2] ? 'Meets' : 'Misses')])),
            fig({ kind: 'bars', title: 'Three ways to size the loan', fmt: 'usd', ref: { v: v.loan, label: 'Requested' }, cap: 'The shortest bar is the binding test. It sets the most the bank would lend',
              items: P.limits.map((l, i) => ({ label: l.name + (l.id === P.binding ? ', binding' : ''), v: l.v, tone: 'abc'[i] })) }, [P.max, v.loan])]; } }); } },

  borrowingBase: { title: 'Borrowing base', x: 'A line of credit can only be drawn up to a share of good receivables and inventory. This works out that limit and what is left to draw.',
    mount(host, app) { const c = caseOf(host, app); if (!c) return; const { f, out, outs, fig } = kit(app), a = c.collateral.aging, iv = c.collateral.inventory, b = c.collateral.borrowingBase;
      panel(host, app, {
        start: () => ({ current: a.current, d31: a.d31, d61: a.d61, d90: a.d90, other: a.contra + a.concentrationOver, arRate: b.arRate, inventory: iv.total, invOut: iv.wip, invRate: b.invRate, invCap: b.invCap, commitment: b.commitment, outstanding: b.outstanding }),
        sets: () => [{ legend: `Receivables by age, ${a.asOf}`, note: 'Invoices over 90 days old never count', fields: [{ id: 'current', label: 'Current, 0 to 30 days' }, { id: 'd31', label: '31 to 60 days' }, { id: 'd61', label: '61 to 90 days' }, { id: 'd90', label: 'Over 90 days' }, { id: 'other', label: 'Offsets and other ineligibles' }, { id: 'arRate', label: 'Receivables advance rate', kind: 'pct' }] },
          { legend: 'Inventory', fields: [{ id: 'inventory', label: 'Inventory' }, { id: 'invOut', label: 'Work in process, not eligible' }, { id: 'invRate', label: 'Inventory advance rate', kind: 'pct' }, { id: 'invCap', label: 'Cap on the inventory advance' }] },
          { legend: 'The line', fields: [{ id: 'commitment', label: 'Commitment' }, { id: 'outstanding', label: 'Owed today' }] }],
        paint: (v) => { const B = MATH.borrowingBase(v);
          return [outs(out('Eligible receivables', f(B.eligible), { note: ok(B.eligible) ? `${f(B.total)} in total less ${f(B.ineligible)} over 90 days or offset` : null }), out('Receivables advance', f(B.arAvail)), out('Eligible inventory', f(B.invEligible)),
            out('Inventory advance', f(B.invAvail), { note: B.capped ? `Held at the cap. Without it the advance would be ${f(B.invUncapped)}` : null }), out('Borrowing base', f(B.base), { key: true }),
            out('Available to borrow', f(B.availability), { note: 'The lower of the borrowing base and the commitment' }),
            out(B.excess < 0 ? 'Shortfall' : 'Room left to draw', f(Math.abs(B.excess)), { key: true, status: ok(B.excess) ? (B.excess >= 0 ? ['good', 'Inside the limit'] : ['bad', 'Over the limit, the line must be paid down']) : null })),
            fig({ kind: 'waterfall', title: 'From receivables to what can be drawn', fmt: 'usd', cap: 'Each step takes away what the bank will not lend against, then adds the inventory advance',
              items: [{ label: 'Receivables', v: B.total, kind: 'start' }, { label: 'Ineligible', v: B.ineligible, kind: 'sub' }, { label: 'Not advanced', v: B.eligible - B.arAvail, kind: 'sub' }, { label: 'Inventory advance', v: B.invAvail, kind: 'add' }, { label: 'Borrowing base', v: B.base, kind: 'total' },
                B.base > v.commitment && { label: 'Over the commitment', v: B.base - v.commitment, kind: 'sub' }, { label: 'Available', v: B.availability, kind: 'total' }, { label: 'Owed today', v: v.outstanding, kind: 'sub' }, { label: B.excess < 0 ? 'Shortfall' : 'Room left', v: B.excess, kind: 'total' }].filter(Boolean) }, [B.excess, B.total, B.ineligible])]; } }); } },

  globalCashFlow: { title: 'Global cash flow', x: 'One coverage figure for the business, the property and both owners together, and the double-counting mistake that makes it look better than it is.',
    mount(host, app) { const c = caseOf(host, app); if (!c) return; const { h, f, out, outs, pass, fig } = kit(app), g = c.global, own = Object.values(c.owners);
      panel(host, app, {
        start: () => Object.assign({ business: g.businessCashFlow, noi: g.propertyNoi, dsBiz: g.businessDebtService, dsProp: g.propertyDebtService, distBiz: c.opco.coverage.distributions, distProp: c.propco.fy2025.distributions, minimum: c.opco.coverage.policyMinimum, twice: false },
          ...own.map((w, i) => ({ ['inc' + i]: w.cashIncome, ['tax' + i]: w.taxes, ['liv' + i]: w.living, ['ds' + i]: w.debtService }))),
        sets: (vals, paint) => { const id = 'w' + ++seq, toggle = h('div', { class: 'w-check wide' }, h('input', { type: 'checkbox', id, onchange: (e) => { vals.twice = e.target.checked; paint(); } }), h('label', { for: id }, 'Count rent and distributions twice'));
          return [{ legend: 'The two companies', note: 'Business cash flow is EBITDA less taxes, before any distributions', fields: [{ id: 'business', label: 'Business cash flow' }, { id: 'noi', label: 'Property net operating income' }, { id: 'dsBiz', label: 'Business debt service' }, { id: 'dsProp', label: 'Property debt service' }] },
            ...own.map((w, i) => ({ legend: w.name, fields: [{ id: 'inc' + i, label: 'Personal income' }, { id: 'tax' + i, label: 'Taxes' }, { id: 'liv' + i, label: 'Living costs' }, { id: 'ds' + i, label: 'Personal debt service' }] })),
            { legend: 'The test', fields: [{ id: 'minimum', label: 'Minimum coverage', kind: 'x', wide: true }] },
            { legend: 'The classic mistake', note: 'The business cash flow already holds the dollars later paid out as distributions, and the property income already holds the rent. Adding what the owners received on top counts both a second time', fields: [{ id: 'distBiz', label: 'Paid to owners by the business' }, { id: 'distProp', label: 'Paid to owners by the property' }, toggle] }]; },
        paint: (v) => { const G = MATH.global({ business: v.business, noi: v.noi, businessDebt: v.dsBiz, propertyDebt: v.dsProp, distributions: [v.distBiz, v.distProp], owners: own.map((_, i) => ({ income: v['inc' + i], taxes: v['tax' + i], living: v['liv' + i], debt: v['ds' + i] })) });
          const cash = v.twice ? G.wrongAvailable : G.available, ratio = v.twice ? G.wrongDscr : G.dscr, cushion = cash - G.service;
          const left = [{ h: 'Business cash flow', v: v.business, tone: 'a' }, { h: 'Property income', v: v.noi, tone: 'b' }, ...own.map((w, i) => ({ h: `${first(w)}, personal income`, v: v['inc' + i], tone: 'c' })), v.twice && { h: 'Distributions, counted again', v: G.twice, tone: 'bad' }, cushion < 0 && { h: 'Shortfall', v: -cushion, tone: 'bad' }].filter(Boolean);
          const right = [{ h: 'Owners, taxes and living costs', v: G.costs, tone: 'n' }, { h: 'Business debt', v: v.dsBiz, tone: 'a' }, { h: 'Property debt', v: v.dsProp, tone: 'b' }, { h: 'Personal debt', v: G.personalDebt, tone: 'c' }, cushion > 0 && { h: v.twice ? 'Cushion, overstated' : 'Cushion', v: cushion, tone: v.twice ? 'bad' : 'good' }].filter(Boolean);
          const drawable = [...left, ...right].every((x) => x.v >= 0) ? cushion : NaN;
          return [outs(out('Cash available', f(cash), { note: ok(cash) ? `${f(G.income)} of income less ${f(G.costs)} of taxes and living costs${v.twice ? `, plus ${f(G.twice)} counted a second time` : ''}` : null }), out('All debt service', f(G.service)),
            out('Global coverage', f(ratio, 'x'), { key: true, status: v.twice ? (ok(ratio) ? ['bad', 'Wrong, the same dollars are counted twice'] : null) : pass(G.dscr, v.minimum) }),
            v.twice ? out('Done right', f(G.dscr, 'x'), { status: pass(G.dscr, v.minimum), note: ok(G.dscr, G.wrongDscr) ? `The mistake lifts the ratio by ${f(G.wrongDscr - G.dscr, 'x')}` : null }) : out(cushion < 0 ? 'Shortfall after all payments' : 'Cushion after all payments', f(Math.abs(cushion)))),
            fig({ kind: 'balance', title: 'Everything in, and where it goes', fmt: 'usd', cap: v.twice ? 'The red block on the left is money already inside the business and property figures. The cushion it creates is not real' : 'Coverage is the cash left after taxes and living costs, divided by all the debt payments',
              left: { h: 'Cash coming in', items: left.filter((x) => x.v > 0) }, right: { h: 'Where it goes', items: right.filter((x) => x.v > 0) } }, [drawable], 'The picture needs every amount filled in and none below zero'),
            v.twice ? fig({ kind: 'bars', title: 'How far the mistake inflates the ratio', fmt: 'x', ref: { v: v.minimum, label: 'Minimum' }, items: [{ label: 'Done right', v: G.dscr, tone: 'a' }, { label: 'Double counted (wrong)', v: G.wrongDscr, tone: 'bad' }] }, [G.dscr, G.wrongDscr, v.minimum]) : null]; } }); } },

  ratios: { title: 'Ratio dashboard', x: 'Every ratio an analyst reads off a set of statements, with what each one is saying and how it has moved.',
    mount(host, app, key = 'fy2025') { const c = caseOf(host, app); if (!c) return; const { h, f, out, fig, field } = kit(app), o = c.opco, KEYS = ['fy2023', 'fy2024', 'fy2025', 'ytd2026'].filter((k) => o[k]), p = o[key] || o[KEYS[0]];
      const INPUTS = [['Income statement', [['revenue', 'Sales'], ['cogs', 'Cost of goods sold'], ['totalOpex', 'Operating expenses with depreciation'], ['depreciation', 'Depreciation'], ['otherIncome', 'Other income'], ['interest', 'Interest expense'], ['taxes', 'Taxes']]],
        ['Assets', [['cash', 'Cash'], ['ar', 'Accounts receivable'], ['inventory', 'Inventory'], ['otherCurrent', 'Other current assets'], ['netFixed', 'Equipment, net'], ['dueFromOwner', 'Due from owner']]],
        ['Liabilities', [['ap', 'Accounts payable'], ['accrued', 'Accrued expenses'], ['line', 'Line of credit'], ['cpltd', 'Term debt due within a year'], ['ltd', 'Term debt due later'], ['subDebt', 'Owner loans, subordinated']]]];
      const cents = (v) => f(v * 100, 'num1'), days = (v) => f(v, 'num'), times = (v) => f(v, 'num1');
      // rows: [key in MATH.ratios, label, format, what the number says]. plot: the rows drawn as a trend
      const GROUPS = [{ name: 'Liquidity', q: 'Can it pay what is due this year', kind: 'line', fmt: 'x', plot: ['currentRatio', 'quickRatio'], rows: [['currentRatio', 'Current ratio', 'x', (v) => `${f(v, 'usd2')} of current assets for each dollar due within a year`], ['quickRatio', 'Quick ratio', 'x', (v) => `${f(v, 'usd2')} of cash and receivables for each dollar due within a year`],
          ['workingCapital', 'Working capital', 'usd', (v) => (v >= 0 ? 'Current assets left over after everything due within a year' : 'Current assets fall short of what is due within a year')]] },
        { name: 'Activity', q: 'How fast cash moves through the business', kind: 'line', fmt: 'days', plot: ['arDays', 'invDays', 'apDays'], rows: [['arDays', 'Days to collect receivables', 'days', (v) => `Customers take about ${days(v)} days to pay`], ['invDays', 'Days of inventory', 'days', (v) => `Stock sits about ${days(v)} days before it is sold`],
          ['apDays', 'Days to pay suppliers', 'days', (v) => `Suppliers wait about ${days(v)} days to be paid`], ['cashCycle', 'Cash cycle', 'days', (v) => `Cash is tied up about ${days(v)} days between paying suppliers and being paid`]] },
        { name: 'Leverage', q: 'How much of the business belongs to creditors', kind: 'line', fmt: 'x', plot: ['debtToWorth', 'debtToEbitda'], rows: [['debtToWorth', 'Total liabilities to equity', 'x', (v) => (v >= 0 ? `Creditors have ${f(v, 'usd2')} in the business for each dollar the owners have` : 'Liabilities are larger than assets, so no equity is left')],
          ['debtToTnw', 'Liabilities to tangible net worth', 'x', () => 'The same test with owner loans counted as equity and the amount due from the owner taken out'], ['debtToEbitda', 'Debt to EBITDA', 'x', (v) => `All borrowed money equals about ${times(v)} years of EBITDA`]] },
        { name: 'Coverage', q: 'Does profit carry the interest bill', kind: 'cols', fmt: 'x', plot: ['interestCoverage'], rows: [['interestCoverage', 'EBITDA to interest', 'x', (v) => `EBITDA covers the interest bill ${times(v)} times`], ['ebitCoverage', 'Profit before interest and tax, to interest', 'x', (v) => `After depreciation, profit still covers interest ${times(v)} times`]] },
        { name: 'Profit', q: 'What is left of each sales dollar', kind: 'line', fmt: 'pct', plot: ['grossMargin', 'ebitdaMargin', 'netMargin'], rows: [['grossMargin', 'Gross margin', 'pct', (v) => `${cents(v)} cents of each sales dollar is left after the cost of the goods`], ['opMargin', 'Operating margin', 'pct', (v) => `${cents(v)} cents is left after running costs`],
          ['ebitdaMargin', 'EBITDA margin', 'pct', (v) => `${cents(v)} cents is left before interest, tax and depreciation`], ['netMargin', 'Net margin', 'pct', (v) => `${cents(v)} cents is profit on the bottom line`],
          ['returnOnAssets', 'Return on assets', 'pct', (v) => `Each dollar of assets earned ${cents(v)} cents over a year`], ['returnOnEquity', 'Return on equity', 'pct', (v) => `Each dollar of equity earned ${cents(v)} cents over a year`]] }];
      const vals = { months: p.months }; INPUTS.forEach(([, fs]) => fs.forEach(([id]) => { vals[id] = p[id]; }));
      const board = h('div', { class: 'w-board' }), sums = h('div', { class: 'row' });
      const paint = () => { const now = MATH.ratios(vals), all = KEYS.map((k) => (o[k] === p ? now : MATH.ratios(o[k])));
        sums.replaceChildren(...[['Gross profit', now.grossProfit], ['EBITDA', now.ebitda], ['Net income', now.netIncome], ['Total assets', now.assets], ['Equity, the balancing figure', now.equity]].map(([label, v]) => h('span', { class: 'chip num' }, `${label} ${f(v)}`)));
        board.replaceChildren(...GROUPS.map((g) => h('section', { class: 'card w-group' }, h('div', { class: 'w-ghead' }, h('h3', null, g.name), h('span', { class: 'small muted' }, g.q)), h('div', { class: 'w-gbody' },
          h('div', { class: 'w-rows' }, g.rows.map(([id, label, kind, read]) => out(label, f(now[id], kind), { note: ok(now[id]) ? read(now[id]) : 'Needs a number in every box above' }))),
          fig({ kind: g.kind, title: `${g.name} by period`, fmt: g.fmt, xname: 'Period', [g.kind === 'cols' ? 'cats' : 'x']: KEYS.map((k) => o[k].label), series: g.plot.map((id, i) => ({ name: g.rows.find((r) => r[0] === id)[1], tone: 'abcd'[i], vals: all.map((r) => (ok(r[id]) ? r[id] : null)) })) }, g.plot.map((id) => now[id])))))); };
      host.replaceChildren(h('div', { class: 'tabs', role: 'group', 'aria-label': 'Period' }, KEYS.map((k) => h('button', { class: 'tab', type: 'button', ...pressed(o[k] === p), onclick: () => WIDGETS.ratios.mount(host, app, k) }, o[k].label))),
        h('div', { class: 'card w-in' }, h('div', { class: 'w-head' }, h('div', { class: 'row' }, h('b', null, `${o.short}, ${p.label}`), h('span', { class: 'chip' }, p.source), h('span', { class: 'small muted' }, 'Change any number')), h('button', { class: 'btn btn-sm btn-quiet', type: 'button', onclick: () => WIDGETS.ratios.mount(host, app, key) }, 'Reset')),
          INPUTS.map(([legend, fs]) => h('fieldset', { class: 'w-set' }, h('legend', null, legend), h('div', { class: 'w-fields many' }, fs.map(([id, label]) => field(vals, { id, label }, paint))))), sums,
          p.months < 12 ? h('p', { class: 'small muted' }, `This period covers ${p.months} months. The returns and debt to EBITDA are scaled up to a full year`) : null), board);
      paint(); } },

  spreadIt: { title: 'Spreading practice', x: 'Spreading is copying a borrower\'s statement into the bank\'s own layout, line by line. Read the document on the left and fill in the spread on the right.',
    mount(host, app) { const c = caseOf(host, app); if (!c) return; const { h, f, chip } = kit(app), o = c.opco, p = o.fy2025;
      const gp = (e) => e.sales - e.cogs, op = (e) => gp(e) - e.officer - e.payroll - e.rent - e.other - e.dep, pt = (e) => op(e) + e.otherInc - e.interest, ni = (e) => pt(e) - e.taxes;
      const ca = (e) => e.cash + e.ar + e.inv + e.oca, ta = (e) => ca(e) + e.nfa + e.due, cl = (e) => e.ap + e.acc + e.line + e.cpltd, tl = (e) => cl(e) + e.ltd + e.sub, tle = (e) => tl(e) + e.equity;
      // src: [label, amount, 't' for a total or 's' for a section heading]. rows: [id, label, answer] is a cell to fill, [null, label, formula] a total worked out from the cells
      const SHEETS = [{ name: 'Income statement', doc: 'Statement of income', when: `Year ended ${p.end}`,
        src: [['Net sales', p.revenue], ['Cost of sales', p.cogs], ['Gross profit', p.grossProfit, 't'], ['Operating expenses', null, 's'], ['Salaries and wages', p.payroll], ['Officers\' compensation', p.officerComp], ['Rent', p.rent], ['Depreciation', p.depreciation], ['Other operating expenses', p.otherOpex], ['Total operating expenses', p.totalOpex, 't'],
          ['Income from operations', p.operatingProfit, 't'], ['Other income', p.otherIncome], ['Interest expense', -p.interest], ['Income before income taxes', p.pretax, 't'], ['Provision for state income taxes', p.taxes], ['Net income', p.netIncome, 't']],
        rows: [['sales', 'Sales', p.revenue], ['cogs', 'Cost of goods sold', p.cogs], [null, 'Gross profit', gp], ['officer', 'Officer pay', p.officerComp], ['payroll', 'Other payroll', p.payroll], ['rent', 'Rent', p.rent], ['other', 'Other operating costs', p.otherOpex], ['dep', 'Depreciation', p.depreciation], [null, 'Operating profit', op],
          ['otherInc', 'Other income', p.otherIncome], ['interest', 'Interest expense', p.interest], [null, 'Profit before tax', pt], ['taxes', 'Taxes', p.taxes], [null, 'Net income', ni], [null, 'EBITDA', (e) => pt(e) + e.interest + e.dep]] },
      { name: 'Balance sheet', doc: 'Balance sheet', when: `As of ${p.end}`, tie: (e) => [ta(e), tle(e)],
        src: [['Assets', null, 's'], ['Cash and cash equivalents', p.cash], ['Accounts receivable, trade', p.ar], ['Inventories', p.inventory], ['Prepaid expenses and other', p.otherCurrent], ['Total current assets', p.totalCurrentAssets, 't'], ['Property and equipment, at cost', p.grossFixed], ['Less accumulated depreciation', -p.accumDep], ['Property and equipment, net', p.netFixed, 't'], ['Due from stockholder', p.dueFromOwner], ['Total assets', p.totalAssets, 't'],
          ['Liabilities and stockholders\' equity', null, 's'], ['Accounts payable, trade', p.ap], ['Accrued expenses', p.accrued], ['Line of credit', p.line], ['Current portion of long-term debt', p.cpltd], ['Total current liabilities', p.totalCurrentLiab, 't'], ['Long-term debt, less current portion', p.ltd], ['Notes payable to stockholders, subordinated', p.subDebt], ['Total liabilities', p.totalLiab, 't'],
          ['Common stock', p.stock], ['Additional paid-in capital', p.apic], ['Retained earnings', p.retained], ['Total stockholders\' equity', p.equity, 't'], ['Total liabilities and stockholders\' equity', p.totalLiabEquity, 't']],
        rows: [['cash', 'Cash', p.cash], ['ar', 'Accounts receivable', p.ar], ['inv', 'Inventory', p.inventory], ['oca', 'Other current assets', p.otherCurrent], [null, 'Current assets', ca], ['nfa', 'Net fixed assets', p.netFixed], ['due', 'Due from owner', p.dueFromOwner], [null, 'Total assets', ta], ['ap', 'Accounts payable', p.ap], ['acc', 'Accrued expenses', p.accrued], ['line', 'Line of credit', p.line],
          ['cpltd', 'Term debt due within a year', p.cpltd], [null, 'Current liabilities', cl], ['ltd', 'Term debt due later', p.ltd], ['sub', 'Owner loans, subordinated', p.subDebt], [null, 'Total liabilities', tl], ['equity', 'Equity', p.equity], [null, 'Total liabilities and equity', tle]] }];
      const state = SHEETS.map(() => ({ e: {}, done: false, shown: false }));
      const show = (n) => { const S = SHEETS[n], st = state[n], cells = S.rows.filter((r) => r[0]), ans = Object.fromEntries(cells.map((r) => [r[0], r[2]])), near = cells.length, inputs = {}, marks = {}, totals = [];
        const score = h('b', { class: 'num', role: 'status' }), tie = h('div', { role: 'status' });
        // st.e holds what was typed. Nothing is marked until Check, and any new typing clears the marks
        const mark = () => { const e = Object.fromEntries(cells.map((r) => [r[0], Math.abs(parse(st.e[r[0]]))])); let right = 0;
          cells.forEach(([id, , a]) => { const good = Math.abs(e[id] - a) <= 1; right += good; marks[id].replaceChildren(...(st.done ? [chip(good ? 'good' : 'bad', good ? 'Right' : ok(e[id]) ? 'Wrong' : 'Empty')] : [])); if (st.done && !good) inputs[id].setAttribute('aria-invalid', 'true'); else inputs[id].removeAttribute('aria-invalid'); });
          totals.forEach(([fn, val, mk]) => { const mine = fn(e), good = Math.abs(mine - fn(ans)) <= near; val.textContent = st.done ? f(mine, 'num') : ''; mk.replaceChildren(...(st.done ? [chip(good ? 'good' : 'bad', good ? 'Ties' : 'Off')] : [])); });
          score.textContent = st.shown ? 'Answers shown' : st.done ? `${right} of ${cells.length} right` : `${cells.length} cells to fill`;
          const t = S.tie && st.done ? S.tie(e) : null, even = t && Math.abs(t[0] - t[1]) <= near;
          tie.replaceChildren(...(t ? [chip(even ? 'good' : 'bad', !ok(...t) ? 'Fill in every cell to test whether it balances' : even ? `It balances. Assets, and liabilities plus equity, are both ${f(t[0])}` : `Out of balance by ${f(Math.abs(t[0] - t[1]))}`)] : [])); };
        const body = S.rows.map(([id, label, a]) => { if (!id) { const val = h('td', { class: 'r' }), mk = h('td', { class: 'w-mark' }); totals.push([a, val, mk]); return h('tr', { class: 'total' }, h('td', null, label), val, mk); }
          const dom = 'w' + ++seq, inp = h('input', { class: 'input num', type: 'text', inputmode: 'decimal', autocomplete: 'off', id: dom, value: st.e[id] || '' });
          inp.addEventListener('input', () => { st.e[id] = inp.value; st.done = st.shown = false; mark(); }); inputs[id] = inp; marks[id] = h('td', { class: 'w-mark' });
          return h('tr', null, h('td', null, h('label', { for: dom }, label)), h('td', { class: 'r' }, inp), marks[id]); });
        const reveal = () => { cells.forEach(([id, , a]) => { st.e[id] = inputs[id].value = typed('usd', a); }); st.done = st.shown = true; mark(); };
        host.replaceChildren(h('div', { class: 'tabs', role: 'group', 'aria-label': 'Statement to spread' }, SHEETS.map((x, i) => h('button', { class: 'tab', type: 'button', ...pressed(i === n), onclick: () => show(i) }, `${i + 1}. ${x.name}`))),
          h('div', { class: 'w-split' }, h('section', null, h('h3', null, 'Source document'), h('div', { class: 'tablewrap' }, h('table', { class: 't w-src' }, h('thead', null, h('tr', null, h('th', { scope: 'col' }, `${o.name}, ${S.doc}`), h('th', { class: 'r', scope: 'col' }, S.when))),
            h('tbody', null, S.src.map(([label, v, kind]) => (kind === 's' ? h('tr', null, h('td', { class: 'w-sec', colspan: 2 }, label)) : h('tr', { class: kind === 't' ? 'total' : null }, h('td', null, label), h('td', { class: 'r' }, f(v, 'num'))))))))),
          h('section', null, h('h3', null, 'Your spread'), h('div', { class: 'tablewrap' }, h('table', { class: 't w-spread' }, h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Line'), h('th', { class: 'r', scope: 'col' }, p.label), h('th', { scope: 'col' }, 'Mark'))), h('tbody', null, body))),
            h('div', { class: 'row between' }, h('div', { class: 'row' }, h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { st.done = true; mark(); } }, 'Check'), h('button', { class: 'btn', type: 'button', onclick: reveal }, 'Show answers'),
              h('button', { class: 'btn btn-quiet', type: 'button', onclick: () => { state[n] = { e: {}, done: false, shown: false }; show(n); } }, 'Clear')), score), tie,
            h('p', { class: 'small muted' }, 'Type whole dollars with no minus signs. A cell is right when it is within $1. The totals are added up from your own cells when you check'))));
        mark(); };
      show(0); } },

  riskRating: { title: 'Risk rating worksheet', x: 'Score a loan on eight factors and see where it lands on a ten-grade scale.',
    mount(host, app) { const c = caseOf(host, app); if (!c) return; const { h, f, fig } = kit(app), o = c.opco, y = o.fy2025, cv = o.coverage, re = c.collateral.realEstate, own = Object.values(c.owners);
      const band = (v, cuts) => { const i = cuts.findIndex((t) => v >= t); return i < 0 ? 5 : i + 1; };
      // [factor, weight, what the case file shows, what each score from 1 to 5 means, starting score where the case gives a number]
      const FACTORS = [['Coverage', 25, `${f(cv.proposedDscrAfterDist, 'x')} with the new loans, after distributions`, ['2.00x or more', '1.50x to 1.99x', '1.25x to 1.49x, meets the usual minimum', '1.00x to 1.24x, under the minimum', 'Under 1.00x, cash does not cover the payments'], band(cv.proposedDscrAfterDist, [2, 1.5, 1.25, 1])],
        ['Leverage', 15, `Total liabilities are ${f(y.debtToWorth, 'x')} equity`, ['1.00x or less', 'Up to 2.00x', 'Up to 3.00x', 'Up to 4.00x', 'Over 4.00x, or no equity left'], band(-y.debtToWorth, [-1, -2, -3, -4])],
        ['Liquidity', 10, `Current ratio of ${f(y.currentRatio, 'x')}`, ['2.00x or more', '1.50x to 1.99x', '1.20x to 1.49x', '1.00x to 1.19x', 'Under 1.00x'], band(y.currentRatio, [2, 1.5, 1.2, 1])],
        ['Collateral', 15, `The real estate loan is ${f(re.ltv, 'pct')} of the appraised value`, ['Loan is 50% of value or less', 'Up to 65% of value', 'Up to 75%, inside the usual limit', 'Up to 90%, over the limit', 'Over 90%, or little to take'], band(-re.ltv, [-0.5, -0.65, -0.75, -0.9])],
        ['Guarantor support', 10, `${own.map(first).join(' and ')} hold ${f(sum(own.map((w) => w.pfs.liquidAssets)))} in cash and securities and would guarantee ${f(c.request.total)} of loans`, ['Liquid assets alone could repay the loans', 'Strong cash and net worth outside the business', 'Some outside net worth, modest cash', 'Little outside the business', 'No guarantee, or nothing behind it'], null],
        ['Management', 10, `In business since ${o.formed}, ${o.employees} employees`, ['Deep team, long record, clear successor', 'Experienced, with a good record', 'Capable, but leans on one or two people', 'Thin, or new to this business', 'A record of missed plans or poor reporting'], null],
        ['Industry', 5, o.business, ['Steady demand, few failures', 'Stable, with mild swings', 'Moves with the economy', 'Sharp swings, or shrinking', 'In distress'], null],
        ['Trend', 10, `Sales grew ${f(y.salesGrowth, 'pct')} in ${y.label}. EBITDA was ${f(o.fy2024.ebitdaMargin, 'pct')} of sales the year before and ${f(y.ebitdaMargin, 'pct')} that year`, ['Sales and margins up three years running', 'Rising, with one flat year', 'Flat', 'Sales or margins falling', 'Losses, or a steep fall'], null]];
      const GRADES = [['Exceptional', 'Almost no chance of loss'], ['Strong', 'Wide room on every test'], ['Good', 'Sound, and could take a bad year'], ['Satisfactory', 'Meets policy with some room'], ['Acceptable', 'Meets policy with little room'], ['Watch', 'Still pass, but the trend needs a closer look'], ['Special mention', 'Potential weaknesses that need close attention'],
        ['Substandard', 'A well-defined weakness puts repayment at risk'], ['Doubtful', 'Collection in full is highly questionable'], ['Loss', 'Considered uncollectible']];
      const scores = FACTORS.map((x) => x[4]), weights = FACTORS.map((x) => x[1]), res = h('div', { class: 'card w-aside' });
      // the scale runs from just above 0.5 to just under 10.5 so each grade gets an equal zone and the ends print as 1 and 10
      const paint = () => { const R = MATH.rating(scores, weights), g = GRADES[R.grade - 1];
        res.replaceChildren(h('div', { class: 'stat' }, h('em', null, g ? `Grade ${R.grade}` : '-'), h('b', null, g ? `${g[0]}. ${g[1]}` : 'Score a factor to see a grade')),
          h('p', { class: 'small muted' }, `Weighted score ${f(R.score, 'num2')} on ${R.scored} of ${FACTORS.length} factors. A score of 1 is strongest and 5 is weakest`),
          fig({ kind: 'scale', title: 'Where it lands on the example scale', min: 0.51, max: 10.49, fmt: 'num', zones: GRADES.map((_, i) => ({ to: i === 9 ? 10.49 : i + 1.5, label: String(i + 1), tone: i < 5 ? 'good' : i === 5 ? 'c' : i === 6 ? 'warn' : 'bad' })), marks: [{ v: R.exact, label: 'This loan, grade' }] }, [R.exact], 'Score at least one factor to place the loan'),
          h('ol', { class: 'w-grades' }, GRADES.map(([name, x], i) => h('li', { 'aria-current': i + 1 === R.grade ? 'true' : null }, h('b', { class: 'num' }, i + 1), h('span', null, name + (i + 1 === R.grade ? ', this loan' : ''), h('small', null, x))))),
          h('p', { class: 'small muted' }, 'Grade 6, watch, is the bank\'s own label for a pass loan that needs a closer look. Grades 7 to 10 use the names regulators give to problem loans. In a real bank those grades follow written definitions and judgment, not a score')); };
      const factors = FACTORS.map(([name, w, fact, words], i) => { const group = 'w' + ++seq, tiles = [], mark = () => tiles.forEach((t, k) => t.classList.toggle('on', scores[i] === k + 1));
        words.forEach((x, k) => { const id = `${group}-${k}`; tiles.push(h('label', { class: 'w-score', for: id }, h('input', { type: 'radio', name: group, id, value: k + 1, checked: scores[i] === k + 1, onchange: () => { scores[i] = k + 1; mark(); paint(); } }), h('b', { class: 'num' }, k + 1), h('span', null, x))); });
        mark(); return h('div', { class: 'card' }, h('fieldset', { class: 'w-set' }, h('legend', null, name, h('span', { class: 'chip' }, `Weight ${w}%`)), h('p', { class: 'small muted' }, 'Case file: ' + fact), h('div', { class: 'w-scores' }, tiles))); });
      host.replaceChildren(h('aside', { class: 'callout t-c' }, h('b', null, 'This scale is an example for practice'), h('p', null, 'Every bank has its own rating scale, with its own grades, factors and weights. The ten grades follow the layout the course uses. The eight factors, weights and score bands are made up for practice. They are not any bank\'s policy.')),
        h('div', { class: 'w-rate' }, h('div', { class: 'w-factors' }, h('div', { class: 'w-head' }, h('span', { class: 'small muted' }, 'Pick one score for each factor. The first four start from the case numbers. The last four are yours to judge'),
          h('button', { class: 'btn btn-sm btn-quiet', type: 'button', onclick: () => WIDGETS.riskRating.mount(host, app) }, 'Reset')), factors), res));
      paint(); } },

  flashcards: { title: 'Flashcards', x: 'Drill the words a credit file uses. Flip a card, then say whether you knew it.',
    mount(host, app) { const { h, rich, S } = app, cards = (S.glossary || []).filter((g) => g && g.id && g.term && String(g.def || '').trim());
      if (!cards.length) { host.replaceChildren(h('div', { class: 'empty' }, h('b', null, 'No cards yet'), h('p', null, 'The glossary definitions are still being written. Cards will show up here once they are in'))); return; }
      const KEY = 'cs.cards', ALL = 'All groups'; let marks = {}; try { marks = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { marks = {}; }
      const save = () => { try { localStorage.setItem(KEY, JSON.stringify(marks)); } catch { /* storage is off: progress lasts for this visit only */ } };
      // a card is one button, so glossary links inside a definition become plain words
      const word = (id) => { const g = (S.gloss || {})[id.trim().toLowerCase()], t = g ? g.term : id; return /^[A-Z][a-z][^A-Z0-9]*$/.test(t) ? t[0].toLowerCase() + t.slice(1) : t; };
      const plain = (def) => String(def).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, id, shown) => shown || word(id));
      const groups = [ALL, ...new Set(cards.map((g) => g.group).filter(Boolean))]; let group = ALL, at = 0, back = false, todo = false;
      const pool = () => cards.filter((g) => group === ALL || g.group === group), deck = () => pool().filter((g) => !todo || marks[g.id] !== 'k');
      const flip = () => { if (deck().length) { back = !back; paint(); } };
      const move = (by) => { const n = deck().length; if (!n) return; at = (at + by + n) % n; back = false; paint(); };
      const rate = (m) => { const g = deck()[at]; if (!g) return; marks[g.id] = m; save(); back = false; if (!(todo && m === 'k')) at += 1; paint(); };
      const sid = 'w' + ++seq, cid = 'w' + ++seq, card = h('button', { class: 'w-card', type: 'button', onclick: flip }), count = h('span', { class: 'num small muted', role: 'status' }), known = h('span', { class: 'num small muted' }), bar = h('i');
      const sel = h('select', { class: 'input', id: sid, onchange: () => { group = sel.value; at = 0; back = false; paint(); } }, groups.map((g) => h('option', { value: g }, g)));
      const only = h('input', { type: 'checkbox', id: cid, onchange: () => { todo = only.checked; at = 0; back = false; paint(); } });
      // after a mouse click the button lets go of focus, so the space bar goes back to flipping the card
      const act = (label, fn, cls = '') => h('button', { class: 'btn ' + cls, type: 'button', onclick: (e) => { fn(); if (e.detail) e.currentTarget.blur(); } }, label);
      const acts = [act('Back', () => move(-1)), act('Flip', flip), act('Next', () => move(1)), act('Again', () => rate('a')), act('Knew it', () => rate('k'), 'btn-primary')];
      const paint = () => { const all = pool(), d = deck(), n = all.filter((g) => marks[g.id] === 'k').length; if (at >= d.length) at = 0; const g = d[at];
        known.textContent = `${n} of ${all.length} known`; bar.style.width = (all.length ? (n / all.length) * 100 : 0) + '%'; count.textContent = g ? `Card ${at + 1} of ${d.length}` : 'No cards left';
        [card, ...acts].forEach((b) => { b.disabled = !g; }); card.classList.toggle('back', back && !!g);
        card.replaceChildren(...(!g ? [h('span', { class: 'face' }, 'Every card in this group is marked Knew it'), h('span', { class: 'hint' }, 'Untick the box above to see them all again')]
          : back ? [h('span', { class: 'face', html: rich(plain(g.def)) }), h('span', { class: 'hint' }, g.term + (g.aka ? `, also called ${g.aka}` : ''))]
            : [h('span', { class: 'face' }, g.term), g.aka ? h('span', { class: 'aka' }, 'Also called ' + g.aka) : null, h('span', { class: 'hint' }, marks[g.id] === 'k' ? 'You knew this one last time' : marks[g.id] === 'a' ? 'You asked to see this one again' : 'Flip to see what it means')]).filter(Boolean)); };
      const onKey = (e) => { if (!card.isConnected) { document.removeEventListener('keydown', onKey); return; } const t = e.target, on = (s) => !!(t && t.closest && t.closest(s));
        if (e.metaKey || e.ctrlKey || e.altKey || on('input, select, textarea')) return;
        if (e.key === ' ') { if (on('button, a')) return; e.preventDefault(); flip(); } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1); } };
      document.addEventListener('keydown', onKey);
      host.replaceChildren(h('div', { class: 'w-cards' }, h('div', { class: 'card w-bar' }, h('div', { class: 'field' }, h('label', { for: sid }, 'Group'), sel), h('div', { class: 'w-check' }, only, h('label', { for: cid }, 'Skip the cards I already know')),
        h('div', { class: 'w-known' }, h('div', { class: 'row between' }, known, h('button', { class: 'btn btn-sm btn-quiet', type: 'button', onclick: () => { pool().forEach((g) => { delete marks[g.id]; }); save(); at = 0; back = false; paint(); } }, 'Start this group over')), h('div', { class: 'meter' }, bar))),
        h('div', { class: 'row between' }, count, h('span', { class: 'small muted' }, 'Space flips the card. The left and right arrow keys move')), card, h('div', { class: 'row between' }, h('div', { class: 'row' }, acts.slice(0, 3)), h('div', { class: 'row' }, acts.slice(3)))));
      paint(); } },

  docChecklist: { title: 'Document checklist', x: 'What to collect for each kind of loan, from the first meeting to the years after closing.',
    mount(host, app) { const { h } = app;
      const KINDS = [['business', 'Business term loan'], ['line', 'Line of credit'], ['equipment', 'Equipment loan'], ['acquisition', 'Business purchase'], ['cre-owner', 'Real estate the owner occupies'], ['cre-investor', 'Investment real estate'], ['construction', 'Construction loan'], ['sba', 'SBA loan'], ['consumer', 'Consumer loan'], ['farm', 'Farm loan'], ['nonprofit', 'Nonprofit loan']];
      const STAGES = [['application', 'Application'], ['underwriting', 'Underwriting'], ['closing', 'Closing'], ['servicing', 'Servicing'], ['other', 'Other']];
      const calm = (a, b) => h('div', { class: 'empty' }, h('b', null, a), h('p', null, b)), stageOf = (d) => (STAGES.some(([k]) => k === d.stage) ? d.stage : 'other');
      const show = (docs) => { if (!docs.length) { host.replaceChildren(calm('No checklist yet', 'The document library is still being written. The checklist will show up here once it is in')); return; }
        const sid = 'w' + ++seq, list = h('div', { class: 'w-docs' }), tally = h('span', { class: 'num small muted', role: 'status' });
        const paint = () => { const mine = docs.filter((d) => d && d.id && d.name && Array.isArray(d.for) && d.for.includes(sel.value)), boxes = [], count = () => { tally.textContent = boxes.length ? `${boxes.filter((b) => b.checked).length} of ${boxes.length} ticked` : ''; };
          list.replaceChildren(...(!mine.length ? [calm('Nothing is listed for this kind of loan yet', 'Pick another kind of loan, or come back when the library has grown')] : STAGES.map(([k, label]) => { const rows = mine.filter((d) => stageOf(d) === k); if (!rows.length) return null;
            return h('section', { class: 'card w-stage' }, h('div', { class: 'row between' }, h('h3', null, label), h('span', { class: 'chip' }, `${rows.length} ${rows.length === 1 ? 'document' : 'documents'}`)),
              rows.map((d) => { const id = 'w' + ++seq, box = h('input', { type: 'checkbox', id, onchange: count }); boxes.push(box);
                return h('div', { class: 'w-doc' }, box, h('div', null, h('label', { for: id }, d.name), d.x ? h('span', { class: 'small muted' }, d.x) : null), h('a', { class: 'small', href: `#/docs/${d.id}`, 'aria-label': `About ${d.name}` }, 'About')); })); }).filter(Boolean))); count(); };
        const sel = h('select', { class: 'input', id: sid, onchange: paint }, KINDS.map(([v, label]) => h('option', { value: v }, label)));
        host.replaceChildren(h('div', { class: 'card w-bar' }, h('div', { class: 'field' }, h('label', { for: sid }, 'Kind of loan'), sel), h('div', null, tally, h('p', { class: 'small muted' }, 'The ticks are a visual aid. They are not saved'))), list); paint(); };
      host.replaceChildren(h('div', { class: 'skel' }));
      fetch('content/docs.json').then((r) => (r.ok ? r.json() : [])).then((d) => (Array.isArray(d) ? d : []), () => []).then(show); } },
};
