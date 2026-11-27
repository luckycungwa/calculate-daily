# South Africa First - Strategy and Implementation Log

> **Date:** 2026-11-14
> **Inputs:** Search Console multi-tab export (pages, queries, countries, devices, chart), the
> external review findings quoted in the brief, and live SERP checks against the South African
> competitor set.
> **Principle:** the South African edge is real, but only if the numbers come from published
> source tables with the date they were checked. A calculator with a made-up tax rate is worse
> than no calculator, and it is exactly what a finance reader will catch.

## The findings from last week, checked against this build

| Finding | Status now | Evidence |
| --- | --- | --- |
| "Duplicate meta descriptions on the homepage, calculator, guides and About pages" | **Not reproducible.** There are no duplicate descriptions: 334 public pages, 0 duplicate groups, every description 70-160 characters. The prerender audit fails the build on a duplicate description, so this cannot recur. | `scripts/audit-prerender.ts` duplicate-description check; 0 in the current build |
| "Weak titles: `Percentage Calculator \| Total Calculation` has no modifiers" | **True, fixed.** The percentage page now carries `Percentage Calculator - All Percentage Problems` and points at three new focused pages. | `src/data/catalog/math.ts` |
| "Homepage H1 carries no keywords" | **True, fixed.** The H1 now reads `Free online calculators.` with the brand line kept in the accent. | `src/pages/HomePage.tsx` |
| "The percentage page has ~300 words and 3 FAQs" | **True of the live build.** The page had 505 words and 3 FAQs; it now has 6 FAQs, five formula cards, and a split into three intent pages with 4,316-5,023 characters each. | current build |
| "One 3-in-1 percentage page competes with three searches" | **True, fixed.** Three new pages: percent change, percent difference, and what is X% of Y. | `src/data/catalog/percentIntents.ts` |
| "Only 10 guides, one per category" | **Partly fixed.** All ten are now indexable (they were five), and the guide hub still has never been crawled - that is the open item. | `src/data/guides/` |
| "No named author or reviewer, and no last-updated date" | **True, fixed.** Every calculator and guide now carries a visible byline - publisher, the real date of the last content change, and a link to the methodology page. | `src/components/common/ReviewByline.tsx` |
| "No brand footprint" | **True.** The widgets page and the embed offer are the lever; the site still has no external mentions. | `src/pages/WidgetsPage.tsx` |
| "No monetization" | **Site side done.** Disclaimer, advertising-cookie disclosure, `ads.txt` and the CMP steps are in place. The ad script is the only missing piece and it belongs in the AdSense account, not in the repo. | `docs/adsense-readiness.md` |
| "Guides use dollar examples, our edge is South Africa" | **True, and now acted on.** Six South African money calculators built on SARS, Department of Employment and Labour and Eskom tables, in rand, with the check date on the page. | `src/data/catalog/southAfrica.ts` |

## What the new export files add

**Devices** (the file that was missing before):

| Device | Clicks | Impressions | CTR | Position |
| --- | --- | --- | --- | --- |
| Desktop | 10 | 39,016 | 0.03% | 40.5 |
| Mobile | 4 | 2,371 | 0.17% | 43.6 |
| Tablet | 0 | 57 | 0% | 44.7 |

94% of impressions are desktop. That changes the priority: the growth problem is **not** mobile
UX, it is desktop CTR and position. Mobile users who do see the site click five times more often
(0.17% against 0.03%), so mobile is not broken - it is just not being served. If South African
mobile traffic is the goal, note that SA is the most mobile-heavy internet market on earth: the
desktop skew is a ranking artefact, not a preference.

**Chart** (12 days of data, 2026-10-29 to 2026-11-10):

Impressions ran 0, 2, 1,401, 4,005, 6,894, 9,236, 7,712, 2,833, 2,927, 2,475, 2,195, 1,648, 116
with 14 clicks in total. The domain went live around 30-31 October, which is also when the host
migration happened. **This is a two-week-old site.** Average position 35.9 and 142 pages
"discovered - not indexed" are what a two-week-old domain looks like mid-ramp, not necessarily a
technical fault. The fix is still the same - keep publishing, keep the sitemap fresh, request
indexing - but the expectation should be calibrated: this site has not had a chance to settle.

## The South African tool set (built 14-21 November 2026)

Six money calculators, each on published source tables, each carrying the date the figures were
checked, each verified against the published worked examples, and each reproducing its own
published table to the rand from the code that ships.

### 1. South Africa PAYE Calculator (`/calculators/south-africa-paye-calculator`)

SARS "Rates of Tax for Individuals", tax year 2026/27 (1 March 2026 - 28 February 2027), checked
13 November 2026 against the SARS tax tables page and cross-checked against two independent
2026/27 tables.

