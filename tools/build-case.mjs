// Builds content/case.json: one fictional borrower used across the whole course.
// Every figure is derived here so the three statements tie, the cash flow reconciles and lessons can quote exact numbers.
// Run: node tools/build-case.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const r0 = (x) => Math.round(x);
const r2 = (x) => Math.round(x * 100) / 100;
const r4 = (x) => Math.round(x * 10000) / 10000;
const pmt = (rate, years, pv) => { const i = rate / 12, n = years * 12; return (pv * i) / (1 - (1 + i) ** -n); };
const bal = (rate, years, pv, k) => { const i = rate / 12; const p = pmt(rate, years, pv); return pv * (1 + i) ** k - (p * ((1 + i) ** k - 1)) / i; };

// ---------- operating company ----------
const P = {
  fy2023: { label: 'FY2023', end: '12/31/2023', months: 12, source: 'Tax return', revenue: 6_800_000, cogsPct: 0.712, payrollPct: 0.078, officerComp: 360_000, rent: 216_000, otherPct: 0.062, depreciation: 190_000, interest: 58_000, otherIncome: 9_000, distributions: 250_000,
    cash: 185_000, arDays: 44, invDays: 50, otherCurrent: 45_000, grossFixed: 2_150_000, accumDep: 1_020_000, dueFromOwner: 60_000, apDays: 34, accruedPct: 0.024, termDebt: 520_000, cpltd: 120_000, subDebt: 150_000 },
  fy2024: { label: 'FY2024', end: '12/31/2024', months: 12, source: 'Tax return', revenue: 7_600_000, cogsPct: 0.704, payrollPct: 0.077, officerComp: 380_000, rent: 216_000, otherPct: 0.061, depreciation: 215_000, interest: 66_000, otherIncome: 11_000, distributions: 300_000,
    cash: 160_000, arDays: 46, invDays: 53, otherCurrent: 52_000, capex: 310_000, dueFromOwner: 60_000, apDays: 35, accruedPct: 0.024, termDebt: 590_000, cpltd: 145_000, subDebt: 150_000 },
  fy2025: { label: 'FY2025', end: '12/31/2025', months: 12, source: 'Tax return', revenue: 8_900_000, cogsPct: 0.695, payrollPct: 0.075, officerComp: 400_000, rent: 228_000, otherPct: 0.060, depreciation: 260_000, interest: 79_000, otherIncome: 12_000, distributions: 380_000,
    cash: 140_000, arDays: 47, invDays: 55, otherCurrent: 60_000, capex: 420_000, dueFromOwner: 85_000, apDays: 37, accruedPct: 0.024, termDebt: 705_000, cpltd: 165_000, subDebt: 150_000 },
  ytd2026: { label: '9 months 2026', end: '9/30/2026', months: 9, source: 'Company-prepared', revenue: 7_150_000, cogsPct: 0.698, payrollPct: 0.075, officerComp: 300_000, rent: 171_000, otherPct: 0.060, depreciation: 205_000, interest: 68_000, otherIncome: 8_000, distributions: 290_000,
    cash: 150_000, arDays: 49, invDays: 56, otherCurrent: 66_000, capex: 140_000, dueFromOwner: 85_000, apDays: 36, accruedPct: 0.024, termDebt: 581_000, cpltd: 165_000, subDebt: 150_000 },
};
const STOCK = 50_000, APIC = 200_000, RETAINED_2022 = 1_160_000, STATE_TAX = 0.015;

