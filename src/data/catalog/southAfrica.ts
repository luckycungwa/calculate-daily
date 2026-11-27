import { CalculatorMeta } from '../../types';

/**
 * South African money calculators.
 *
 * Every figure in this file is published by SARS or the Department of Employment
 * and Labour, and every figure carries the date it was checked:
 *
 * - Income tax: SARS "Rates of Tax for Individuals", tax year 2026/27
 *   (1 March 2026 - 28 February 2027), brackets lifted 3.4% in Budget 2026.
 *   Checked 2026-11-13 against the SARS tax tables page.
 * - UIF: Unemployment Insurance Act 63 of 2001. The R17 712 monthly earnings
 *   ceiling has applied since 1 June 2021 and is unchanged for 2026/27.
 *   Checked 2026-11-13 against the Department of Employment and Labour limits.
 * - Transfer duty: SARS "Transfer Duty" rate table, in force from 1 April 2026
 *   with no changes from the 1 April 2025 table. Checked 2026-11-14 against
 *   the SARS transfer duty rate table (page dated 25 February 2026).
 * - Electricity: Eskom "Tariffs and Charges Booklet 2026/2027", residential
 *   Homepower and Homelight tables, non-local authority charges effective
 *   1 April 2026 to 31 March 2027. Checked 2026-11-19 against the published
 *   booklet (pages 27-30) and cross-checked by recomputing every VAT-inclusive
 *   rate from the VAT-exclusive column at 15%.
 *
 * Nothing here is tax advice, and every page says so. The rates are inputs the
 * reader can override where a calculator needs them, so a future budget does
 * not silently produce a wrong number.
 */

/**
 * SARS 2026/27 income tax on a taxable-income expression, after rebates and
 * medical tax credits.
 *
 * `incomeExpr` is the taxable income already net of any retirement contribution.
 * `age` and `medical` are names of variables in the generated scope: pass them
 * where the page collects that input, and leave them undefined where it does
 * not, so the rebate or credit is not silently applied at a value the reader
 * never gave. Keeping this in one place means the cost-to-company page cannot
 * drift out of step with the PAYE page when the tables change in February.
 */
function payeOn(incomeExpr: string, opts: { age?: string; medical?: string } = {}): string {
  const rebate = opts.age
    ? `var rebate = 17820 + (${opts.age} >= 75 ? 9765 + 3249 : (${opts.age} >= 65 ? 9765 : 0));`
    : 'var rebate = 17820;';
  const credit = opts.medical
    ? `var credit = ${opts.medical} <= 0 ? 0
    : ${opts.medical} === 1 ? 376 * 12
    : ${opts.medical} === 2 ? 376 * 2 * 12
    : (376 * 2 + 254 * (${opts.medical} - 2)) * 12;`
    : 'var credit = 0;';
  return `(function(){
  var inc = ${incomeExpr};
  if (inc < 0) inc = 0;
  var t = inc <= 245100 ? inc * 0.18
    : inc <= 383100 ? 44118 + (inc - 245100) * 0.26
    : inc <= 530200 ? 79998 + (inc - 383100) * 0.31
    : inc <= 695800 ? 125599 + (inc - 530200) * 0.36
    : inc <= 887000 ? 185215 + (inc - 695800) * 0.39
    : inc <= 1878600 ? 259783 + (inc - 887000) * 0.41
    : 666339 + (inc - 1878600) * 0.45;
  ${rebate}
  ${credit}
  var out = t - rebate - credit;
  return out > 0 ? out : 0;
})()`;
}

/** Tax before rebates and medical credits, from the SARS 2026/27 table. */
const PAYE_TAX = payeOn('annualIncome - retirement', { age: 'age', medical: 'medicalMembers' });

/**
 * Eskom Homepower and Homelight, 2026/27, VAT inclusive, as published.
 *
 * Per tariff: e = energy (c/kWh), a = ancillary service (c/kWh),
 * nd = network demand (c/kWh), nc = network capacity (R/day),
 * s = service and administration (R/day), g = generation capacity (R/day).
 *
 * Homelight carries a single c/kWh charge and no fixed charge, which is why
 * its rows are zero apart from the energy rate.
 */
const ESKOM_RATES = `{1:{e:322.06,a:0.52,nd:32.98,nc:15.17,s:6.60,g:1.25},2:{e:322.06,a:0.52,nd:32.98,nc:33.86,s:6.60,g:2.22},3:{e:322.06,a:0.52,nd:32.98,nc:72.32,s:6.60,g:5.41},4:{e:322.06,a:0.52,nd:32.98,nc:10.44,s:6.60,g:0.82},5:{e:322.06,a:0.52,nd:32.98,nc:69.20,s:6.60,g:8.34},6:{e:270.30,a:0,nd:0,nc:0,s:0,g:0},7:{e:343.61,a:0,nd:0,nc:0,s:0,g:0}}`;

/** Total bill in rand, VAT included, for one billing period. */
const ESKOM_BILL = `(function(){
  var T = ${ESKOM_RATES};
  var t = T[Math.round(tariff)] || T[1];
  var k = kwh > 0 ? kwh : 0;
  var d = days > 0 ? days : 0;
  return k * (t.e + t.a + t.nd) / 100 + d * (t.nc + t.s + t.g);
})()`;

/**
 * Gross salary that fits inside a cost-to-company package.
 *
 * The contributions the employer pays are charged on the salary, and the salary
 * is the unknown, so the equation cannot be read off in one step: UIF is a
 * percentage until it hits the R17,712 ceiling and a flat amount above it, and
 * SDL is 1% of whatever the salary turns out to be. This iterates instead -
 * guess the salary, remove the contributions that guess implies, repeat on the
 * smaller figure. SDL is only 1% of the guess, so 40 passes is far past the
 * point where the answer is stable to the cent.
 *
 * `otherBenefits` is employer money inside the package that is not the
 * employee's taxable income, such as an employer retirement fund contribution.
 * It is subtracted before PAYE is worked out, which is why it is a separate
 * input rather than being folded into the package.
 */
const CTC_GROSS = `(function(){
  var sdlRate = sdlRegistered >= 1 ? 0.01 : 0;
  var other = otherBenefits > 0 ? otherBenefits : 0;
  var base = ctc - other;
  var g = base > 0 ? base : 0;
  for (var i = 0; i < 40; i++) {
    if (g < 0) g = 0;
    g = base - Math.min(g / 12, 17712) * 0.12 - g * sdlRate;
  }
  return g > 0 ? g : 0;
})()`;

/** 1% of monthly earnings, capped at the R17,712 ceiling - R177.12 a month. */
const CTC_UIF = `(Math.min(${CTC_GROSS} / 12, 17712) * 0.12)`;

const CTC_PAYE = payeOn(CTC_GROSS, { age: 'age', medical: 'medicalMembers' });

/**
 * Tax on a retirement fund lump sum, after the aggregate rule.
 *
 * SARS does not tax each lump sum as if it were the first. The charge is the
 * table applied to this lump sum plus every earlier one, less the table applied
 * to the earlier ones alone - so the earlier amounts consume the tax-free slice
 * and the lower bands before this one starts. `lumpType` 1 is a withdrawal
 * before retirement, 2 is a retirement or severance benefit; they use different
 * tables, which is why the bands are duplicated rather than parameterised.
 */
const LUMP_TAX = `(function(){
  var kind = Math.round(lumpType);
  var amt = amount > 0 ? amount : 0;
  var before = prior > 0 ? prior : 0;
  function band(total) {
    if (total <= 0) return 0;
    if (kind === 1) {
      if (total <= 27500) return 0;
      if (total <= 726000) return (total - 27500) * 0.18;
      if (total <= 1089000) return 125730 + (total - 726000) * 0.27;
      return 223740 + (total - 1089000) * 0.36;
    }
    if (total <= 550000) return 0;
    if (total <= 770000) return (total - 550000) * 0.18;
    if (total <= 1155000) return 39600 + (total - 770000) * 0.27;
    return 143550 + (total - 1155000) * 0.36;
  }
  var t = band(before + amt) - band(before);
  return t > 0 ? t : 0;
})()`;

