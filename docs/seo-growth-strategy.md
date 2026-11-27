# Programmatic SEO Growth Strategy - totalcalculation.com

> **Date:** 2026-11-14
> **Data:** Search Console multi-tab export (pages, queries, countries) + the indexing report.
> `Chart.csv` and `Devices.csv` were **not** in the export - the device split is unverified
> and is listed as an open data request at the end.
> **Headline:** 41,598 impressions, 14 clicks, average position 35.9. The site is not being
> clicked, and the reason is visible in the data: 12,614 impressions sit between positions
> 4 and 30 on pages that produced **zero** clicks, while 18,390 impressions sit past
> position 50 where no page could be expected to win a click.

## The two problems, separated

| Band | Pages | Impressions | Clicks | Diagnosis |
| --- | --- | --- | --- | --- |
| 1-3 | 4 | 4 | 0 | No presence yet. |
| 4-10 | 28 | 2,870 | **0** | Pure CTR loss. Ranking is fine, the snippet is not. |
| 11-20 | 47 | 8,806 | 6 | CTR loss plus a push job. |
| 21-50 | 112 | 11,528 | 7 | Position job. |
| 51+ | 75 | 18,390 | 1 | Position job, low priority. |

Country split confirms the same two problems from a different angle:

- **CTR problem** - Brazil 6,128 impressions at position 17.1 with **0 clicks**; Russia 1,861
  at 18.4 with 0; Bangladesh 1,806 at 18.0 with 0; Indonesia 1,127 at 17.4 with 0; Argentina
  827 at 19.9 with 0; Colombia 336 at 17.8 with 0; Ukraine 237 at 18.5 with 0. That is roughly
  **12,300 impressions at page two with not one click.**
- **Position problem** - United States 10,146 at position 46.5 (4 clicks); United Kingdom 3,931
  at 66.3 (0); Canada 1,426 at 46.5 (1); Australia 1,030 at 56.8 (0).

A 5% CTR on the 12,300 page-two impressions is ~600 clicks a month. A 5% CTR on the 2,870
position 4-10 impressions is ~145 more. That is the whole game before any new content.

## 1. Low-hanging fruit (striking distance)

58 queries sit at position 8-20 (1,451 impressions, 7 clicks). The ones that carry volume:

| Query | Impressions | Position | Our page | Action |
| --- | --- | --- | --- | --- |
| volume calculator | 412 | 11.0 | `/calculators/solid-volume-calculator` | Title now `Volume Calculator - Cube, Sphere & Cylinder`. Add shape-by-shape volume formulas (cube, prism, sphere, cylinder, cone) in an H2, plus a "which shape do I have" table. Competitors win on shape count and a visible formula. |
| ratio calculator | 320 | 8.2 | `/calculators/ratio-proportion-calculator` | Title now `Ratio Calculator - Proportions & Values`. Add an H2 with the three ratio forms (a:b, a/b = c/d, part-to-whole) and a worked "find the missing value" example. |
| prime number checker | 169 | 13.1 | `/calculators/prime-number-checker` | 1.78% CTR - the best performer in the set. Add a prime-count table (primes under 100, 1000) and a "why this number is/isn't prime" H2. |
| 20minutes in hours | 163 | 10.6 | `/calculators/minutes-to-hours-calculator` | FAQ now answers "How many hours is 20 minutes?" (0.33 h) and the description leads with 20 / 60 / 90 minutes. Add a common-minutes table (15, 20, 30, 45, 60, 90, 120). |
| slope calculator | 74 | 9.7 | `/calculators/slope-calculator` | Add an H2 "rise over run worked examples" with a table of (run, rise) pairs and the point-slope form. |
| car loan emi calculator | 27 | 18.2 | `/calculators/car-loan-calculator` | Keep "EMI" in the title (it is the query) and add the US wording in the description: "monthly payment, total interest, and the amortisation schedule". |
| datediff calculator | 16 | 9.9 | `/calculators/date-difference-calculator` | Title now `Date Difference Calculator - Days Between Dates`. Add an H2 listing the four ways it counts (days, weeks+days, years+months+days, working days). |
| what is 200lbs in stones and pounds? | 10 | 9.4 | `/calculators/pounds-to-stone-calculator` | Title now `Pounds to Stone Converter - Stones & Pounds`. Add the UK split to the page (200 lb = 14 st 4 lb) as an explicit H2 line, not just prose. |
| minutes to hours converter / calculator | 9 / 5 | 17.7 / 18.6 | `/calculators/minutes-to-hours-calculator` | Same page as "20minutes in hours" - one page, three queries. Keep the title exactly "Minutes to Hours Converter". |
| 1.75m to feet, 1.9m to feet | 7 / 6 | 17.0 / 16.3 | `/calculators/meters-to-feet-calculator` | The conversion table now includes 1.75 m and 1.9 m as rows, plus the height equivalents 5.5 ft, 5.75 ft, 6 ft. |
| pythagorean theorem equation calculator | 5 | 13.4 | `/calculators/pythagorean-theorem-calculator` | Add "which side do I solve for" H2 with the three rearrangements. |
| random match probability calculator | 6 | 16.7 | `/calculators/probability-calculator` | Title now `Probability Calculator - Odds & Percentage`. Add an H2 for the "matching pairs" case (n choose k) with a worked example. |