function income(p) {
  const o = { label: p.label, end: p.end, months: p.months, source: p.source };
  o.revenue = p.revenue; o.cogs = r0(p.revenue * p.cogsPct); o.grossProfit = o.revenue - o.cogs;
  o.payroll = r0(p.revenue * p.payrollPct); o.officerComp = p.officerComp; o.rent = p.rent; o.otherOpex = r0(p.revenue * p.otherPct); o.depreciation = p.depreciation;
  o.totalOpex = o.payroll + o.officerComp + o.rent + o.otherOpex + o.depreciation; o.operatingProfit = o.grossProfit - o.totalOpex;
  o.otherIncome = p.otherIncome; o.interest = p.interest; o.pretax = o.operatingProfit + o.otherIncome - o.interest;
  o.taxes = r0(o.pretax * STATE_TAX); o.netIncome = o.pretax - o.taxes; o.distributions = p.distributions;
  o.ebit = o.pretax + o.interest; o.ebitda = o.ebit + o.depreciation;
  o.grossMargin = r4(o.grossProfit / o.revenue); o.opMargin = r4(o.operatingProfit / o.revenue); o.netMargin = r4(o.netIncome / o.revenue); o.ebitdaMargin = r4(o.ebitda / o.revenue);
  return o;
}
const opco = { name: 'Larkfield Packaging, Inc.', short: 'Larkfield Packaging', entity: 'S corporation', formed: 2009, business: 'Makes corrugated boxes and custom packaging for food processors and regional shippers', naics: '322211', employees: 41 };
let prev = null;
for (const key of ['fy2023', 'fy2024', 'fy2025', 'ytd2026']) {
  const p = P[key]; const o = income(p); const days = (p.months / 12) * 365;
  o.cash = p.cash; o.ar = r0((o.revenue / days) * p.arDays); o.inventory = r0((o.cogs / days) * p.invDays); o.otherCurrent = p.otherCurrent;
  o.totalCurrentAssets = o.cash + o.ar + o.inventory + o.otherCurrent;
  o.grossFixed = prev ? prev.grossFixed + p.capex : p.grossFixed; o.accumDep = prev ? prev.accumDep + p.depreciation : p.accumDep; o.netFixed = o.grossFixed - o.accumDep;
  o.capex = prev ? p.capex : null; o.dueFromOwner = p.dueFromOwner; o.totalAssets = o.totalCurrentAssets + o.netFixed + o.dueFromOwner;
  o.ap = r0((o.cogs / days) * p.apDays); o.accrued = r0(((o.revenue / p.months) * 12) * p.accruedPct);
  o.cpltd = p.cpltd; o.ltd = p.termDebt - p.cpltd; o.termDebt = p.termDebt; o.subDebt = p.subDebt;
  o.stock = STOCK; o.apic = APIC; o.retained = (prev ? prev.retained : RETAINED_2022) + o.netIncome - o.distributions; o.equity = o.stock + o.apic + o.retained;
  o.line = o.totalAssets - (o.ap + o.accrued + o.termDebt + o.subDebt + o.equity);           // the revolving line is the balancing item
  o.totalCurrentLiab = o.ap + o.accrued + o.line + o.cpltd; o.totalLiab = o.totalCurrentLiab + o.ltd + o.subDebt; o.totalLiabEquity = o.totalLiab + o.equity;
  o.seniorDebt = o.line + o.termDebt; o.totalDebt = o.seniorDebt + o.subDebt;
  // ratios
  o.workingCapital = o.totalCurrentAssets - o.totalCurrentLiab; o.currentRatio = r2(o.totalCurrentAssets / o.totalCurrentLiab); o.quickRatio = r2((o.cash + o.ar) / o.totalCurrentLiab);
  o.arDays = p.arDays; o.invDays = p.invDays; o.apDays = p.apDays; o.cashCycle = p.arDays + p.invDays - p.apDays;
  o.tnw = o.equity - o.dueFromOwner; o.effectiveTnw = o.tnw + o.subDebt; o.debtToWorth = r2(o.totalLiab / o.equity); o.debtToTnw = r2((o.totalLiab - o.subDebt) / o.effectiveTnw);
  const annual = 12 / p.months; o.debtToEbitda = r2(o.totalDebt / (o.ebitda * annual)); o.interestCoverage = r2(o.ebitda / o.interest);
  o.returnOnAssets = r4((o.netIncome * annual) / o.totalAssets); o.returnOnEquity = r4((o.netIncome * annual) / o.equity);
  o.salesGrowth = prev && p.months === 12 ? r4(o.revenue / prev.revenue - 1) : null;
  if (o.totalAssets !== o.totalLiabEquity) throw new Error(`${key} does not balance`);
  if (o.line < 0) throw new Error(`${key} line of credit is negative: ${o.line}`);
  opco[key] = o; prev = o;
}
// same period last year, income statement only, for interim comparison
opco.ytd2025 = income({ label: '9 months 2025', end: '9/30/2025', months: 9, source: 'Company-prepared', revenue: 6_540_000, cogsPct: 0.696, payrollPct: 0.075, officerComp: 300_000, rent: 171_000, otherPct: 0.060, depreciation: 190_000, interest: 58_000, otherIncome: 9_000, distributions: 270_000 });
// trailing twelve months to 9/30/2026
const ttm = {}; for (const k of ['revenue', 'cogs', 'grossProfit', 'totalOpex', 'operatingProfit', 'depreciation', 'interest', 'pretax', 'taxes', 'netIncome', 'ebitda', 'distributions']) ttm[k] = opco.fy2025[k] - opco.ytd2025[k] + opco.ytd2026[k];
ttm.label = 'Trailing 12 months to 9/30/2026'; ttm.ebitdaMargin = r4(ttm.ebitda / ttm.revenue); opco.ttm = ttm;