| Taxable income (R) | Rate |
| --- | --- |
| 1 - 245,100 | 18% |
| 245,101 - 383,100 | R44,118 + 26% above R245,100 |
| 383,101 - 530,200 | R79,998 + 31% above R383,100 |
| 530,201 - 695,800 | R125,599 + 36% above R530,200 |
| 695,801 - 887,000 | R185,215 + 39% above R695,800 |
| 887,001 - 1,878,600 | R259,783 + 41% above R887,000 |
| 1,878,601 and above | R666,339 + 45% above R1,878,600 |

Rebates R17,820 / R9,765 (65+) / R3,249 (75+). Thresholds R99,000, R153,250, R171,300. Medical
credits R376 a month for the first member and first dependant, R254 for each additional.

**Verification:** the calculator reproduces the published monthly PAYE table exactly - R10,000 a
month gives R3,780 of annual tax, R15,000 gives R14,580, R20,000 gives R25,380, R30,000 gives
R56,172, R50,000 gives R132,907, R75,000 gives R247,293, R100,000 gives R370,293 - and both
published worked examples (R350,000 taxable giving R53,572, and R450,000 with one dependant giving
R73,893).

### 2. South Africa UIF Calculator (`/calculators/south-africa-uif-calculator`)

Unemployment Insurance Act 63 of 2001. Contribution 1% employee + 1% employer, capped at R17,712
of monthly remuneration, so the maximum is R177,12 per side. The earnings ceiling has applied
since 1 June 2021 and is unchanged for 2026/27. Income Replacement Rate
`IRR = 29.2 + 7,173.92 / (232.92 + Y1)` with `Y1 = capped earnings x 12 / 365`. Credit days: one
per four days worked, capped at 365; the first 238 days at the full rate, the rest at 20%.

**Verification:** IRR 47.26% at R5,000, 38.00% at the ceiling, daily benefit R221.28, monthly
equivalent R6,731, 273 credit days after three years - all matching the published guide.

### 3. South Africa Transfer Duty Calculator (`/calculators/south-africa-transfer-duty-calculator`)

SARS transfer duty table in force from 1 April 2026, no changes from the 1 April 2025 table
(SARS page dated 25 February 2026, checked 14 November 2026).

| Value of the property (R) | Rate |
| --- | --- |
| 1 - 1,210,000 | 0% |
| 1,210,001 - 1,663,800 | 3% above R1,210,000 |
| 1,663,801 - 2,329,300 | R13,614 + 6% above R1,663,800 |
| 2,329,301 - 2,994,800 | R53,544 + 8% above R2,329,300 |
| 2,994,801 - 13,310,000 | R106,784 + 11% above R2,994,800 |
| 13,310,001 and above | R1,241,456 + 13% above R13,310,000 |

**Verification:** R1,210,000 gives zero duty, R1,500,000 gives R8,700, R2,000,000 gives R33,786.

### 4. Eskom Tariff Calculator (`/calculators/eskom-tariff-calculator`)

Eskom "Tariffs and Charges Booklet 2026/2027", residential Homepower and Homelight tables,
non-local authority charges effective 1 April 2026 to 31 March 2027. Checked 19 November
2026 against pages 27-30 of the published booklet.

Every VAT-inclusive figure was recomputed from the VAT-exclusive column at 15% before it was
entered, which is how the column mapping was confirmed: all twelve values on every tariff row
reconcile.

| Tariff | Energy (c/kWh) | Network demand (c/kWh) | Ancillary (c/kWh) | Network capacity (R/day) | Service (R/day) | Generation capacity (R/day) |
| --- | --- | --- | --- | --- | --- | --- |
| Homepower 1 | 322.06 | 32.98 | 0.52 | 15.17 | 6.60 | 1.25 |
| Homepower 2 | 322.06 | 32.98 | 0.52 | 33.86 | 6.60 | 2.22 |
| Homepower 3 | 322.06 | 32.98 | 0.52 | 72.32 | 6.60 | 5.41 |
| Homepower 4 | 322.06 | 32.98 | 0.52 | 10.44 | 6.60 | 0.82 |
| Homepower Bulk | 322.06 | 32.98 | 0.52 | 69.20 | 6.60 | 8.34 |
| Homelight 20A | 270.30 | - | - | - | - | - |
| Homelight 60A | 343.61 | - | - | - | - | - |

**Verification:** 800 kWh over 30 days on Homepower 1 gives R2,844.48 of metered charges,
R690.60 of fixed daily charges and R3,535.08 including VAT (R461.10 of it VAT) - an effective
R4.42/kWh. Homelight 60A gives R2,748.88 for the same consumption with no fixed charge. Every
tariff's fixed charge reconciles with its own table row.