export const SOUTH_AFRICA_CALCULATORS: CalculatorMeta[] = [
  {
    id: 'sa-paye',
    slug: 'south-africa-paye-calculator',
    name: 'South Africa PAYE Calculator',
    shortDesc: 'Work out your South African income tax, monthly PAYE, and take-home pay.',
    tagline: 'SARS tax year 2026/27.',
    category: 'finance',
    iconName: 'Landmark',
    badge: 'South Africa',
    featured: true,
    keywords: [
      'paye calculator',
      'south africa paye calculator',
      'paye calculator south africa',
      'income tax calculator',
      'monthly paye',
      'take home pay south africa',
      'paye calculator 2026',
    ],
    kind: 'config',
    config: {
      fields: [
        { id: 'annualIncome', label: 'Annual Gross Salary', type: 'number', defaultValue: 240000, min: 0, prefix: 'R' },
        { id: 'retirement', label: 'Retirement Fund Contribution (per year)', type: 'number', defaultValue: 0, min: 0, prefix: 'R' },
        { id: 'age', label: 'Your Age', type: 'number', defaultValue: 35, min: 18, max: 99 },
        { id: 'medicalMembers', label: 'People on Your Medical Aid (0 if none)', type: 'number', defaultValue: 0, min: 0, max: 10 },
      ],
      results: [
        { label: 'Annual Income Tax', formulaCode: PAYE_TAX, prefix: 'R', accent: true },
        {
          label: 'Monthly PAYE',
          formulaCode: `(function(){ return ${PAYE_TAX} / 12; })()`,
          prefix: 'R',
        },
        {
          label: 'Take-Home Pay (monthly)',
          formulaCode: `(function(){ var inc = annualIncome - retirement; if (inc < 0) inc = 0; return (inc - ${PAYE_TAX}) / 12; })()`,
          prefix: 'R',
        },
        {
          label: 'Effective Tax Rate',
          formulaCode: `(function(){ if (annualIncome <= 0) return 0; return (${PAYE_TAX} / annualIncome) * 100; })()`,
          suffix: '%',
        },
        {
          label: 'Taxable Income After Deductions',
          formulaCode: `(function(){ var inc = annualIncome - retirement; return inc > 0 ? inc : 0; })()`,
          prefix: 'R',
        },
      ],
      formulaDescription: 'Tax = bracket rate applied to each slice, then less rebates and medical tax credits',
      tips: [
        'The figures are for the 2026/27 tax year (1 March 2026 to 28 February 2027), the tables SARS published in Budget 2026.',
        'Enter your annual salary, not your monthly one. A monthly salary of R30,000 is R360,000 a year.',
        'Your employer deducts PAYE monthly, but SARS assesses the tax on the whole year.',
      ],
    },
    content: {
      intro:
        'The South Africa PAYE Calculator works out the income tax on your annual salary using the SARS tax tables for the 2026/27 tax year, then shows the monthly PAYE deduction and what actually lands in your bank account. It applies the progressive brackets, your age-based rebate, and the medical tax credits for the people on your scheme, so the number matches what your employer should deduct. It is an estimate of the statutory calculation, not tax advice and not a tax return.',
      howItWorks:
        'South Africa taxes income progressively: only the part of your taxable income that falls inside a bracket is taxed at that bracket\'s rate. The first R245,100 is taxed at 18%, the next slice at 26%, and so on up to 45% above R1,878,600. Your taxable income is your gross salary less your retirement fund contribution. From the tax in each band the calculator subtracts your rebate - R17,820 for everyone, plus R9,765 if you are 65 and R3,249 more if you are 75 - and then subtracts the medical tax credits of R376 a month for you and your first dependant and R254 a month for each additional dependant. What is left is your annual income tax, divided by twelve for the monthly PAYE.',
      example:
        'A R450,000 salary with no retirement contribution sits in the third bracket: R79,998 plus 31% of the R66,900 above R383,100 is R100,737 of tax. Less the R17,820 primary rebate leaves R82,917 for the year, which is R6,910 a month deducted and about R30,590 a month paid out. Someone on R30,000 a month pays R4,681 of PAYE a month and takes home R25,319.',
      tables: [
        {
          caption: 'Income tax and take-home pay at common South African salaries',
          columns: ['Annual salary', 'Income tax', 'Monthly PAYE', 'Monthly take-home'],
          rows: [
            ['R120,000', 'R3,780', 'R315', 'R9,685'],
            ['R180,000', 'R14,580', 'R1,215', 'R13,785'],
            ['R240,000', 'R25,380', 'R2,115', 'R17,885'],
            ['R300,000', 'R40,572', 'R3,381', 'R21,619'],
            ['R360,000', 'R56,172', 'R4,681', 'R25,319'],
            ['R420,000', 'R73,617', 'R6,135', 'R28,865'],
            ['R480,000', 'R92,217', 'R7,685', 'R32,315'],
            ['R600,000', 'R132,907', 'R11,076', 'R38,924'],
            ['R720,000', 'R176,833', 'R14,736', 'R45,264'],
            ['R900,000', 'R247,293', 'R20,608', 'R54,392'],
            ['R1,200,000', 'R370,293', 'R30,858', 'R69,142'],
            ['R1,800,000', 'R616,293', 'R51,358', 'R98,642'],
          ],
          note: 'Tax year 2026/27, taxpayer under 65, no retirement fund contribution and no medical scheme membership, so only the R17,820 primary rebate applies. Take-home is before the UIF deduction, which is a further 1% capped at R177.12 a month.',
        },
        {
          caption: 'Rebates and tax thresholds by age, 2026/27',
          columns: ['Age', 'Rebates applied', 'Total rebate', 'Tax-free threshold'],
          rows: [
            ['Under 65', 'Primary', 'R17,820', 'R99,000'],
            ['65 to 74', 'Primary + secondary', 'R27,585', 'R153,250'],
            ['75 and older', 'Primary + secondary + tertiary', 'R30,834', 'R171,300'],
          ],
          note: 'The threshold is the total rebate divided by the 18% rate in the first bracket (R17,820 / 0.18 = R99,000). SARS rates of tax for individuals, tax year 2026/27.',
        },
      ],
      formulas: [
        {
          label: 'Progressive brackets (2026/27)',
          expression: 'R1-R245,100: 18% | R245,101-R383,100: R44,118 + 26% | R383,101-R530,200: R79,998 + 31% | R530,201-R695,800: R125,599 + 36% | R695,801-R887,000: R185,215 + 39% | R887,001-R1,878,600: R259,783 + 41% | above: R666,339 + 45%',
          note: 'SARS rates of tax for individuals, tax year 2026/27.',
        },
        {
          label: 'Rebates and credits',
          expression: 'Rebate R17,820 | 65+ R9,765 | 75+ R3,249 | medical credit R376 a month for the first member and first dependant, R254 for each additional',
          note: 'Rebates reduce the tax; medical tax credits are claimed monthly and offset the annual tax.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Annual Income Tax',
          explanation: 'The tax on your whole year of income after rebates and medical tax credits.',
        },
        {
          resultLabel: 'Monthly PAYE',
          explanation: 'The annual tax divided by twelve, which is what your employer deducts each month.',
        },
        {
          resultLabel: 'Take-Home Pay (monthly)',
          explanation: 'Your monthly salary after PAYE, before any other deductions such as UIF.',
        },
        {
          resultLabel: 'Effective Tax Rate',
          explanation: 'Your tax as a percentage of gross salary. It is always lower than your top marginal rate.',
        },
        {
          resultLabel: 'Taxable Income After Deductions',
          explanation: 'Gross salary less the retirement fund contribution, which is the income SARS actually taxes.',
        },
      ],
      workflowLinks: [
        { slug: 'south-africa-uif-calculator', step: 'Add the UIF deduction to see your real take-home pay.' },
        { slug: 'take-home-pay-calculator', step: 'Compare the result with a general take-home pay model.' },
        { slug: 'income-tax-calculator', step: 'Check the same calculation with rates you type in yourself.' },
      ],
      faqs: [
        {
          q: 'What is the tax-free threshold in South Africa for 2026/27?',
          a: 'R99,000 a year if you are under 65, R153,250 if you are 65 to 74, and R171,300 if you are 75 or older. Below the threshold you pay no income tax on your salary.',
        },
        {
          q: 'How much PAYE do I pay on a R30,000 salary?',
          a: 'On R30,000 a month - R360,000 a year - the tax is about R56,172 for the year, which is R4,681 of PAYE a month, and you take home about R25,319.',
        },
        {
          q: 'How are the medical tax credits applied?',
          a: 'R376 a month for the main member and the first dependant, and R254 a month for each additional dependant. The calculator credits the full year back against your tax, so a family of two gets R9,024 off.',
        },
        {
          q: 'Does my retirement fund contribution reduce my PAYE?',
          a: 'Yes, the contribution is deducted before tax is applied, so it lowers the taxable income and therefore the tax. Enter your annual contribution above.',
        },
        {
          q: 'Why does my payslip differ from this estimate?',
          a: 'Most often because of the medical aid credits your employer applies, a tax year that has rolled over, or deductions this calculator does not model, such as a union levy or an allowance. Check the numbers on your payslip and report a discrepancy.',
        },
        {
          q: 'Do I need to pay tax if I earn less than the threshold?',
          a: 'Not on your salary. You may still need to file if you have other income or if SARS asks you to, and you should file if you overpaid tax during the year.',
        },
      ],
      sources: [
        {
          label: 'SARS - Rates of Tax for Individuals',
          expression: 'Income tax brackets, rebates and thresholds, tax year 2026/27',
          note: 'The tax tables SARS publishes for each tax year. The rates above were checked against this page on 13 November 2026 and are unchanged for 2026/27.',
        },
        {
          label: 'SARS - Medical Tax Credit Rates',
          expression: 'Monthly credits per dependant',
          note: 'The credit amounts deducted against income tax for the members of a medical scheme.',
        },
      ],
      related: ['south-africa-uif-calculator', 'take-home-pay-calculator', 'income-tax-calculator', 'south-africa-cost-to-company-calculator', 'south-africa-retirement-lump-sum-tax-calculator', 'south-africa-fuel-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.95,
      updatedAt: '2026-11-21',
      title: 'South Africa PAYE Calculator - 2026/27 Tax Tables',
      description:
        'Calculate South African PAYE for the 2026/27 tax year: income tax, monthly deduction, and take-home pay, using the SARS brackets, rebates and medical credits.',
    },
  },
  {
    id: 'sa-uif',
    slug: 'south-africa-uif-calculator',
    name: 'South Africa UIF Calculator',
    shortDesc: 'Work out your UIF contribution and your estimated unemployment benefit.',
    tagline: 'Contributions in, benefits out.',
    category: 'finance',
    iconName: 'Shield',
    badge: 'South Africa',
    keywords: [
      'uif calculator',
      'south africa uif calculator',
      'uif contribution',
      'uif benefit',
      'uif payout',
      'unemployment insurance fund calculator',
      'uif deductions',
    ],
    kind: 'config',
    config: {
      fields: [
        { id: 'monthlySalary', label: 'Monthly Remuneration', type: 'number', defaultValue: 20000, min: 0, prefix: 'R' },
        { id: 'years', label: 'Years of Service', type: 'number', defaultValue: 3, min: 0, max: 40 },
      ],
      results: [
        {
          label: 'Your Monthly UIF Deduction',
          formulaCode: `(function(){ var base = monthlySalary > 17712 ? 17712 : monthlySalary; return base * 0.01; })()`,
          prefix: 'R',
          accent: true,
        },
        {
          label: 'Employer Contribution',
          formulaCode: `(function(){ var base = monthlySalary > 17712 ? 17712 : monthlySalary; return base * 0.01; })()`,
          prefix: 'R',
        },
        {
          label: 'Income Replacement Rate',
          formulaCode: `(function(){ var base = monthlySalary > 17712 ? 17712 : monthlySalary; var y1 = base * 12 / 365; return 29.2 + 7173.92 / (232.92 + y1); })()`,
          suffix: '%',
        },
        {
          label: 'Estimated Daily Benefit',
          formulaCode: `(function(){ var base = monthlySalary > 17712 ? 17712 : monthlySalary; var y1 = base * 12 / 365; return y1 * (29.2 + 7173.92 / (232.92 + y1)) / 100; })()`,
          prefix: 'R',
        },
        {
          label: 'Estimated Monthly Benefit',
          formulaCode: `(function(){ var base = monthlySalary > 17712 ? 17712 : monthlySalary; var y1 = base * 12 / 365; return y1 * (29.2 + 7173.92 / (232.92 + y1)) / 100 * (365 / 12); })()`,
          prefix: 'R',
        },
        {
          label: 'Credit Days Built',
          formulaCode: `(function(){ var d = Math.floor(years * 365 / 4); return d > 365 ? 365 : d; })()`,
        },
      ],
      formulaDescription: 'IRR = 29.2 + 7,173.92 / (232.92 + Y1), with Y1 = capped monthly earnings x 12 / 365',
      tips: [
        'Contributions stop at the R17,712 monthly earnings ceiling: the maximum deduction is R177.12 a month, even on a much higher salary.',
        'Your employer adds the same 1% on top, so the fund receives 2% of your pay up to the ceiling.',
        'The payout estimate assumes you keep reporting to the fund every month while unemployed.',
      ],
    },
    content: {
      intro:
        'The South Africa UIF Calculator works out two things: what you and your employer each contribute to the Unemployment Insurance Fund every month, and what the fund would pay you if you lost your job. Contributions are 1% each of your monthly remuneration, capped at R17,712, and the benefit uses the statutory Income Replacement Rate, which pays lower earners a higher proportion of their income. It is an estimate of the statutory formula, not a claim assessment.',
      howItWorks:
        'Contributions are simple: 1% of your monthly remuneration from you and 1% from your employer, both calculated on no more than R17,712 a month, so the maximum deduction is R177.12 per side. The benefit is the harder part. The fund works out your daily income as your average monthly earnings over the last six months, capped at R17,712, multiplied by 12 and divided by 365. It then applies the Income Replacement Rate: 29.2 plus 7,173.92 divided by (232.92 plus that daily income). At the ceiling the rate is 38%; on a R10,000 salary it is about 42%. Your daily benefit is that daily income multiplied by the rate. Credit days decide how long it runs: one credit day for every four days worked, capped at 365, with the first 238 days paid at the full rate and any beyond that at 20% of your daily income.',
      example:
        'Someone earning R25,000 a month with three years of service is above the ceiling, so their daily income is R582.31 and the replacement rate is 38%, giving about R221.28 a day. Three years of service builds roughly 273 credit days, so the first 238 days pay about R52,665 and the remaining 35 days at 20% add roughly R4,076 - about R56,740 over nine months.',
      tables: [
        {
          caption: 'UIF contributions and estimated benefit at common salaries',
          columns: [
            'Monthly salary',
            'Your 1%',
            'Employer 1%',
            'Total to fund',
            'Replacement rate',
            'Daily benefit',
            'Monthly benefit',
          ],
          rows: [
            ['R5,000', 'R50.00', 'R50.00', 'R100.00', '47.3%', 'R77.68', 'R2,362.83'],
            ['R8,000', 'R80.00', 'R80.00', 'R160.00', '43.7%', 'R114.85', 'R3,493.24'],
            ['R10,000', 'R100.00', 'R100.00', 'R200.00', '42.0%', 'R137.99', 'R4,197.21'],
            ['R15,000', 'R150.00', 'R150.00', 'R300.00', '39.1%', 'R192.73', 'R5,862.07'],
            ['R20,000', 'R177.12', 'R177.12', 'R354.24', '38.0%', 'R221.28', 'R6,730.53'],
            ['R30,000', 'R177.12', 'R177.12', 'R354.24', '38.0%', 'R221.28', 'R6,730.53'],
            ['R40,000', 'R177.12', 'R177.12', 'R354.24', '38.0%', 'R221.28', 'R6,730.53'],
          ],
          note: 'Everything above the R17,712 ceiling is ignored, which is why R20,000, R30,000 and R40,000 produce the same contribution and the same benefit. The replacement rate is higher for lower earners because the statutory formula protects them: it runs from about 47% on R5,000 a month down to 38% at the ceiling.',
        },
      ],
      formulas: [
        {
          label: 'Contribution',
          expression: 'UIF = 1% x min(monthly remuneration, R17,712), per employee and per employer',
          note: 'The earnings ceiling has applied since 1 June 2021 and is unchanged for 2026/27.',
        },
        {
          label: 'Income Replacement Rate',
          expression: 'IRR = 29.2 + 7,173.92 / (232.92 + Y1), Y1 = capped earnings x 12 / 365',
          note: 'The rate runs from about 47% on a R5,000 salary down to 38% at the ceiling.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Your Monthly UIF Deduction',
          explanation: 'The 1% taken from your pay each month, capped at R177.12.',
        },
        {
          resultLabel: 'Employer Contribution',
          explanation: 'The matching 1% your employer adds on top of your salary.',
        },
        {
          resultLabel: 'Income Replacement Rate',
          explanation: 'The percentage of your daily income the fund replaces. It is higher for lower earners.',
        },
        {
          resultLabel: 'Estimated Daily Benefit',
          explanation: 'What the fund pays for each day you are unemployed.',
        },
        {
          resultLabel: 'Estimated Monthly Benefit',
          explanation: 'The daily benefit expressed as a monthly amount.',
        },
        {
          resultLabel: 'Credit Days Built',
          explanation: 'How many benefit days your service has bought you, one for every four days worked.',
        },
      ],
      workflowLinks: [
        { slug: 'south-africa-paye-calculator', step: 'Combine PAYE and UIF for your real take-home pay.' },
        { slug: 'emergency-fund-calculator', step: 'Size the savings that cover the gap before UIF pays.' },
        { slug: 'take-home-pay-calculator', step: 'Compare with a general take-home pay model.' },
      ],
      faqs: [
        {
          q: 'How much UIF do I pay per month?',
          a: '1% of your monthly remuneration, capped at R17,712, so the maximum is R177.12 a month from you and R177.12 from your employer, R354.24 in total.',
        },
        {
          q: 'What is the maximum UIF benefit?',
          a: 'At the R17,712 earnings ceiling the daily benefit is about R221.28, which is roughly R6,731 a month. You receive it for as many credit days as you have built, up to 365.',
        },
        {
          q: 'How many credit days do I need?',
          a: 'You earn one credit day for every four days you work and contribute. One year of service is about 91 credit days, two years about 182, and four years reaches the 365-day maximum.',
        },
        {
          q: 'Does UIF cover maternity leave?',
          a: 'Yes, a contributing employee on maternity leave can claim up to 121 days, paid at 66% of income capped at R17,712 a month. Illness and parental leave also qualify, each paid at 66%.',
        },
        {
          q: 'Can I claim UIF if I resigned?',
          a: 'Generally not for unemployment benefits. The exception is constructive dismissal, where the employer made the working conditions intolerable and you had no realistic choice but to resign.',
        },
        {
          q: 'Is a UIF benefit taxed?',
          a: 'No. UIF benefits are exempt from income tax.',
        },
      ],
      sources: [
        {
          label: 'Department of Employment and Labour - Unemployment Insurance Fund',
          expression: 'Unemployment Insurance Act 63 of 2001, contribution and benefit rules',
          note: 'The fund is administered by the Department of Employment and Labour; the R17,712 earnings ceiling and the Income Replacement Rate come from the Act and the published limits, checked on 13 November 2026.',
        },
      ],
      related: ['south-africa-paye-calculator', 'emergency-fund-calculator', 'take-home-pay-calculator', 'south-africa-fuel-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.9,
      updatedAt: '2026-11-21',
      title: 'South Africa UIF Calculator - Contribution Rates',
      description:
        'Calculate your South African UIF contribution at 1% capped at R17,712, and estimate your unemployment benefit using the statutory Income Replacement Rate.',
    },
  },
  {
    id: 'sa-transfer-duty',
    slug: 'south-africa-transfer-duty-calculator',
    name: 'South Africa Transfer Duty Calculator',
    shortDesc: 'Work out the transfer duty you pay when you buy property in South Africa.',
    tagline: 'The SARS table, applied to your price.',
    category: 'finance',
    iconName: 'Home',
    badge: 'South Africa',
    keywords: [
      'transfer duty calculator',
      'south africa transfer duty',
      'transfer costs calculator',
      'property transfer duty',
      'sars transfer duty',
      'bond transfer cost',
    ],
    kind: 'config',
    config: {
      fields: [
        { id: 'value', label: 'Property Purchase Price', type: 'number', defaultValue: 1500000, min: 0, prefix: 'R' },
      ],
      results: [
        {
          label: 'Transfer Duty',
          formulaCode: `(function(){ var v = value;
            if (v <= 1210000) return 0;
            if (v <= 1663800) return (v - 1210000) * 0.03;
            if (v <= 2329300) return 13614 + (v - 1663800) * 0.06;
            if (v <= 2994800) return 53544 + (v - 2329300) * 0.08;
            if (v <= 13310000) return 106784 + (v - 2994800) * 0.11;
            return 1241456 + (v - 13310000) * 0.13; })()`,
          prefix: 'R',
          accent: true,
        },
        {
          label: 'Duty as a Percentage of the Price',
          formulaCode: `(function(){ var v = value;
            var d = v <= 1210000 ? 0
              : v <= 1663800 ? (v - 1210000) * 0.03
              : v <= 2329300 ? 13614 + (v - 1663800) * 0.06
              : v <= 2994800 ? 53544 + (v - 2329300) * 0.08
              : v <= 13310000 ? 106784 + (v - 2994800) * 0.11
              : 1241456 + (v - 13310000) * 0.13;
            return v > 0 ? (d / v) * 100 : 0; })()`,
          suffix: '%',
        },
      ],
      formulaDescription: 'Transfer duty = the fixed amount for your band, plus the band rate on the amount above the band',
      tips: [
        'Properties bought for R1,210,000 or less carry no transfer duty at all.',
        'Transfer duty is payable by the buyer, and it is usually paid by the conveyancer from your deposit.',
        'If the seller is a VAT vendor and VAT applies to the sale, the duty is calculated differently and your conveyancer will confirm which figures apply.',
      ],
    },
    content: {
      intro:
        'The South Africa Transfer Duty Calculator applies the SARS transfer duty rate table to the purchase price of a property, so you know the amount the conveyancer will ask for before you sign an offer. The table in force from 1 April 2026 is unchanged from the 1 April 2025 table. It covers the duty itself; rates, the transfer duty on a purchase, and how the bands work.',
      howItWorks:
        'Transfer duty is a tax on acquiring property in South Africa, and the buyer pays it. The SARS table works in bands: the first R1,210,000 of the price carries no duty at all, the portion from R1,210,001 to R1,663,800 is taxed at 3%, the next band at 6% with a fixed amount of R13,614 added, then 8%, then 11%, and above R13,310,000 a 13% rate with R1,241,456 added. Because each band only taxes the part of the price inside it, the effective rate on the whole price is always lower than the top band\'s rate.',
      example:
        'A property bought for R1,500,000: the first R1,210,000 is duty-free and the remaining R290,000 is taxed at 3%, so the transfer duty is R8,700. A R2,000,000 purchase falls in the second band: R13,614 plus 6% of the R336,200 above R1,663,800 is R33,786.',
      tables: [
        {
          caption: 'SARS transfer duty bands in force from 1 April 2026',
          columns: ['Value of the property', 'Duty on this band'],
          rows: [
            ['R1 - R1,210,000', '0%'],
            ['R1,210,001 - R1,663,800', '3% of the value above R1,210,000'],
            ['R1,663,801 - R2,329,300', 'R13,614 + 6% of the value above R1,663,800'],
            ['R2,329,301 - R2,994,800', 'R53,544 + 8% of the value above R2,329,300'],
            ['R2,994,801 - R13,310,000', 'R106,784 + 11% of the value above R2,994,800'],
            ['R13,310,001 and above', 'R1,241,456 + 13% of the value above R13,310,000'],
          ],
          note: 'SARS transfer duty table, effective 1 April 2026 with no changes from the 1 April 2025 table. Each band taxes only the part of the price inside it, which is why the effective rate on the full price is always below the top rate you reach.',
        },
        {
          caption: 'Transfer duty at common purchase prices',
          columns: ['Purchase price', 'Transfer duty', 'Effective rate'],
          rows: [
            ['R950,000', 'R0', '0.00%'],
            ['R1,210,000', 'R0', '0.00%'],
            ['R1,500,000', 'R8,700', '0.58%'],
            ['R2,000,000', 'R33,786', '1.69%'],
            ['R2,500,000', 'R67,200', '2.69%'],
            ['R3,000,000', 'R107,356', '3.58%'],
            ['R4,000,000', 'R217,356', '5.43%'],
            ['R6,000,000', 'R437,356', '7.29%'],
          ],
          note: 'Duty only. Registration, conveyancing fees and the bond costs are separate, and those are set by the conveyancer rather than by SARS.',
        },
      ],
      formulas: [
        {
          label: 'SARS transfer duty table (from 1 April 2026)',
          expression: 'R1-R1,210,000: 0% | R1,210,001-R1,663,800: 3% above R1,210,000 | R1,663,801-R2,329,300: R13,614 + 6% | R2,329,301-R2,994,800: R53,544 + 8% | R2,994,801-R13,310,000: R106,784 + 11% | above R13,310,000: R1,241,456 + 13%',
          note: 'SARS transfer duty rates, in force from 1 April 2026 with no changes from the previous table.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Transfer Duty',
          explanation: 'The duty payable on the purchase price, using the SARS band table.',
        },
        {
          resultLabel: 'Duty as a Percentage of the Price',
          explanation: 'The effective rate on the whole price, which is lower than the top band rate because each band is taxed in slices.',
        },
      ],
      workflowLinks: [
        { slug: 'property-tax-calculator', step: 'Add the annual rates you will pay on the property.' },
        { slug: 'mortgage-calculator', step: 'Work out the monthly instalment on the bond.' },
        { slug: 'home-equity-calculator', step: 'See what the deposit and costs leave you with in equity.' },
      ],
      faqs: [
        {
          q: 'Do I pay transfer duty on a house under R1,210,000?',
          a: 'No. There is no transfer duty on the first R1,210,000 of the purchase price, so a property bought for R1,210,000 or less carries no duty at all.',
        },
        {
          q: 'Who pays transfer duty?',
          a: 'The buyer. It is normally paid by the conveyancer out of your deposit money, which is why it comes as an extra cost at signature.',
        },
        {
          q: 'Is transfer duty VAT?',
          a: 'No, it is a separate tax. When VAT applies to the sale - usually where the seller is a VAT vendor - the duty is calculated on the VAT-inclusive amount, and the conveyancer confirms the figures.',
        },
        {
          q: 'When must transfer duty be paid?',
          a: 'It is payable within six months of the date of acquisition. Conveyancers usually collect and pay it at registration so the seller can be paid on the same day.',
        },
        {
          q: 'Do the transfer costs change every year?',
          a: 'The bands are set by SARS each financial year. The table in force from 1 April 2026 is unchanged from the previous year, and this calculator carries the date it was checked.',
        },
      ],
      sources: [
        {
          label: 'SARS - Transfer Duty rate table',
          expression: 'Value of the property and the rate for each band',
          note: 'The official SARS transfer duty table, in force from 1 April 2026 with no changes from the 1 April 2025 table. Checked on 14 November 2026 against the SARS rate page, dated 25 February 2026.',
        },
      ],
      related: ['property-tax-calculator', 'mortgage-calculator', 'home-equity-calculator', 'south-africa-fuel-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.9,
      updatedAt: '2026-11-21',
      title: 'South Africa Transfer Duty Calculator - SARS Rates',
      description:
        'Calculate the SARS transfer duty on a South African property purchase using the rate table in force from 1 April 2026, including the zero-duty threshold.',
    },
  },
  {
    id: 'sa-electricity-tariff',
    slug: 'eskom-tariff-calculator',
    name: 'Eskom Tariff Calculator',
    shortDesc: 'Work out a monthly Eskom bill on the 2026/27 Homepower and Homelight tariffs.',
    tagline: 'Energy, network and fixed charges, added up.',
    category: 'finance',
    iconName: 'Zap',
    badge: 'South Africa',
    keywords: [
      'eskom tariff calculator',
      'eskom homepower calculator',
      'eskom electricity bill calculator',
      'electricity cost south africa',
      'eskom rates 2026/27',
      'homelight tariff',
      'eskom price per kwh',
      'south africa electricity bill',
    ],
    kind: 'config',
    config: {
      fields: [
        {
          id: 'tariff',
          label: 'Eskom Tariff',
          type: 'select',
          defaultValue: 1,
          options: [
            { label: 'Homepower 1 - dual-phase 80 A / three-phase 40 A', value: 1 },
            { label: 'Homepower 2 - dual-phase 150 A / three-phase 80 A', value: 2 },
            { label: 'Homepower 3 - dual-phase 225 A / three-phase 150 A', value: 3 },
            { label: 'Homepower 4 - single-phase 80 A', value: 4 },
            { label: 'Homepower Bulk - sectional title bulk supply', value: 5 },
            { label: 'Homelight 20A - 20 A supply', value: 6 },
            { label: 'Homelight 60A - 60 A / 80 A supply', value: 7 },
          ],
        },
        { id: 'kwh', label: 'Monthly Consumption', type: 'number', defaultValue: 800, min: 0, unit: 'kWh' },
        { id: 'days', label: 'Days in Billing Period', type: 'number', defaultValue: 30, min: 1, max: 31, unit: 'days' },
      ],
      results: [
        { label: 'Estimated Monthly Bill', formulaCode: ESKOM_BILL, prefix: 'R', accent: true },
        {
          label: 'Per-kWh Charges (Energy, Network Demand, Ancillary)',
          formulaCode: `(function(){
            var T = ${ESKOM_RATES};
            var t = T[Math.round(tariff)] || T[1];
            return (kwh > 0 ? kwh : 0) * (t.e + t.a + t.nd) / 100;
          })()`,
          prefix: 'R',
        },
        {
          label: 'Fixed Daily Charges',
          formulaCode: `(function(){
            var T = ${ESKOM_RATES};
            var t = T[Math.round(tariff)] || T[1];
            return (days > 0 ? days : 0) * (t.nc + t.s + t.g);
          })()`,
          prefix: 'R',
        },
        {
          label: 'VAT Included (15%)',
          formulaCode: `(function(){ return ${ESKOM_BILL} * 15 / 115; })()`,
          prefix: 'R',
        },
        {
          label: 'Effective Cost per kWh',
          formulaCode: `(function(){
            if (!(kwh > 0)) return 0;
            return ${ESKOM_BILL} / kwh * 100;
          })()`,
          suffix: 'c',
        },
        {
          label: 'Cost per Day',
          formulaCode: `(function(){
            if (!(days > 0)) return 0;
            return ${ESKOM_BILL} / days;
          })()`,
          prefix: 'R',
        },
      ],
      formulaDescription:
        'Bill = kWh x (energy + ancillary + network demand) / 100 + days x (network capacity + service and administration + generation capacity)',
      tips: [
        'Every rate in the table is the VAT-inclusive column of the 2026/27 booklet, so the total at the top is what you actually pay.',
        'The tariff follows the size of your supply (its NMD), not your preference. If you are not sure which Homepower you are on, check your bill or the breaker rating on your meter box.',
        'Low consumption makes the fixed daily charges dominate: on Homepower 1 they are R23.02 a day, which is R690.60 in a 30-day month before a single kilowatt-hour is used.',
        'These are Eskom-supplied (non-local authority) tariffs. If you buy from a municipality such as Johannesburg, Cape Town or eThekwini, the municipality sets its own tariff and this calculator does not apply.',
      ],
    },
    content: {
      intro:
        'The Eskom Tariff Calculator applies Eskom\'s published 2026/27 Homepower and Homelight rates to a month of consumption and shows the whole bill, not just the headline energy rate. Enter your tariff, your kilowatt-hours and the days in the billing period, and it splits the total into the charges that move with your consumption - energy, network demand and ancillary services - and the charges you pay whether you use electricity or not: network capacity, service and administration, and generation capacity. It then shows the VAT already embedded in those rates and what a kilowatt-hour actually costs you across the whole bill. The rates are the non-local authority charges in force from 1 April 2026 to 31 March 2027, taken from the Eskom Tariffs and Charges Booklet 2026/2027 and checked on 19 November 2026.',
      howItWorks:
        'Homepower is not a single price per unit. It is six charges, and only three of them follow your meter. The per-kWh half is the energy charge of 322.06 c/kWh plus a network demand charge of 32.98 c/kWh and an ancillary service charge of 0.52 c/kWh, which together come to 355.56 c/kWh including VAT on every Homepower tariff. The per-day half depends on the size of your supply: network capacity of R15.17 a day on Homepower 1 rising to R72.32 on Homepower 3, a service and administration charge of R6.60 a day, and a generation capacity charge of R1.25 to R8.34 a day. Those three are payable for every day of the billing period whether the house uses anything or not. Homelight works the other way: one charge per kilowatt-hour and no fixed charge at all, which is why its rate is set lower than the Homepower rate plus its fixed charges. The 2026/27 booklet also restructured the service and administration charge, lifting the fixed portion from 33.3% to 66.6% and recovering the remaining 33.4% through the energy charge, as part of an average 8.76% increase. The practical consequence is that a small bill now carries a much larger share of fixed cost, so the effective rate per kilowatt-hour is highest for the households that use the least.',
      example:
        'A Homepower 1 household using 800 kWh over 30 days pays 800 x 355.56 c = R2,844.48 for the metered charges, plus 30 x R23.02 = R690.60 of daily charges, giving a bill of R3,535.08 including VAT. Of that, R461.10 is VAT. The effective cost is R3,535.08 / 800 = R4.42 per kWh - well above the 355.56 c/kWh energy component, because the fixed charges are spread across only 800 units. The same 800 kWh on Homelight 60A is 800 x 343.61 c = R2,748.88 outright: a lower rate and no daily charge, but the supply is limited to 60 A, or 80 A on a smart or post-paid meter, and about 13,200 W of appliances running at once.',
      tables: [
        {
          caption: 'Eskom residential tariffs, 2026/27, at 800 kWh over 30 days',
          columns: ['Tariff', 'Per-kWh charges', 'Fixed charge a day', 'Monthly bill', 'Real cost per kWh'],
          rows: [
            ['Homepower 1', '355.56 c', 'R23.02', 'R3,535.08', '441.9 c'],
            ['Homepower 2', '355.56 c', 'R42.68', 'R4,124.88', '515.6 c'],
            ['Homepower 3', '355.56 c', 'R84.33', 'R5,374.38', '671.8 c'],
            ['Homepower 4', '355.56 c', 'R17.86', 'R3,380.28', '422.5 c'],
            ['Homepower Bulk', '355.56 c', 'R84.14', 'R5,368.68', '671.1 c'],
            ['Homelight 20A', '270.30 c', 'R0.00', 'R2,162.40', '270.3 c'],
            ['Homelight 60A', '343.61 c', 'R0.00', 'R2,748.88', '343.6 c'],
          ],
          note: 'All figures VAT inclusive, non-local authority charges effective 1 April 2026 to 31 March 2027. The real cost per kWh rises as fixed charges are spread over fewer units, which is why the same 800 kWh costs R3,380 on Homepower 4 and R5,374 on Homepower 3.',
        },
        {
          caption: 'Eskom Homepower charges in detail, 2026/27',
          columns: ['Tariff', 'Energy c/kWh', 'Network demand c/kWh', 'Ancillary c/kWh', 'Network capacity R/day'],
          rows: [
            ['Homepower 1', '322.06', '32.98', '0.52', 'R15.17'],
            ['Homepower 2', '322.06', '32.98', '0.52', 'R33.86'],
            ['Homepower 3', '322.06', '32.98', '0.52', 'R72.32'],
            ['Homepower 4', '322.06', '32.98', '0.52', 'R10.44'],
            ['Homepower Bulk', '322.06', '32.98', '0.52', 'R69.20'],
          ],
          note: 'Service and administration is R6.60 a day and generation capacity runs from R0.82 to R8.34 a day across these tariffs; both are added on top of the network capacity shown. The three per-kWh charges are identical on every Homepower tariff, so the supply size is the only thing that changes your bill.',
        },
      ],
      formulas: [
        {
          label: 'Homepower Standard, 2026/27 (VAT inclusive, from 1 April 2026)',
          expression:
            'Homepower 1: energy 322.06 c/kWh, ancillary 0.52 c/kWh, network demand 32.98 c/kWh, network capacity R15.17/day, service R6.60/day, generation capacity R1.25/day | Homepower 2: same per-kWh charges, network capacity R33.86/day, generation capacity R2.22/day | Homepower 3: network capacity R72.32/day, generation capacity R5.41/day | Homepower 4: network capacity R10.44/day, generation capacity R0.82/day | Homepower Bulk: network capacity R69.20/day, generation capacity R8.34/day',
          note: 'Eskom Tariffs and Charges Booklet 2026/2027, non-local authority residential charges. Every VAT-inclusive figure is the published VAT-exclusive figure plus 15%.',
        },
        {
          label: 'Homelight, 2026/27 (VAT inclusive)',
          expression: 'Homelight 20A: 270.30 c/kWh | Homelight 60A: 343.61 c/kWh. No fixed charges.',
          note: 'A single energy charge, which is why the rate is lower than Homepower even though nothing is recovered through a daily charge.',
        },
        {
          label: 'The bill',
          expression:
            'Total = kWh x (energy + network demand + ancillary) / 100 + days x (network capacity + service + generation capacity)',
          note: 'VAT is already inside every rate, so no further addition is made.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Estimated Monthly Bill',
          explanation: 'The whole bill for the period, VAT included: metered charges plus every fixed daily charge.',
        },
        {
          resultLabel: 'Per-kWh Charges (Energy, Network Demand, Ancillary)',
          explanation: 'The part of the bill that moves with consumption. It is 355.56 c/kWh on every Homepower tariff.',
        },
        {
          resultLabel: 'Fixed Daily Charges',
          explanation: 'Network capacity, service and administration, and generation capacity, multiplied by the days in the period. Payable whether or not you use electricity.',
        },
        {
          resultLabel: 'VAT Included (15%)',
          explanation: 'The tax already inside the total, calculated as 15/115 of the bill. It is shown for transparency, not added on top.',
        },
        {
          resultLabel: 'Effective Cost per kWh',
          explanation: 'The bill divided by the kilowatt-hours used. It is always higher than the energy charge on Homepower, and equal to it on Homelight.',
        },
        {
          resultLabel: 'Cost per Day',
          explanation: 'The bill spread across the billing period, which is the number to compare against a prepaid top-up.',
        },
      ],
      workflowLinks: [
        { slug: 'electricity-cost-calculator', step: 'Price the same consumption with a rate you type in yourself.' },
        { slug: 'solar-panel-calculator', step: 'See what a PV system would offset at this tariff.' },
        { slug: 'budget-calculator', step: 'Put the monthly bill into a household budget.' },
      ],
      faqs: [
        {
          q: 'How much does Eskom charge per kWh in 2026/27?',
          a: 'On Homepower the three per-kWh charges add up to 355.56 c/kWh including VAT: 322.06 c/kWh of energy, 32.98 c/kWh of network demand and 0.52 c/kWh of ancillary services. Homelight is a single charge of 270.30 c/kWh on a 20 A supply and 343.61 c/kWh on 60 A. Homepower also carries fixed daily charges of between R17.86 and R84.33 a day depending on the supply size.',
        },
        {
          q: 'Why is my cost per kWh higher than the energy charge?',
          a: 'Because Homepower bills three fixed charges every day regardless of consumption: network capacity, service and administration, and generation capacity. On Homepower 1 that is R23.02 a day, or R690.60 in a 30-day month. At 800 kWh those fixed charges add 86 c/kWh to the 355.56 c/kWh energy component, which is how a bill reaches R4.42 per kWh.',
        },
        {
          q: 'Is Homepower cheaper than Homelight?',
          a: 'Not on the 2026/27 tables. Homelight 60A is 343.61 c/kWh with no fixed charge, while Homepower costs 355.56 c/kWh plus R17.86 to R84.33 a day. Homepower exists to supply a larger connection - up to 100 kVA on three phases - and which one applies is decided by the size of your supply, not by choosing it here.',
        },
        {
          q: 'Does this calculator apply if I buy electricity from my municipality?',
          a: 'No. These are Eskom non-local authority tariffs for customers Eskom supplies directly. Johannesburg, Cape Town, eThekwini, Tshwane and the other metros set their own residential tariffs, which are usually higher per kWh and structured differently. Check the municipality\'s published tariff schedule instead.',
        },
        {
          q: 'Do prepaid customers pay the same?',
          a: 'Yes, in total. On a prepaid Homepower supply Eskom combines the energy, ancillary and network demand charges into one c/kWh rate on the vending system, and the network capacity, generation capacity and service charges into one rand-per-day charge. The arithmetic is the same; only the way it is presented on the meter changes.',
        },
        {
          q: 'Is VAT included in these rates?',
          a: 'Yes. Every rate used here is the VAT-inclusive column of the Eskom booklet, at the standard 15%. The bill at the top is what you pay, and the VAT line shows how much of it is tax rather than adding anything on top.',
        },
      ],
      sources: [
        {
          label: 'Eskom - Tariffs and Charges Booklet 2026/2027',
          expression: 'Residential Homepower, Homepower Bulk and Homelight tables, non-local authority charges',
          note: 'The published booklet, charges effective 1 April 2026 to 31 March 2027 for non-local authorities. Checked on 19 November 2026 against pages 27 to 30; every VAT-inclusive rate was recomputed from the VAT-exclusive column at 15% before it was entered here.',
        },
      ],
      related: ['electricity-cost-calculator', 'solar-panel-calculator', 'budget-calculator', 'south-africa-paye-calculator'],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.92,
      updatedAt: '2026-11-21',
      title: 'Eskom Tariff Calculator - Homepower 2026/27',
      description:
        'Work out an Eskom bill on the 2026/27 Homepower and Homelight tariffs: energy, network and fixed daily charges, VAT, and the real cost per kWh.',
    },
  },
  {
    id: 'sa-cost-to-company',
    slug: 'south-africa-cost-to-company-calculator',
    name: 'South Africa Cost to Company Calculator',
    shortDesc: 'Work back from a cost-to-company package to the salary, PAYE and take-home inside it.',
    tagline: 'What a South African package really pays.',
    category: 'finance',
    iconName: 'Receipt',
    badge: 'South Africa',
    keywords: [
      'cost to company calculator',
      'ctc calculator south africa',
      'cost to company south africa',
      'ctc to gross salary',
      'gross salary from ctc',
      'take home pay from cost to company',
      'south african salary package calculator',
    ],
    kind: 'config',
    config: {
      fields: [
        { id: 'ctc', label: 'Cost to Company (per year)', type: 'number', defaultValue: 420000, min: 0, prefix: 'R' },
        {
          id: 'otherBenefits',
          label: 'Employer Contributions Already Inside the Package (per year)',
          type: 'number',
          defaultValue: 0,
          min: 0,
          prefix: 'R',
        },
        { id: 'age', label: 'Your Age', type: 'number', defaultValue: 35, min: 18, max: 99 },
        { id: 'medicalMembers', label: 'People on Your Medical Aid (0 if none)', type: 'number', defaultValue: 0, min: 0, max: 10 },
        {
          id: 'sdlRegistered',
          label: 'Does Your Employer Pay the Skills Development Levy?',
          type: 'select',
          defaultValue: 1,
          options: [
            { label: 'Yes - payroll above R500,000', value: 1 },
            { label: 'No - payroll R500,000 or less', value: 0 },
          ],
        },
      ],
      results: [
        { label: 'Annual Gross Salary', formulaCode: CTC_GROSS, prefix: 'R', accent: true },
        {
          label: 'Monthly Gross Salary',
          formulaCode: `(function(){ return ${CTC_GROSS} / 12; })()`,
          prefix: 'R',
        },
        {
          label: 'Monthly PAYE',
          formulaCode: `(function(){ return ${CTC_PAYE} / 12; })()`,
          prefix: 'R',
        },
        {
          label: 'Employer Contributions (UIF + SDL)',
          formulaCode: `(function(){ var g = ${CTC_GROSS}; return ctc - otherBenefits - g; })()`,
          prefix: 'R',
        },
        {
          label: 'Monthly Take-Home Pay',
          formulaCode: `(function(){ var g = ${CTC_GROSS}; return (g - ${CTC_PAYE} - ${CTC_UIF}) / 12; })()`,
          prefix: 'R',
        },
        {
          label: 'Total Tax and Employee Deductions',
          formulaCode: `(function(){ return ${CTC_PAYE} + ${CTC_UIF}; })()`,
          prefix: 'R',
        },
      ],
      formulaDescription:
        'Gross salary = package - employer UIF (1% of monthly gross, capped at R177.12) - SDL (1% of gross) - other employer contributions',
      tips: [
        'Cost to company is not a salary. It is the salary plus what the employer pays on top of it: 1% UIF, 1% skills development levy, and any retirement or medical contribution the package includes.',
        'The UIF half stops at the R17,712 monthly ceiling, so on a package above about R214,000 a year it is a flat R2,125.44 a year rather than a percentage.',
        'The skills development levy is only paid by employers whose total payroll is above R500,000 a year. If yours is registered, the 1% is charged on your salary and reduces what is left for you.',
        'Tax is calculated on the salary, not on the package. Entering the cost-to-company figure into a PAYE calculator overstates your take-home pay.',
      ],
    },
    content: {
      intro:
        'The South Africa Cost to Company Calculator works backwards from a total package to the salary inside it. A cost-to-company figure is not the salary: it includes the UIF and skills development levy the employer pays on your behalf, and often a retirement contribution as well, so the amount on your payslip is always less than the number you agreed. Enter the package, your age and your medical scheme members, and this works out the gross salary that fits inside it, then applies the SARS 2026/27 PAYE tables, the 1% UIF deduction and the medical tax credits to show what actually reaches your bank account. It is an estimate of the statutory arithmetic, not tax advice and not a payslip.',
      howItWorks:
        'The hard part is that the employer contributions are charged on the salary, and the salary is what you are trying to find. UIF is 1% of monthly earnings capped at R17,712, so it is either a percentage or a flat R177.12 a month depending on the answer, and SDL is 1% of whatever the salary turns out to be. Rather than rearrange the formula, the calculator guesses the salary, removes the contributions that guess implies, and repeats on the smaller figure. Because SDL is only 1%, each pass removes almost all of the remaining error and the number settles to the cent within a handful of passes. Once the salary is known the tax is straightforward: the SARS brackets are applied to the salary alone, the age-based rebate and medical tax credits are subtracted, and the employee contribution of 1% UIF comes off the remainder. That distinction matters more than any other thing on this page. The levy and the employer UIF are money the employer spends, and they are not taxed in your hands; PAYE is calculated on the salary, so anyone who types a R420,000 package into a PAYE calculator will be told they earn R11,000 a year more than they do.',
      example:
        'A R420,000 package where the employer pays SDL and nothing else contributed: the gross salary is R413,737.19, the employer pays R2,125.44 of UIF and R4,137.37 of SDL, and those three numbers add to exactly R420,000.00. On that salary a 35-year-old with no medical aid owes R71,675.53 of PAYE for the year, less R2,125.44 of employee UIF, leaving R339,936.22, or R28,328.02 a month. The employer contributions are R6,262.81 a year, which is 1.5% of the package. If the employer is small enough to be exempt from SDL, the same package yields a R417,874.56 salary and R28,565.92 a month - R237.90 a month more, entirely because R4,137.37 of levy is no longer being paid out of it.',
      tables: [
        {
          caption: 'What a cost-to-company package pays at common package sizes',
          columns: ['Annual package', 'Gross salary', 'PAYE', 'Employee UIF', 'Monthly take-home'],
          rows: [
            ['R180,000', 'R176,471', 'R13,945', 'R1,765', 'R13,397'],
            ['R240,000', 'R235,519', 'R24,573', 'R2,125', 'R17,402'],
            ['R300,000', 'R294,925', 'R39,253', 'R2,125', 'R21,129'],
            ['R360,000', 'R354,331', 'R54,698', 'R2,125', 'R24,792'],
            ['R420,000', 'R413,737', 'R71,676', 'R2,125', 'R28,328'],
            ['R600,000', 'R591,955', 'R130,011', 'R2,125', 'R38,318'],
            ['R900,000', 'R888,985', 'R242,777', 'R2,125', 'R53,674'],
            ['R1,200,000', 'R1,186,014', 'R364,559', 'R2,125', 'R68,278'],
          ],
          note: 'Tax year 2026/27, taxpayer under 65, no other employer contributions in the package, SDL paid at 1%. Employee UIF is capped at R177.12 a month, which is why it is R2,125 a year from R240,000 upward. The salary column, not the package column, is what PAYE is calculated on.',
        },
        {
          caption: 'Where a R420,000 package goes',
          columns: ['Line', 'Per year', 'Per month'],
          rows: [
            ['Gross salary', 'R413,737.19', 'R34,478.10'],
            ['Employer UIF (1%)', 'R2,125.44', 'R177.12'],
            ['Skills development levy (1%)', 'R4,137.37', 'R344.78'],
            ['Total cost to company', 'R420,000.00', 'R35,000.00'],
            ['Less PAYE', 'R71,675.53', 'R5,972.96'],
            ['Less employee UIF (1%)', 'R2,125.44', 'R177.12'],
            ['Net pay', 'R339,936.22', 'R28,328.02'],
          ],
          note: 'The first four lines are the employer side and add up to the package. The last three are the employee side and add up from the salary to the net pay. The PAYE figure assumes a 35-year-old with no medical scheme members and no retirement fund contribution.',
        },
        {
          caption: 'The two employer charges, and where each one stops',
          columns: ['Charge', 'Rate', 'Charged on', 'Maximum', 'Exemption'],
          rows: [
            ['UIF', '1% employee + 1% employer', 'First R17,712 of monthly earnings', 'R177.12 each a month', 'None'],
            ['Skills development levy', '1% of payroll', 'The employer\'s whole annual payroll', 'None', 'Payroll of R500,000 or less'],
            ['PAYE', 'SARS brackets, 18% to 45%', 'Taxable income after deductions', '45% marginal', 'Below the R99,000 threshold'],
          ],
          note: 'UIF and SDL are both employer-side costs that come out of the package before your salary is set; only the 1% employee UIF is deducted from your pay. The SDL exemption is tested on the employer\'s entire payroll, not on your package, so an employee on a large salary can still work for an employer that pays no levy.',
        },
      ],
      formulas: [
        {
          label: 'Gross salary from a package',
          expression:
            'Gross = CTC - other employer contributions - employer UIF - SDL, where employer UIF = 1% of the lesser of (gross / 12) and R17,712',
          note: 'Solved by iteration because UIF and SDL are both functions of the salary being solved for. SDL = 1% of gross where the employer is registered, otherwise 0.',
        },
        {
          label: 'PAYE on that salary',
          expression: 'Tax = bracket rate applied to each slice of the salary, less the age rebate (R17,820 / R27,585 / R30,834), less medical tax credits',
          note: 'Identical to the South Africa PAYE Calculator; the brackets and rebates come from the same source so the two pages cannot disagree.',
        },
        {
          label: 'Take-home pay',
          expression: 'Net = (Gross - PAYE - employee UIF) / 12',
          note: 'Employee UIF is 1% of monthly gross capped at R177.12. Nothing else is deducted here, so a package with a retirement contribution that you pay yourself will come out lower.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Annual Gross Salary',
          explanation: 'The salary inside the package, after removing the employer UIF, the levy and any other contributions you entered. This is the figure that belongs in a PAYE calculator.',
        },
        {
          resultLabel: 'Monthly Gross Salary',
          explanation: 'The annual salary divided by twelve. South African payroll usually quotes the monthly figure, which is why the package and the salary are so easily confused.',
        },
        {
          resultLabel: 'Monthly PAYE',
          explanation: 'The employees tax your employer should withhold each month, after the age rebate and any medical tax credits. SARS assesses the year as a whole, so the twelfth month can differ.',
        },
        {
          resultLabel: 'Employer Contributions (UIF + SDL)',
          explanation: 'What the employer pays on top of your salary and inside the package: 1% UIF up to the ceiling, plus 1% SDL if the employer is registered. It is not your money and it is not taxed in your hands.',
        },
        {
          resultLabel: 'Monthly Take-Home Pay',
          explanation: 'What reaches your bank account: the salary, less PAYE, less your own 1% UIF. Retirement contributions you make yourself, medical aid you pay, and any payroll deductions are not included.',
        },
        {
          resultLabel: 'Total Tax and Employee Deductions',
          explanation: 'PAYE plus employee UIF for the year. Compare it with the annual salary to see your effective rate; it is always below your marginal bracket because the rebate and the lower bands do part of the work.',
        },
      ],
      workflowLinks: [
        { slug: 'south-africa-paye-calculator', step: 'Check the tax on the salary this package contains.' },
        { slug: 'south-africa-uif-calculator', step: 'See what the 1% buys and when the benefits run out.' },
        { slug: 'budget-calculator', step: 'Build a monthly budget around the take-home figure.' },
      ],
      faqs: [
        {
          q: 'Is cost to company the same as my salary?',
          a: 'No, and the difference is why this calculator exists. Cost to company is the total the employer spends: your salary plus the UIF and skills development levy they pay on your behalf, and any retirement or medical contribution the package includes. In a typical South African package those add about 1.5% to the salary, which is why a R420,000 package is a salary of R413,737 and not R420,000.',
        },
        {
          q: 'Why does the calculator take UIF and SDL off the package?',
          a: 'Because both are charged on the salary and both are already inside the package figure. UIF is 1% of monthly earnings capped at R17,712, so R177.12 a month at most, and employees pay an identical 1%. The skills development levy is 1% of payroll, paid by the employer alone. Neither is available to pay you, so neither can be part of your salary.',
        },
        {
          q: 'Should I put my employer\'s retirement contribution in the other contributions field?',
          a: 'Yes. A retirement fund contribution the employer makes as part of your package is money spent inside the cost-to-company figure that does not reach your salary. It is not taxed in your hands either, so subtracting it here before PAYE is correct. What does not belong there is a taxable benefit such as a company car or employer-paid medical aid: those are added to your taxable income, so treat them as salary rather than as a deduction.',
        },
        {
          q: 'What is the skills development levy and do I pay it?',
          a: 'It is a 1% levy on an employer\'s total payroll, paid to SARS to fund training, and only employers whose expected payroll for the next twelve months exceeds R500,000 have to pay it. Employees never pay it directly, and it never appears on a payslip. It matters here because it is money spent inside your package, so a registered employer has R4,137 less to pay as salary on a R420,000 package than an exempt one would.',
        },
        {
          q: 'Why is my UIF the same at R30,000 a month as at R60,000?',
          a: 'Because UIF stops counting at R17,712 of monthly earnings. Above that the contribution is a flat R177.12 a month for the employee and the same again for the employer, whatever the salary. It is the only deduction on this page that does not rise with income, and it is why the UIF column in the table stops moving above about R240,000 a year.',
        },
        {
          q: 'Does this calculator work for a package that includes a car allowance or medical aid?',
          a: 'Only partly, and you should check the difference. A car allowance, a housing allowance and employer-paid medical scheme contributions are taxable benefits: they count as part of your remuneration, so add them to the salary this calculator gives you before you work out PAYE. Employer retirement contributions are the opposite and belong in the other contributions field. The calculator models UIF, SDL and employer retirement contributions, not every benefit a South African package can contain.',
        },
      ],
      sources: [
        {
          label: 'SARS - Rates of Tax for Individuals, 2026/27',
          expression: 'Progressive brackets, rebates and thresholds for the year of assessment 1 March 2026 to 28 February 2027',
          note: 'Page last updated 28 October 2026 and checked on 21 November 2026. Brackets, the R17,820 primary rebate and the R99,000 threshold were confirmed to the rand.',
        },
        {
          label: 'SARS - Skills Development Levy',
          expression: '1% of payroll, employers with an expected payroll above R500,000 over the next 12 months',
          note: 'Checked on 21 November 2026 against the SARS Skills Development Levy page, last updated 19 August 2026.',
        },
        {
          label: 'Department of Employment and Labour - UIF contribution limits',
          expression: '1% employee and 1% employer, earnings ceiling R17,712 a month',
          note: 'The ceiling has applied since 1 June 2021 and is unchanged for 2026/27. Checked on 21 November 2026.',
        },
      ],
      related: [
        'south-africa-paye-calculator',
        'south-africa-uif-calculator',
        'take-home-pay-calculator',
        'salary-to-hourly-calculator',
      ],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.9,
      updatedAt: '2026-11-21',
      title: 'Cost to Company Calculator - South Africa',
      description:
        'Work back from a South African cost-to-company package to the gross salary inside it, then to PAYE, UIF and the monthly amount that reaches your bank account.',
    },
  },
  {
    id: 'sa-lump-sum-tax',
    slug: 'south-africa-retirement-lump-sum-tax-calculator',
    name: 'South Africa Retirement Lump Sum Tax Calculator',
    shortDesc: 'Work out the tax on a retirement fund lump sum using the SARS withdrawal and retirement tables.',
    tagline: 'The two SARS lump sum tables, applied properly.',
    category: 'finance',
    iconName: 'PiggyBank',
    badge: 'South Africa',
    keywords: [
      'retirement lump sum tax calculator',
      'lump sum tax south africa',
      'sars lump sum tax',
      'retirement fund lump sum benefit tax',
      'withdrawal benefit tax',
      'provident fund withdrawal tax',
      'severance benefit tax south africa',
    ],
    kind: 'config',
    config: {
      fields: [
        {
          id: 'lumpType',
          label: 'Type of Lump Sum',
          type: 'select',
          defaultValue: 2,
          options: [
            { label: 'Withdrawal before retirement', value: 1 },
            { label: 'At retirement or retrenchment', value: 2 },
          ],
        },
        { id: 'amount', label: 'Lump Sum Amount', type: 'number', defaultValue: 2000000, min: 0, prefix: 'R' },
        {
          id: 'prior',
          label: 'Retirement Lump Sums You Have Already Received',
          type: 'number',
          defaultValue: 0,
          min: 0,
          prefix: 'R',
        },
      ],
      results: [
        { label: 'Tax on This Lump Sum', formulaCode: LUMP_TAX, prefix: 'R', accent: true },
        {
          label: 'Amount You Receive',
          formulaCode: `(function(){ var a = amount > 0 ? amount : 0; return a - ${LUMP_TAX}; })()`,
          prefix: 'R',
        },
        {
          label: 'Effective Tax Rate',
          formulaCode: `(function(){ var a = amount > 0 ? amount : 0; if (a <= 0) return 0; return (${LUMP_TAX} / a) * 100; })()`,
          suffix: '%',
        },
        {
          label: 'Tax-Free Amount Still Available',
          formulaCode: `(function(){
            var kind = Math.round(lumpType);
            var cap = kind === 1 ? 27500 : 550000;
            var before = prior > 0 ? prior : 0;
            var left = cap - before;
            return left > 0 ? left : 0;
          })()`,
          prefix: 'R',
        },
        {
          label: 'Rate at the Top of Your Lump Sum',
          formulaCode: `(function(){
            var kind = Math.round(lumpType);
            var total = (prior > 0 ? prior : 0) + (amount > 0 ? amount : 0);
            if (kind === 1) {
              return total <= 27500 ? 0 : total <= 726000 ? 18 : total <= 1089000 ? 27 : 36;
            }
            return total <= 550000 ? 0 : total <= 770000 ? 18 : total <= 1155000 ? 27 : 36;
          })()`,
          suffix: '%',
        },
      ],
      formulaDescription:
        'Tax = the SARS table applied to the total of this lump sum plus all earlier lump sums, less the same table applied to the earlier lump sums alone',
      tips: [
        'South Africa uses two different tables. A withdrawal before retirement starts paying tax at R27,501; a lump sum taken at retirement or on retrenchment is tax-free up to R550,000.',
        'The tables work on a running total. Every earlier retirement fund lump sum, withdrawal benefit and severance benefit you have received since 2007 lifts where this one starts, so enter them in the third field.',
        'This tax is separate from PAYE. It is not added to your salary, it does not get the R17,820 rebate, and it is not affected by your marginal income tax rate.',
        'A withdrawal from the savings component of a two-pot fund is not taxed on these tables. SARS charges it at your normal income tax rate and requires a tax directive first.',
      ],
    },
    content: {
      intro:
        'The South Africa Retirement Lump Sum Tax Calculator applies the two SARS tables that govern lump sums from pension, provident, pension preservation, provident preservation and retirement annuity funds for the 2026/27 tax year. Which table applies depends on why the money is leaving the fund: a withdrawal before retirement uses one table, and a lump sum taken at retirement, on death, or on retrenchment uses another with a much larger tax-free allowance. The calculator also handles the part most simple calculators miss - the tables are cumulative, so a lump sum received this year is taxed on top of everything you have already taken since 2007. Enter the type, the amount and what you have received before, and it returns the tax, the net amount and the rate you reach. It is a calculation of the statutory charge, not financial advice, and your fund issues the final figure on a SARS tax directive.',
      howItWorks:
        'SARS taxes these lump sums on their own scale, deliberately separated from the salary you earned in the same year. A withdrawal benefit of R500,000 pays R85,050 - 17% - whatever your salary is, and nothing about it appears in your marginal bracket for ordinary income. The scale itself is narrow: four bands, with a tax-free slice at the bottom, then 18%, 27% and 36%. What makes it harder than it looks is the aggregate. SARS does not tax each lump sum as if it were the first. The rule is that the tax on this lump sum equals the table applied to the total of this lump sum plus every earlier retirement fund lump sum, withdrawal benefit and severance benefit since 2007, minus the table applied to those earlier amounts alone. In practice, someone who has never taken a lump sum gets the full tax-free allowance; someone who took R300,000 five years ago has already used most of it, and their R500,000 today is taxed as though it were the R300,001st to R800,000th rand. The calculator applies exactly that arithmetic, which is why the third field matters and why the tax on a second lump sum is always higher than the tax on the first.',
      example:
        'A R2,000,000 lump sum taken at retirement, with nothing taken before, falls into the top band of the retirement table: R143,550 plus 36% of the R845,000 above R1,155,000 is R447,750 of tax, leaving R1,552,250 - an effective 22.4%. The same R2,000,000 taken as a withdrawal before retirement costs R551,700, leaving R1,448,300, because the withdrawal table gives only R27,500 free instead of R550,000. Now take the cumulative rule: a R500,000 withdrawal with R300,000 already taken from the fund years earlier pays R96,660, not the R85,050 it would cost on its own, because the earlier R300,000 has already used the zero-rated slice and most of the 18% band. That R11,610 difference is the aggregate rule at work, and no calculator that ignores earlier lump sums will show it.',
      tables: [
        {
          caption: 'SARS withdrawal benefit table, 2027 tax year',
          columns: ['Taxable income', 'Rate of tax'],
          rows: [
            ['R1 - R27,500', '0%'],
            ['R27,501 - R726,000', '18% of the amount above R27,500'],
            ['R726,001 - R1,089,000', 'R125,730 + 27% of the amount above R726,000'],
            ['R1,089,001 and above', 'R223,740 + 36% of the amount above R1,089,000'],
          ],
          note: 'Applies to a lump sum from a pension, pension preservation, provident, provident preservation or retirement annuity fund on withdrawal before retirement, including an assignment under a divorce order. SARS confirms no changes for the 2027 tax year (1 March 2026 to 28 February 2027).',
        },
        {
          caption: 'SARS retirement and severance benefit table, 2027 tax year',
          columns: ['Taxable income', 'Rate of tax'],
          rows: [
            ['R1 - R550,000', '0%'],
            ['R550,001 - R770,000', '18% of the amount above R550,000'],
            ['R770,001 - R1,155,000', 'R39,600 + 27% of the amount above R770,000'],
            ['R1,155,001 and above', 'R143,550 + 36% of the amount above R1,155,000'],
          ],
          note: 'Applies on death, retirement, or termination of employment due to reaching 55, sickness, accident, injury, incapacity, redundancy or the employer closing its trade, and to severance benefits. The zero-rated slice is twenty times the withdrawal allowance.',
        },
        {
          caption: 'The same lump sum under both tables',
          columns: ['Lump sum', 'Withdrawal: tax', 'Withdrawal: net', 'Retirement: tax', 'Retirement: net'],
          rows: [
            ['R250,000', 'R40,050', 'R209,950', 'R0', 'R250,000'],
            ['R500,000', 'R85,050', 'R414,950', 'R0', 'R500,000'],
            ['R550,000', 'R94,050', 'R455,950', 'R0', 'R550,000'],
            ['R750,000', 'R132,210', 'R617,790', 'R36,000', 'R714,000'],
            ['R1,000,000', 'R199,710', 'R800,290', 'R101,700', 'R898,300'],
            ['R1,500,000', 'R371,700', 'R1,128,300', 'R267,750', 'R1,232,250'],
            ['R2,000,000', 'R551,700', 'R1,448,300', 'R447,750', 'R1,552,250'],
            ['R3,000,000', 'R911,700', 'R2,088,300', 'R807,750', 'R2,192,250'],
          ],
          note: 'Each amount shown as the first lump sum received, so the full allowance is available. Under R550,000 the retirement table charges nothing at all, which is the single largest difference between taking money now and waiting until you retire.',
        },
      ],
      formulas: [
        {
          label: 'Tax on this lump sum',
          expression:
            'Tax = Table(this lump sum + all earlier lump sums) - Table(all earlier lump sums)',
          note: 'The aggregate runs across withdrawal benefits from March 2009, retirement lump sum benefits from October 2007 and severance benefits from March 2011 - one shared total, not a separate allowance per type.',
        },
        {
          label: 'Withdrawal table, 2027 tax year',
          expression:
            '0% to R27,500 | 18% above R27,500 to R726,000 | R125,730 + 27% above R726,000 to R1,089,000 | R223,740 + 36% above R1,089,000',
          note: 'Each band applies only to the part of the lump sum inside it, which is why the effective rate stays below the 36% top rate.',
        },
        {
          label: 'Retirement and severance table, 2027 tax year',
          expression:
            '0% to R550,000 | 18% above R550,000 to R770,000 | R39,600 + 27% above R770,000 to R1,155,000 | R143,550 + 36% above R1,155,000',
          note: 'The two fixed amounts are checkable: 18% of R220,000 is R39,600, and R39,600 plus 27% of R385,000 is R143,550.',
        },
      ],
      resultExplanations: [
        {
          resultLabel: 'Tax on This Lump Sum',
          explanation: 'The statutory charge on this lump sum after the aggregate rule: the table applied to your cumulative total, less the table applied to what you had already taken.',
        },
        {
          resultLabel: 'Amount You Receive',
          explanation: 'The lump sum less that tax. Your fund may also deduct outstanding SARS debt or a divorce order assignment before paying out, which this does not model.',
        },
        {
          resultLabel: 'Effective Tax Rate',
          explanation: 'Tax divided by the lump sum. Always below the rate at the top of the lump sum because the lower bands and the tax-free slice do part of the work.',
        },
        {
          resultLabel: 'Tax-Free Amount Still Available',
          explanation: 'How much of the zero-rated slice is left: R27,500 on a withdrawal, R550,000 at retirement, reduced by earlier lump sums. Once it is used it does not come back.',
        },
        {
          resultLabel: 'Rate at the Top of Your Lump Sum',
          explanation: 'The marginal rate the table reaches on your cumulative total - 0%, 18%, 27% or 36%. It is the rate on the last rand, not on the whole amount.',
        },
      ],
      workflowLinks: [
        { slug: 'south-africa-paye-calculator', step: 'Work out the tax on the salary you still earn alongside it.' },
        { slug: 'south-africa-cost-to-company-calculator', step: 'See what the package was worth before tax.' },
        { slug: 'retirement-calculator', step: 'Project what the fund will hold by the time you retire.' },
      ],
      faqs: [
        {
          q: 'Why are there two different tables for a lump sum?',
          a: 'Because SARS taxes withdrawal differently from retirement. A lump sum taken before retirement is a withdrawal benefit and gets only R27,500 tax-free, then 18% from there. A lump sum taken at retirement, on death or on retrenchment is a retirement or severance benefit, and its first R550,000 is tax-free - twenty times the withdrawal allowance. On R500,000 that is the difference between R85,050 of tax and nothing at all.',
        },
        {
          q: 'What counts as an earlier lump sum for the aggregate?',
          a: 'Any retirement fund lump sum withdrawal benefit received since 1 March 2009, any retirement fund lump sum benefit since 1 October 2007, and any severance benefit since 1 March 2011. They share one running total rather than separate allowances, so a withdrawal taken at 40 reduces the tax-free slice available at retirement. Your fund tracks this on your tax directive; if you are unsure, ask them for the figure before relying on this calculation.',
        },
        {
          q: 'Is the lump sum added to my salary for tax purposes?',
          a: 'No. These lump sums are taxed on their own tables, separately from your salary. They do not use your R17,820 rebate, they do not push you into a higher income tax bracket for the year, and the tax is not worked out at your marginal rate. That separation is why a R500,000 withdrawal can cost 17% while the same person pays 31% on a bonus.',
        },
        {
          q: 'Can I withdraw from my fund at any time?',
          a: 'Not generally. A pension, provident or retirement annuity fund pays a withdrawal benefit only when you resign, are dismissed, or the fund rules allow it - and a retirement annuity generally cannot be accessed before age 55 except on death, disability or emigration. Since 1 September 2024 the two-pot system allows limited annual access to the savings component, which is a different benefit taxed on a different basis. This calculator does not model the two-pot savings withdrawal.',
        },
        {
          q: 'How is a two-pot savings withdrawal taxed?',
          a: 'Differently, and this page will overstate or understate it. SARS says of a savings-pot withdrawal that "tax will be calculated at the tax rate applicable to the individual", which means your ordinary marginal income tax rates rather than the lump sum tables, and the fund must obtain a tax directive before paying. Use the South Africa PAYE Calculator with your salary plus the withdrawal to estimate it, and treat the fund\'s directive as the authoritative figure.',
        },
        {
          q: 'Does retrenchment use the retirement table?',
          a: 'A severance benefit does, and so does a lump sum paid because you reached 55, or because of sickness, accident, injury, incapacity, redundancy or the employer closing its trade. That is why a retrenchment package can be far less taxed than a resignation: the first R550,000 is free, where a resignation withdrawal starts paying at R27,501. The two are not interchangeable and the fund decides which applies.',
        },
      ],
      sources: [
        {
          label: 'SARS - Retirement Lump Sum Benefits',
          expression: 'Withdrawal benefit and retirement/severance benefit tables, 2027 tax year (1 March 2026 - 28 February 2027)',
          note: 'Page last updated 26 February 2026 and checked on 21 November 2026. Both tables are marked "No changes" for the 2027 tax year. The aggregate formulas for both benefit types were read from the same page.',
        },
        {
          label: 'SARS - Two-Pot Retirement System',
          expression: 'Savings withdrawal benefits, tax directives and the tax rate applied to a savings-pot withdrawal',
          note: 'Checked on 21 November 2026 against the SARS Two-Pot Retirement System page, last updated 19 August 2026, for the treatment of savings-component withdrawals excluded from this calculator.',
        },
      ],
      related: [
        'south-africa-paye-calculator',
        'retirement-calculator',
        'south-africa-cost-to-company-calculator',
        'emergency-fund-calculator',
      ],
    },
    seo: {
      status: 'index',
      reviewStatus: 'reviewed',
      priority: 0.9,
      updatedAt: '2026-11-21',
      title: 'Retirement Lump Sum Tax Calculator - SARS',
      description:
        'Work out the tax on a South African retirement fund lump sum with the SARS withdrawal and retirement tables for the 2026/27 tax year, including earlier lump sums.',
    },
  },
];