// ---------- UCA cash flow ----------
function uca(a, b) { // a = prior year end, b = current year
  const u = {};
  u.cashFromSales = b.revenue - (b.ar - a.ar); u.cashToSuppliers = -(b.cogs + (b.inventory - a.inventory) - (b.ap - a.ap)); u.cashFromTrading = u.cashFromSales + u.cashToSuppliers;
  u.cashOperatingCosts = -(b.totalOpex - b.depreciation) - (b.otherCurrent - a.otherCurrent) + (b.accrued - a.accrued); u.cashAfterOperations = u.cashFromTrading + u.cashOperatingCosts;
  u.otherIncomeAndTaxes = b.otherIncome - b.taxes; u.netCashAfterOperations = u.cashAfterOperations + u.otherIncomeAndTaxes;
  u.interestPaid = -b.interest; u.distributions = -b.distributions; u.netCashIncome = u.netCashAfterOperations + u.interestPaid + u.distributions;
  u.cpltdPaid = -a.cpltd; u.cashAfterDebtAmortization = u.netCashIncome + u.cpltdPaid;
  u.capex = -(b.netFixed - a.netFixed + b.depreciation); u.investments = -(b.dueFromOwner - a.dueFromOwner); u.financingSurplus = u.cashAfterDebtAmortization + u.capex + u.investments;
  u.lineChange = b.line - a.line; u.newTermDebt = b.termDebt - a.termDebt + a.cpltd; u.subDebtChange = b.subDebt - a.subDebt; u.totalFinancing = u.lineChange + u.newTermDebt + u.subDebtChange;
  u.cashAfterFinancing = u.financingSurplus + u.totalFinancing; u.beginningCash = a.cash; u.endingCash = b.cash;
  if (u.cashAfterFinancing !== b.cash - a.cash) throw new Error('UCA cash flow does not tie to the change in cash');
  u.ucaCoverage = r2(u.netCashAfterOperations / (a.cpltd + b.interest));
  return u;
}
opco.uca2024 = uca(opco.fy2023, opco.fy2024); opco.uca2025 = uca(opco.fy2024, opco.fy2025);