## 2. High-impression, low-CTR optimisation

**Rule, applied everywhere below:** the snippet must contain the number, not a description of
the tool. Two formulas only:

```
Conversion pages
  title: {From} to {To} - 1 {a} = {exact factor} {b}
  desc:  Convert {from} to {to} with the exact factor: 1 {a} = {factor} {b}.
         Includes a conversion table, the formula, and worked examples.

Problem / goal pages
  title: {Task} Calculator - {Outcome in 3-5 words}
  desc:  {The answer, with a number, in the first clause}. {The method in one clause}.
         {One reassurance clause}.
```

Applied to the pages carrying the most impressions at position 4-30 with zero clicks:

| Page | Impressions | Position | Status after this pass |
| --- | --- | --- | --- |
| `/calculators/speed-distance-time-calculator` | 1,570 | 11.6 | `Speed Distance Time Calculator - Solve Any One` + "solve for speed, distance or time" description. Add a speed/distance/time lookup table (30 mph = 48.3 km/h etc.). |
| `/calculators/pet-food-calculator` | 1,092 | 7.4 | `Pet Food Cost Calculator - Monthly Cost` + "per month and per year from the bag price". Add a worked example with a real bag price. |
| `/calculators/minutes-to-hours-calculator` | 705 | 17.4 | Answer-first description, new FAQ, common-minutes table (to do). |
| `/calculators/freelance-rate-calculator` | 723 | 9.5 | `Freelance Rate Calculator - Your Real Hourly Rate` + "after tax, business costs and unpaid admin time". Add a rate-by-hourly-band table. |
| `/calculators/ratio-proportion-calculator` | 609 | 11.0 | `Ratio Calculator - Proportions & Values`. |
| `/calculators/weekly-hours-calculator` | 506 | 14.1 | `Weekly Hours Calculator - Total Hours Worked` + overtime sentence. |
| `/calculators/subscription-total-calculator` | 398 | 6.6 | `Subscription Total Calculator - What You Pay` + "per week and per year". |
| `/calculators/trip-cost-calculator` | 417 | 12.4 | `Trip Cost Calculator - Fuel & Per Person`. |
| `/calculators/exponential-growth-calculator` | 400 | 15.6 | `Exponential Growth Calculator - Compound Rate`. |
| `/calculators/mb-to-gb-calculator` | 444 | 25.4 | `MB to GB Converter - 1 GB = 1,024 MB`. |
| `/calculators/date-difference-calculator` | 299 | 24.3 | `Date Difference Calculator - Days Between Dates`. |
| `/calculators/salary-increase-calculator` | 258 | 15.3 | `Salary Increase Calculator - Raise & Inflation`. |
| `/calculators/daily-commute-cost-calculator` | 250 | 10.9 | `Daily Commute Cost Calculator - Fuel & Parking`. |
| `/calculators/test-score-percentage-calculator` | 234 | 16.5 | `Test Score Percentage Calculator - Grade It` + grade bands. |
| `/calculators/volume-converter` | 227 | 17.4 | `Volume Converter - Litres, Gallons & Cups`. |
| `/calculators/data-storage-converter` | 227 | 10.6 | `Data Storage Converter - MB, GB, TB & Bytes`. |
| `/calculators/ingredient-weight-converter` | 220 | 11.8 | `Ingredient Weight Converter - Cups to Grams`. |
| `/calculators/distance-formula-calculator` | 195 | 14.5 | `Distance Formula Calculator - Two Points`. |
| `/calculators/recipe-scaling-calculator` | 177 | 7.5 | `Recipe Scaler - Scale Any Recipe by Servings`. |
| `/calculators/probability-calculator` | 164 | 27.0 | `Probability Calculator - Odds & Percentage`. |
| `/calculators/confidence-interval-calculator` | 152 | 27.7 | `Confidence Interval Calculator - 95% CI`. |
| `/calculators/work-hours-calculator` | 80 | 9.0 | `Work Hours Calculator - Shift Hours & Breaks`. |
| `/calculators/parking-cost-calculator` | 62 | 10.0 | `Parking Cost Calculator - Hourly & Daily Rates`. |
| `/calculators/down-payment-savings-calculator` | 44 | 6.2 | `Down Payment Savings Calculator - Daily Pace`. |
| `/calculators/salary-to-hourly-calculator` | 30 | 6.2 | `Salary to Hourly Calculator - Real Hourly Rate`. |
| `/calculators/emergency-fund-calculator` | 24 | 8.1 | `Emergency Fund Calculator - Months of Expenses`. |
| `/calculators/screen-time-cost-calculator` | 13 | 8.3 | `Screen Time Cost Calculator - Electricity Cost`. |
| `/calculators/coffee-ratio-calculator` | 16 | 9.9 | `Coffee Ratio Calculator - Grams of Coffee`. |
| `/calculators/fuel-cost-calculator` | 17 | 7.5 | `Fuel Cost Calculator - Trip & Cost Per Mile`. |
| `/calculators/time-adder` | 15 | 8.3 | `Time Adder - Add Hours and Minutes`. |
| `/calculators/area-converter` | 8 | 4.1 | `Area Converter - m2, ft2, Acres & Hectares`. |
| `/calculators/capital-gains-tax-calculator` | 2 | 6.5 | `Capital Gains Tax Calculator - Tax on a Sale`. |
| `/calculators/pounds-to-stone-calculator` | 650 | 55.4 | `Pounds to Stone Converter - Stones & Pounds` (UK query at position 9.4). |
| `/calculators/rem-to-px-calculator` | 6 | 8.5 | `REM to PX Converter - Root Font Size Formula`. |
| `/calculators/present-value-calculator` | 7 | 15.0 | `Present Value Calculator - Discount Rate Formula`. |