**What the table actually says:** Homelight 60A is cheaper per kWh (343.61 c) than
Homepower's three per-kWh charges combined (355.56 c), and carries no fixed charge at all.
Homepower buys capacity - up to 100 kVA on three phases - not a lower rate. No page in the
South African competitor set states that plainly, and it is the strongest link-earning angle
in the set so far.

**The 2026/27 restructure, and why it matters to the copy:** the booklet states the fixed
portion of the service and administration charge rose from 33.3% to 66.6%, with the remaining
33.4% recovered through the energy charge, against an average 8.76% increase. That is why the
effective rate per kWh falls as consumption rises, and it is the honest answer to "my bill
went up more than the tariff increase".

### 5. South Africa Cost to Company Calculator (`/calculators/south-africa-cost-to-company-calculator`)

Built 21 November 2026. Cost to company is the standard South African salary vocabulary and no
calculator in the set handled it: the PAYE pages take gross salary as an input, which is the
figure a package does not give you.

The calculation is a fixed point rather than a formula, because both employer charges are
functions of the salary being solved for. UIF is 1% of monthly earnings capped at R17,712, so it
is either a percentage or a flat R177.12; SDL is 1% of gross, payable only where the employer's
whole payroll exceeds R500,000. The calculator iterates - guess the salary, remove the
contributions that guess implies, repeat - and 1% contraction settles it to the cent in a handful
of passes.

| Annual package | Gross salary | PAYE | Employee UIF | Monthly take-home |
| --- | --- | --- | --- | --- |
| R180,000 | R176,471 | R13,945 | R1,765 | R13,397 |
| R300,000 | R294,925 | R39,253 | R2,125 | R21,129 |
| R420,000 | R413,737 | R71,676 | R2,125 | R28,328 |
| R600,000 | R591,955 | R130,011 | R2,125 | R38,318 |
| R900,000 | R888,985 | R242,777 | R2,125 | R53,674 |
| R1,200,000 | R1,186,014 | R364,559 | R2,125 | R68,278 |

**Verification:** the R420,000 identity closes exactly - R413,737.19 + R2,125.44 + R4,137.37 =
R420,000.00 - and all eight published rows reproduce from the shipped formula code, not from
separate scratch arithmetic. With SDL switched off the same package yields R417,874.56 and
R28,565.92 a month.

**The point of the page:** PAYE is calculated on the salary, not the package. Anyone who types a
package into a PAYE calculator is told they earn more than they do, and the site now has two pages
that disagree only if it does not have this one. The PAYE brackets are generated by the same
`payeOn()` function both pages use, so they cannot drift apart when the February tables change.

### 6. South Africa Retirement Lump Sum Tax Calculator (`/calculators/south-africa-retirement-lump-sum-tax-calculator`)

Built 21 November 2026. SARS taxes retirement fund lump sums on their own scale, separate from
salary, with two different tables depending on why the money is leaving the fund. Both were read
from the SARS Retirement Lump Sum Benefits page (last updated 26 February 2026), which marks
them "No changes" for the 2027 tax year.

| Withdrawal benefit | Rate | Retirement / severance benefit | Rate |
| --- | --- | --- | --- |
| R1 - 27,500 | 0% | R1 - 550,000 | 0% |
| 27,501 - 726,000 | 18% above 27,500 | 550,001 - 770,000 | 18% above 550,000 |
| 726,001 - 1,089,000 | R125,730 + 27% | 770,001 - 1,155,000 | R39,600 + 27% |
| 1,089,001+ | R223,740 + 36% | 1,155,001+ | R143,550 + 36% |

**Verification:** every band edge is arithmetically continuous (18% of R220,000 is R39,600;
R39,600 plus 27% of R385,000 is R143,550), the tax at R1,155,000 is R143,550 and not a rand more,
and all eight published rows reproduce under both tables.

**The honest part, and the reason it is worth its URL:** the tables are cumulative. SARS charges
the table on this lump sum plus every earlier retirement fund lump sum, withdrawal and severance
benefit since 2007, less the table on the earlier amounts alone. A R500,000 withdrawal with
R300,000 already taken pays R96,660 rather than R85,050 - R11,610 more - because the earlier
R300,000 consumed the zero-rated slice. Almost every competitor calculator ignores this.

**The exclusion, stated on the page:** a withdrawal from the savings component of a two-pot fund
is not taxed on these tables. SARS says of a savings-pot withdrawal that "tax will be calculated
at the tax rate applicable to the individual" - marginal rates, not the lump sum scale - and
requires a tax directive first. The page says so in a tip and an FAQ and points to the PAYE
calculator instead of quietly applying the wrong table.

### What is still missing in the South African set