// ---------- the request ----------
const rates = { asOf: 'December 2026', prime: 0.0725, line: 0.0775, equipment: 0.0725, cre: 0.07, stressAdd: 0.02 };
const equipCost = 600_000;
const request = {
  rates,
  line: { name: 'Revolving line of credit', borrower: opco.name, amount: 750_000, rate: rates.line, rateText: 'Prime plus 0.50%, floating', term: '12 months, renewable', payment: 'Interest only monthly', purpose: 'Finance receivables and inventory; refinances the existing line at another bank' },
  equip: { name: 'Equipment term loan', borrower: opco.name, cost: equipCost, amount: 480_000, advance: 0.8, rate: rates.equipment, years: 7, purpose: 'Buy a new converting line (quoted at $600,000) to add capacity' },
  cre: { name: 'Commercial real estate loan', borrower: 'Larkfield Industrial Holdings, LLC', amount: 1_600_000, rate: rates.cre, termYears: 10, amortYears: 25, purpose: 'Refinance the maturing mortgage on the plant and fund a new roof and dock doors' },
};
request.line.annualInterest = r0(request.line.amount * rates.line);
request.equip.monthly = r2(pmt(rates.equipment, 7, 480_000)); request.equip.annual = r0(request.equip.monthly * 12);
request.cre.monthly = r2(pmt(rates.cre, 25, 1_600_000)); request.cre.annual = r0(request.cre.monthly * 12); request.cre.balloon = r0(bal(rates.cre, 25, 1_600_000, 120));
request.cre.annualStressed = r0(pmt(rates.cre + rates.stressAdd, 25, 1_600_000) * 12);
request.total = request.line.amount + request.equip.amount + request.cre.amount;
// support and covenants, as structured in module 25 (the levels every later module tests against)
request.guaranties = 'Unlimited personal guaranties of Dana Whitlock and Luis Serrano, joint and several, on all three loans';
request.covenants = { tested: 'Each fiscal year end, first test 12/31/2027',
  dscrAfterDist: { level: 1.25, text: 'Coverage after distributions, operating company, 1.25x minimum' },
  debtToEbitda: { level: 2.75, text: 'Total debt (owner loans included) to EBITDA, operating company, 2.75x maximum' },
  tnwPlusSub: { level: 1_500_000, text: 'Tangible net worth plus subordinated owner loans, $1,500,000 minimum' },
  propertyDscr: { level: 1.25, text: 'Property coverage, property company, 1.25x minimum' },
  distributions: 'Tax distributions at any time. Others only if coverage after them stays at 1.25x or better' };

// ---------- property company ----------
const propco = { name: 'Larkfield Industrial Holdings, LLC', short: 'Larkfield Industrial Holdings', entity: 'LLC taxed as a partnership', formed: 2017,
  property: { type: 'Industrial building, single tenant', sqft: 42_000, built: 1998, purchased: 2017, cost: 2_100_000, appraised: 2_650_000, appraisalDate: 'October 2026', capRate: 0.0725, lease: 'Triple net lease to Larkfield Packaging through 2035', rentPerSqft: r2(228_000 / 42_000) },
  existing: { lender: 'another bank', balance: 1_412_000, annual: 138_600, matures: 'March 2027' } };
const PP = { fy2023: { rent: 216_000, expenses: 7_000, depreciation: 54_000, interest: 101_000, distributions: 60_000 }, fy2024: { rent: 216_000, expenses: 7_500, depreciation: 54_000, interest: 99_000, distributions: 62_000 }, fy2025: { rent: 228_000, expenses: 8_000, depreciation: 54_000, interest: 97_000, distributions: 70_000 } };
for (const [k, p] of Object.entries(PP)) { const o = { ...p, label: opco[k].label, source: 'Tax return' }; o.noi = p.rent - p.expenses; o.netIncome = o.noi - p.depreciation - p.interest; o.debtService = propco.existing.annual; o.dscr = r2(o.noi / o.debtService); propco[k] = o; }
// the bank's own view of the property's income
const uw = { grossRent: 228_000 }; uw.vacancy = r0(uw.grossRent * 0.05); uw.egi = uw.grossRent - uw.vacancy; uw.management = r0(uw.egi * 0.03); uw.reserves = r0(propco.property.sqft * 0.25); uw.ownerExpenses = 8_000;
uw.noi = uw.egi - uw.management - uw.reserves - uw.ownerExpenses; uw.debtService = request.cre.annual; uw.dscr = r2(uw.noi / uw.debtService); uw.dscrStressed = r2(uw.noi / request.cre.annualStressed);
uw.debtYield = r4(uw.noi / request.cre.amount); uw.ltv = r4(request.cre.amount / propco.property.appraised); uw.valueAtCap = r0(uw.noi / propco.property.capRate); uw.ltvAtCap = r4(request.cre.amount / uw.valueAtCap);
uw.maxByLtv = r0(propco.property.appraised * 0.75); uw.maxByDscr = r0(((uw.noi / 1.25 / 12) * (1 - (1 + rates.cre / 12) ** -300)) / (rates.cre / 12)); uw.maxByDebtYield = r0(uw.noi / 0.10);
uw.breakevenOccupancy = r4((uw.management + uw.reserves + uw.ownerExpenses + uw.debtService) / uw.grossRent);
propco.underwritten = uw;