Plus the two pages that cannot be fixed by metadata alone:

- `/calculators` (624 impressions, position 14.3) - title is now `Free Online Calculators - Every
  Tool A-Z`. It still needs an H2 above the fold ("Browse by category", "Most used this month")
  so the snippet and the page both carry category terms.
- `/guides/home-renovation-math-guide` (119 impressions, position 7.5) - the guide that ranks.
  It needs one more indexable guide cluster around it (see section 3), not more copy.

## 3. Content expansion and competitor moat

Checked against the live SERPs for each candidate (DuckDuckGo, 2026-11-14). In every case the
ranking set is the same: calculator.net, omnicalculator, calculatorsoup, unitconverters.net,
rapidtables, inchcalculator. The pattern they all use is a **quick answer, a conversion table,
the formula, and a worked example** - which is what `ConversionReference` now renders.

**Build next (ranked by demand x build cost):**

1. **Random Number Generator** (`/calculators/random-number-generator`) - *daily* category.
   Competitors: calculator.net, calculator.soup, calculator.plus, calculator.io, RANDOM.ORG.
   Their winning feature set: min/max range, count of numbers, duplicates on/off, decimals,
   optional sort, optional seed for reproducibility. A high-volume head term with no page of
   ours. Cost: one custom component. No formula risk - it is a utility, and honesty matters
   (state that it is pseudo-random unless a CSPRNG is used).
2. **Degrees to Radians Converter** (`/calculators/degrees-to-radians-calculator`) - *conversion*.
   The `angle` unit group already exists in `src/data/unitGroups.ts` (deg, rad, gradian, turn),
   so the tool and the `ConversionReference` table come free. The ranking set includes a page
   with a 360-row conversion table; ours can cover 1-360 degrees.
3. **MPG to L/100km Converter** (`/calculators/mpg-to-l-100km-calculator`) - *conversion*, and it
   has commercial value: the winning pages are fuel-economy and vehicle-cost pages (omnicalculator,
   inchcalculator, fuelconsumptioncalc). The `fuel-economy` group exists (mpgus, mpguk, kml,
   l100km). Note the US vs UK gallon distinction - UK traffic is 3,931 impressions at position
   66.3 and US mpg queries are exactly where that traffic sits.
4. **BTU to kWh Converter** (`/calculators/btu-to-kwh-calculator`) - *conversion*. The `energy`
   group exists (J, kJ, cal, kcal, Wh, kWh, BTU) and the construction category already links
   BTU to HVAC sizing, so internal linking is already half-built.