Deliberately not built yet, because each needs a source table that has to be checked rather than
remembered: municipal (local authority) electricity tariffs - the booklet runs local authority
charges on a 1 July to 30 June year and every metro publishes separately; SASSA grant amounts
(sensitive, and not a calculator question); matric and APS (the APS score calculator already
exists); and a bond repayment calculator with the SA bank repo rate (the existing mortgage
calculator takes the rate as an input).

Also deliberately not built: overtime and VAT. Both already exist as generic calculators, and
adding `south-africa-overtime-calculator` or `south-africa-vat-calculator` alongside them would
recreate the near-duplicate cannibalisation that got the site into trouble in the first place.

The Eskom calculator covers **non-local-authority** customers only and says so in the intro,
the tips and an FAQ. Municipal customers are the larger audience and are not served by it yet.

## The percentage intent split

| Page | Question it answers | Length |
| --- | --- | --- |
| `/calculators/percent-of-number-calculator` | What is X% of Y? | 4,316 characters |
| `/calculators/percent-change-calculator` | By how much did it change? | 5,023 characters |
| `/calculators/percent-difference-calculator` | How different are two values with no starting point? | 4,632 characters |

Each has its own formula, worked example, FAQ set and result explanations, and links to the other
two and to the combined tool, which now says in its own text that it covers all three questions.

## Trust signals added

Every calculator and guide now shows, above the content: **Published and checked by 44Tag
Studios - Last reviewed: 14 November 2026 - How we check these numbers** (a link to the
methodology page). The date comes from the same `seo.updatedAt` that feeds the sitemap, so it
cannot drift from the real content date. The publisher is the studio that publishes the site - no
invented reviewer, no invented credentials. `PUBLISHER.founder` exists if you want a personal name
on the byline instead; that is a one-line change.

## The link-building lever: the widgets page

`/widgets` is a new page aimed at publishers, teachers, bloggers and South African finance sites.
It explains the widget in three steps, lists the twelve tools worth embedding, has its own FAQ
set, and carries a section written for South African publishers pointing at the PAYE, UIF and
transfer duty calculators. It is linked from the footer, in the sitemap, and has its own
breadcrumb structured data. The per-calculator embed panels were already there; what was missing
was a page to point links at.

## Monetization: the threshold in the brief vs the evidence

The brief says "light monetization once you pass roughly 20-30K monthly sessions". Two caveats:

1. Sessions are not impressions. 41,598 impressions a month on a calculator site usually means
   10,000-15,000 sessions, so the threshold may still be ahead.
2. AdSense does not require a traffic threshold. Approval is judged on content quality, policy
   compliance and site behaviour. What actually risks a rejection is a thin, templated site - and
   this one is now 300 calculators with original copy, dated sources, a methodology page, a
   disclaimer and a privacy policy that discloses advertising cookies.

Recommendation: **apply as soon as the CMP is configured**, because nothing about the ranking work
is blocked by being under review and content improvements do not affect an approval already
granted. If you would rather wait, wait for the reason that actually matters - a live CMP, a live
ad script and a site that has had 60 days to settle - not for a session count.

## The South African competitor set to track

These are the pages currently ranking for the South African queries, taken from live SERPs:

- **Tax and payroll:** paye-calculator.co.za, sarstax.co.za, payslipgenerator.co.za,
  sataxcalculators.co.za, moneytoday.co.za, sagovinfo.co.za, zarwise.co.za, eazytax.co.za,
  xero.com/za, accounter.co.za, yourincomecalculator.com.
- **Property:** mjkinc.co.za, randtools.co.za, mortgagecalculator.co.za, ooba.co.za,
  bartletts.co.za, dynamicauctioneers.co.za, afrotools.com, propertycalculator.co.za.
- **General utilities the brief named:** gigacalculator, calculator-online.net, calculatestuff.

What the winners all do that we were not doing: publish the rate table on the page, date it, show
the worked example, and split the intent across separate pages. That is what the three South
African calculators and the three percentage pages now do.

## Prioritised next steps

| # | Action | Why it is next |
| --- | --- | --- |
| 1 | Deploy this build (SA calculators, percentage split, bylines, widgets page) | 7 new indexable pages and the trust signals the review asked for |
| 2 | Resubmit the sitemap (333 URLs) and request indexing for the 30 newest pages | The domain is 12 days old; the ramp needs help |
| 3 | Add the SA calculators to the homepage "Featured" block | They are the pages most likely to earn links from SA finance sites |
| 4 | Link the widgets page from the 20 SA-relevant calculator pages | Internal link equity towards the page that earns external links |
| 5 | Write two SA guides (PAYE explained, buying in SA: bond + transfer duty + costs) | Guides are the site's best-ranking content type and none are South African |
| 6 | Configure the CMP and apply for AdSense | Revenue on traffic that already exists |
| 7 | Measure field Core Web Vitals | The one performance number still unknown |