// ---------- owners ----------
const dana = { name: 'Dana Whitlock', role: 'President', share: 0.6, age: 52, filing: 'Married filing jointly',
  wages: 220_000, spouseWages: 72_000, interestDividends: 9_000, rentalNet: 0, taxes: 172_000, living: 132_000,
  debts: [{ what: 'Home mortgage', balance: 610_000, annual: 46_800 }, { what: 'Auto loan', balance: 28_000, annual: 9_600 }, { what: 'Credit cards', balance: 6_000, annual: 2_400 }],
  pfs: { cash: 240_000, securities: 310_000, retirement: 620_000, residence: 1_450_000, otherRealEstate: 0, vehiclesPersonal: 150_000, opcoInterest: 2_400_000, propcoInterest: 700_000 }, creditScore: 782 };
const luis = { name: 'Luis Serrano', role: 'Vice President, Operations', share: 0.4, age: 47, filing: 'Single',
  wages: 180_000, spouseWages: 0, interestDividends: 4_000, rentalRents: 38_400, rentalExpenses: 9_800, rentalInterest: 11_200, rentalDepreciation: 8_700, taxes: 112_000, living: 96_000,
  debts: [{ what: 'Home mortgage', balance: 520_000, annual: 38_400 }, { what: 'Rental house mortgage', balance: 214_000, annual: 19_200 }, { what: 'Auto loan', balance: 22_000, annual: 7_800 }],
  pfs: { cash: 130_000, securities: 95_000, retirement: 410_000, residence: 980_000, otherRealEstate: 465_000, vehiclesPersonal: 90_000, opcoInterest: 1_600_000, propcoInterest: 460_000 }, creditScore: 741 };
luis.rentalNet = luis.rentalRents - luis.rentalExpenses; luis.scheduleENet = luis.rentalNet - luis.rentalInterest - luis.rentalDepreciation;
for (const g of [dana, luis]) {
  g.k1Income = r0((opco.fy2025.pretax) * g.share); g.opcoDistributions = r0(opco.fy2025.distributions * g.share); g.propcoDistributions = r0(propco.fy2025.distributions * g.share); g.propcoK1 = r0(propco.fy2025.netIncome * g.share);
  g.debtService = g.debts.reduce((a, d) => a + d.annual, 0); g.personalDebt = g.debts.reduce((a, d) => a + d.balance, 0);
  g.cashIncome = g.wages + g.spouseWages + g.interestDividends + g.rentalNet;                // outside the two companies' profits
  g.netCash = g.cashIncome - g.taxes - g.living; g.cashWithDistributions = g.cashIncome + g.opcoDistributions + g.propcoDistributions - g.taxes - g.living; g.personalDscr = r2(g.cashWithDistributions / g.debtService);
  const f = g.pfs; f.totalAssets = f.cash + f.securities + f.retirement + f.residence + f.otherRealEstate + f.vehiclesPersonal + f.opcoInterest + f.propcoInterest; f.totalLiabilities = g.personalDebt; f.netWorth = f.totalAssets - f.totalLiabilities;
  f.liquidAssets = f.cash + f.securities; f.adjustedNetWorth = f.netWorth - f.opcoInterest - f.propcoInterest - f.vehiclesPersonal - r0(f.retirement * 0.4);
  f.contingent = r0(request.total); // each guarantees the whole request
}