5. **Percentage Change Calculator** (`/calculators/percentage-change-calculator`) - *math*.
   We have a general percentage calculator, but "percentage change" and "percentage increase vs
   decrease" are separate head queries with separate competitors. Cheap: one config calculator
   with three modes (increase, decrease, difference between two values).

**Deliberately not recommended:** dedicated landing pages per conversion value ("5 feet in
inches", "200 lb in kg"). They are template swaps, they cannibalise the parent page, and AdSense
policy treats thin programmatic pages as a risk. If that traffic is wanted later, it belongs on
the parent page as an expanded table, which is what the new conversion tables now do.

## 4. Technical and UX bottlenecks

**Devices:** the export did not include `Devices.csv`, so no device split is claimed here. What
is measurable:

| Item | Measured | Verdict |
| --- | --- | --- |
| Entry bundle (every page) | 166 KB raw / 50 KB gzip | Fine for mobile. |
| ECharts chunk | 627 KB raw / 220 KB gzip | Loaded only on chart pages. One real mobile risk if a chart page is the landing page. |
| CSS | 82 KB, single file | Fine. |
| Fonts | 199 KB across 7 woff2, `font-display: swap`, two faces preloaded | Fine. |
| Asset caching | `/assets/*` immutable for 1 year, `/fonts/*` 7 days | Fine. |
| Viewport, `lang` | Present on all 327 public pages | Fine. |
| New conversion tables | Two columns inside `overflow-x-auto` | Fine on a 360 px screen. |
| Core Web Vitals field data | Not available (PSI quota exhausted) | **Open - measure in the field.** |

Priority order for the performance work:

1. **Measure field CWV** (Largest Contentful Paint on a 4G mobile profile, on the three pages
   that get the most US traffic). Without field data, every perf decision is a guess.
2. **Preload nothing new**; the two critical fonts are already preloaded. If a chart page turns
   out to be slow on mobile, defer the ECharts import to first interaction (it is already
   dynamic - verify the waterfall on a chart page).
3. **The 142 discovered-not-indexed pages** are a crawl problem, not a content problem. The
   `lastmod` dates of 2026-11-13/14 on ~70 pages plus `npm run indexnow` after deploy should
   trigger a recrawl; request indexing for the top 30 URLs in Search Console at the same time.
4. **The `/guides` listing page has never been crawled**, and guides are the best-performing
   content on the site (home-renovation at position 7.5, percentages at 20.7, date-planning at
   10.5). Link it from the header, link each guide from at least three calculator pages, and
   request indexing for it directly.
5. **Regional**: the UK (3,931 impressions, position 66.3) and Australia (1,030 at 56.8) are
   position problems, not CTR problems. UK traffic lands on stone/pounds and miles/km queries,
   which the new tables and titles now answer directly. There is no locale-specific page and
   none should be built until the position improves - `hreflang` is not warranted for a single
   English site with no localised content.

## Prioritised actions

| # | Action | Effort | Expected effect |
| --- | --- | --- | --- |
| 1 | Deploy the current build (metadata + tables + 5 indexable guides) | 1 deploy | Unlocks 12,300 page-two impressions at a clickable snippet. |
| 2 | Resubmit the sitemap, request indexing for 30 URLs, run `npm run indexnow` | 30 min | Recrawls the 142 discovered-not-indexed pages. |
| 3 | Build the 5 new pages in section 3 | 1-2 days | New head terms with zero competition inside the site. |
| 4 | Add the "quick answer + table" H2 blocks to the 6 calculator pages that rank but do not convert (volume, ratio, prime, slope, probability, distance formula) | 1 day | Moves positions 8-20 queries toward the top 3. |
| 5 | Link the guides hub from the header and from three calculators each | 2 hours | Guides are the site's best content and the hub has never been crawled. |
| 6 | Measure field CWV on the top 3 US-traffic pages | 30 min | Turns the LCP question from guess into fact. |
| 7 | Apply for AdSense with the CMP configured | account settings | Revenue on the traffic that already exists. |

## What changed in this pass

Metadata rewritten on 29 further calculators (titles and descriptions now lead with the answer
or the method), the conversion tables extended with fractional and height values (1.75 m, 1.9 m,
5.5 ft, 5.75 ft, 6 ft, 180 lb), a "How many hours is 20 minutes?" FAQ and answer-first
description on the minutes-to-hours page, and the UK stones-and-pounds phrasing on the
pounds-to-stone page. No title is now longer than 70 characters, no description falls outside
70-160 characters, and there are still no duplicate descriptions.