// ---------- coverage ----------
const base = opco.fy2025; const existingTermService = base.cpltd + r0((base.termDebt) * 0.063);
const cov = { year: 'FY2025', ebitda: base.ebitda, taxes: base.taxes, distributions: base.distributions, historicalDebtService: opco.fy2024.cpltd + base.interest };
cov.cashBeforeDistributions = cov.ebitda - cov.taxes; cov.cashAfterDistributions = cov.cashBeforeDistributions - cov.distributions;
cov.historicalDscr = r2(cov.cashBeforeDistributions / cov.historicalDebtService); cov.historicalDscrAfterDist = r2(cov.cashAfterDistributions / cov.historicalDebtService);
cov.existingTermService = existingTermService; cov.proposedDebtService = existingTermService + request.equip.annual + request.line.annualInterest;
cov.proposedDscr = r2(cov.cashBeforeDistributions / cov.proposedDebtService); cov.proposedDscrAfterDist = r2(cov.cashAfterDistributions / cov.proposedDebtService);
cov.policyMinimum = 1.25; cov.maxDistributionsAtPolicy = r0(cov.cashBeforeDistributions - cov.proposedDebtService * 1.25);
cov.revenueDropToBreakeven = r4((cov.cashAfterDistributions - cov.proposedDebtService) / (base.revenue * (1 - 0.695 - 0.06)));
opco.coverage = cov;

const g = { year: 'FY2025 results with proposed debt' };
g.businessCashFlow = cov.cashBeforeDistributions; g.propertyNoi = propco.fy2025.noi; g.personalCashIncome = dana.cashIncome + luis.cashIncome; g.personalTaxes = dana.taxes + luis.taxes; g.livingExpenses = dana.living + luis.living;
g.cashAvailable = g.businessCashFlow + g.propertyNoi + g.personalCashIncome - g.personalTaxes - g.livingExpenses;
g.businessDebtService = cov.proposedDebtService; g.propertyDebtService = request.cre.annual; g.personalDebtService = dana.debtService + luis.debtService; g.totalDebtService = g.businessDebtService + g.propertyDebtService + g.personalDebtService;
g.dscr = r2(g.cashAvailable / g.totalDebtService); g.excess = g.cashAvailable - g.totalDebtService;
g.wrongDoubleCounted = g.cashAvailable + opco.fy2025.distributions + propco.fy2025.distributions; g.wrongDscr = r2(g.wrongDoubleCounted / g.totalDebtService);
g.stressedCashAvailable = g.cashAvailable - r0(base.ebitda * 0.2); g.stressedDscr = r2(g.stressedCashAvailable / g.totalDebtService);

// ---------- collateral ----------
const i26 = opco.ytd2026; const aging = { asOf: '9/30/2026', total: i26.ar }; aging.current = r0(i26.ar * 0.62); aging.d31 = r0(i26.ar * 0.24); aging.d61 = r0(i26.ar * 0.08); aging.d90 = i26.ar - aging.current - aging.d31 - aging.d61;
aging.contra = 20_000; aging.largestCustomerShare = 0.22; aging.concentrationOver = 0; aging.ineligible = aging.d90 + aging.contra; aging.eligible = aging.total - aging.ineligible;
const inv = { total: i26.inventory }; inv.rawMaterials = r0(inv.total * 0.55); inv.wip = r0(inv.total * 0.12); inv.finished = inv.total - inv.rawMaterials - inv.wip; inv.eligible = inv.rawMaterials + inv.finished;
const bb = { arRate: 0.8, invRate: 0.5, invCap: 300_000 }; bb.arAvailable = r0(aging.eligible * bb.arRate); bb.invAvailable = Math.min(r0(inv.eligible * bb.invRate), bb.invCap); bb.base = bb.arAvailable + bb.invAvailable;
bb.commitment = request.line.amount; bb.availability = Math.min(bb.base, bb.commitment); bb.outstanding = i26.line; bb.excess = bb.availability - bb.outstanding;
const collateral = { aging, inventory: inv, borrowingBase: bb,
  realEstate: { value: propco.property.appraised, advance: 0.75, lendable: r0(propco.property.appraised * 0.75), loan: request.cre.amount, ltv: uw.ltv, lien: 'First deed of trust and assignment of rents' },
  equipmentNew: { cost: equipCost, advance: 0.8, lendable: 480_000, loan: 480_000, lien: 'Purchase-money security interest, UCC-1' },
  equipmentExisting: { bookValue: opco.fy2025.netFixed, liquidationValue: 900_000, priorLiens: opco.ytd2026.termDebt, lien: 'Blanket UCC-1, behind existing equipment notes' } };

// ---------- sources and uses ----------
const uses = [{ label: 'Pay off the existing mortgage', v: propco.existing.balance }, { label: 'New roof and dock doors', v: 150_000 }, { label: 'Closing costs', v: 38_000 }, { label: 'New converting line', v: equipCost }, { label: 'Refinance the existing line of credit', v: i26.line }];
const totalUses = uses.reduce((a, u) => a + u.v, 0);
const sources = [{ label: 'Real estate loan', v: request.cre.amount }, { label: 'Equipment loan', v: request.equip.amount }, { label: 'Line of credit draw', v: i26.line }, { label: 'Borrower cash', v: totalUses - request.cre.amount - request.equip.amount - i26.line }];
const su = { uses, sources, total: totalUses, lineUnused: request.line.amount - i26.line };

const out = { meta: { note: 'A fictional borrower. Any likeness to a real company or person is a coincidence.', location: 'Central Valley, California', asOf: 'Request received November 2026' },
  opco, propco, owners: { dana, luis }, request, global: g, collateral, sourcesUses: su };
writeFileSync(join(root, 'content/case.json'), JSON.stringify(out, null, 1));

// a flat list of every token an author can use
const lines = ['# Case file tokens', '', 'Generated by tools/build-case.mjs. Use a token in lesson text as `{{path|format}}`, for example `{{opco.fy2025.revenue|usd}}`.', 'In calc blocks and figures, copy the plain number. Never type a case number from memory.', '', '| Token | Value |', '|---|---|'];
(function walk(o, path) { for (const [k, v] of Object.entries(o)) { const p = path ? `${path}.${k}` : k; if (v && typeof v === 'object' && !Array.isArray(v)) walk(v, p); else if (Array.isArray(v)) v.forEach((x, i) => (typeof x === 'object' ? walk(x, `${p}.${i}`) : lines.push(`| ${p}.${i} | ${x} |`))); else lines.push(`| ${p} | ${v} |`); } })(out, '');
writeFileSync(join(root, 'docs/CASE.md'), lines.join('\n') + '\n');
const f = (n) => n.toLocaleString('en-US');
for (const k of ['fy2023', 'fy2024', 'fy2025', 'ytd2026']) { const o = opco[k]; console.log(k, 'rev', f(o.revenue), 'NI', f(o.netIncome), 'EBITDA', f(o.ebitda), 'line', f(o.line), 'equity', f(o.equity), 'TA', f(o.totalAssets), 'CR', o.currentRatio, 'D/W', o.debtToWorth, 'D/EBITDA', o.debtToEbitda); }
console.log('UCA 2025 NCAO', f(opco.uca2025.netCashAfterOperations), 'surplus', f(opco.uca2025.financingSurplus), '| UCA 2024 NCAO', f(opco.uca2024.netCashAfterOperations));
console.log('DSCR hist', cov.historicalDscr, 'after dist', cov.historicalDscrAfterDist, '| proposed', cov.proposedDscr, 'after dist', cov.proposedDscrAfterDist, 'DS', f(cov.proposedDebtService));
console.log('Property uw NOI', f(uw.noi), 'DSCR', uw.dscr, 'stressed', uw.dscrStressed, 'DY', uw.debtYield, 'LTV', uw.ltv, 'max by LTV/DSCR/DY', f(uw.maxByLtv), f(uw.maxByDscr), f(uw.maxByDebtYield), 'balloon', f(request.cre.balloon));
console.log('Global avail', f(g.cashAvailable), 'DS', f(g.totalDebtService), 'DSCR', g.dscr, 'wrong', g.wrongDscr, 'stressed', g.stressedDscr);
console.log('BB base', f(bb.base), 'avail', f(bb.availability), 'out', f(bb.outstanding), 'excess', f(bb.excess), '| S&U total', f(su.total), 'borrower cash', f(sources[3].v));
console.log('Dana NW', f(dana.pfs.netWorth), 'adj', f(dana.pfs.adjustedNetWorth), 'liquid', f(dana.pfs.liquidAssets), 'netCash', f(dana.netCash), 'pDSCR', dana.personalDscr, '| Luis NW', f(luis.pfs.netWorth), 'adj', f(luis.pfs.adjustedNetWorth), 'netCash', f(luis.netCash), 'pDSCR', luis.personalDscr);
