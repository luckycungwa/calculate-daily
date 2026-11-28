# SEO recovery report — November 2026

Written 27 November 2026. Covers the 10 November visibility collapse, the
AdSense "low value content" rejection, and the implementation work done on
27 November. Evidence base: the dated Search Console export of
21 November 2026 (29 October – 19 November), the local build, and direct
probes of the live site.

Related documents:

- `docs/diagnosis-2026-11-21.md` — the dated diagnosis of the collapse.
- `docs/core-update-november-2026.md` — the November 2026 core update record.
- `docs/south-africa-strategy.md` — the South Africa positioning decision.
- `docs/query-intelligence-2026-11-19.md` — query-level analysis.

---

## 1. Original problems discovered

| Problem | Evidence |
|---|---|
| Impressions collapsed on 10 November | 1,648 on 9 Nov → 116 on 10 Nov → 6 on 11 Nov → 0–1/day thereafter |
| Near-zero CTR across the whole site | 41,615 impressions, 14 clicks (0.034%) over 28 days |
| Pages ranking well but never clicked | 27 pages at average position ≤10 (2,721 impressions) earned 0 clicks |
| Live site is materially behind the repository | Live sitemap 326 URLs; local build 336; the six South African calculators return 404 |
| AdSense rejection for low value content | 251 of 303 pages had no data table; 115 under 600 body words; 252 shared two heading skeletons |
| Arithmetic errors published in worked examples | Corrected on four pages in this batch (below) |
| Orphaned internal links on high-impression pages | `solid-volume-calculator` linked only to `scientific-calculator` and `graphing-calculator`, missing every volume sibling |

The export used here totals **41,615 impressions and 14 clicks across 267
pages**. An earlier note quoted 41,452/14; the difference is the export
window used, not a new measurement.

## 2. Root causes established

**The 10 November collapse is not a technical fault.** Live pages return `200`,
serve self-referencing canonicals, carry no `noindex`, and `robots.txt`
disallows only `/api/`. `ads.txt` is correct. There is no crawl, redirect,
routing, or canonical defect to repair.

The dated series shows two separate events:

1. A new-domain survey burst, 31 October – 9 November (peak 9,236 impressions
   on 3 November at average positions in the 20s–50s), which decayed on its
   own.
2. A cliff on **10 November**, the day the November 2026 core update began
   (10:06 US/Pacific), from which the site has not recovered.

A core update beginning on the same day as a collapse is strong circumstantial
evidence, not proof of causation. The falsification test is whether
impressions return when Google announces the update's completion, which had
not happened as of this report.

**The zero-CTR pattern is the same problem as the AdSense rejection.** Position
7 earning zero clicks across 1,092 impressions is not a copywriting failure;
it is a valuation judgement made by both systems about the same pages. The
pages were templated at scale: 252 of 303 shared one of two heading skeletons.

**The South African content has never been live.** The live sitemap contains
only `south-africa-fuel-calculator`. PAYE, UIF, transfer duty, Eskom tariffs,
cost-to-company, and retirement lump-sum all return 404 in production. South
Africa's 428 impressions at position 40.3 with zero clicks is consistent with
a market where the differentiating content does not exist on the web.

## 3. Fixes implemented (27 November 2026)

All changes are additive content, internal links and metadata. No URL was
changed, removed, or redirected. No indexability directive was altered.

### 3.1 High-opportunity pages rebuilt around real evidence

Each page below was selected from the Search Console export by impressions ×
position, not by guesswork.

| Page | GSC evidence | Change |
|---|---|---|
| `ratio-proportion-calculator` | 609 imp, pos 10.99; the query "ratio calculator" alone is 320 imp at pos 8.22 with 0 clicks | Added a ratio → fraction → decimal → percentage table; 2 FAQs (ratio vs proportion; solving when the unknown is not D); 2 sibling links (`aspect-ratio`, `coffee-ratio`); description rewritten to show the actual operation |
| `solid-volume-calculator` | 723 imp, pos 18.76; "volume calculator" is 412 imp at pos 11.01 | Added a six-solid worked table evaluated with the shipped formulas; FAQ for shapes not listed; replaced a 2-link related set that omitted every volume sibling with 5 relevant links |
| `speed-distance-time-calculator` | 1,570 imp, pos 11.58, 0 clicks | Added a journey-time table across five speeds and five distances; FAQ answering "how long does it take to drive 100 km"; description now states the table exists |
| `pet-food-calculator` | 1,092 imp, pos 7.39, 0 clicks | Added a weekly-cost table across four bag prices and four bag lifetimes; 2 FAQs on measuring bag life; 2 related links added. **Description fixed**: it promised an "animal weight" input the calculator does not have |
| `minutes-to-hours-calculator` | 705 imp, pos 17.39; "20minutes in hours" is 163 imp at pos 10.59 | Added a 12-row minutes → h:mm → decimal-hours table; 2 time siblings added |
| `freelance-rate-calculator` | 723 imp, pos 9.50, 0 clicks | Added an hourly-rate table across income targets and billable hours |
| `subscription-total-calculator` | 398 imp, pos 6.60, 0 clicks | Added a monthly → annual → 5-year → 10-year table. Description no longer claims an "average per week" figure the tool does not output |

### 3.2 Arithmetic defects corrected

These were published errors found while building the tables, each verified
against the shipped formula code:

| Page | Was | Is |
|---|---|---|
| `savings-goal-calculator` | "$530 per month" for $10,000 over 18 months at 4.5% | **$538.05** |
| `loan-affordability-calculator` | "roughly $20,000" for $360/month at 7% over 5 years | **~$18,200** |
| `debt-consolidation-calculator` | "$3,200" interest current, "$1,720" consolidated | **$3,000** and **$2,000** |
| `pet-food-calculator` | description referenced an animal-weight input | description matches the bag-price/weeks tool |

### 3.3 Content depth

- Pages with a data table: **46 → 74** of 303.
- Pages under 400 body words: **14 → 6**.
- Pages under 500 body words: **78 → 71**.
- Pages under 600 body words: **115 → 108**.

The remaining six pages under 400 words are health and household calculators
(`blood-pressure`, `metabolic-age`, `maintain-weight`, `budget`, `retirement`,
`cups-to-grams`). The health ones are deliberately not being padded: a table
there must rest on a published reference range, and inventing one would be
worse than the thin page. `cups-to-grams` is left thin on purpose too — the
density table now lives on `ingredient-weight-converter`, and duplicating it
would create the near-duplicate content that caused the AdSense rejection.

### 3.4 Second depth batch (28 November 2026)

Seven more pages were rebuilt from the same export, chosen by impressions ×
position, each with a table evaluated from its own shipped formula:

| Page | GSC evidence | Change |
|---|---|---|
| `weekly-hours-calculator` | 506 imp, pos 14.11 | Weekly → annual hours table with the overtime column and a daily average; FAQ on how many hours a working year really contains |
| `exponential-growth-calculator` | 404 imp, pos 15.56 | Growth-factor `e^(rt)` matrix for 1/2/5/10% across 1–30 periods, with doubling time; FAQ on the rule of 72 |
| `trip-cost-calculator` | 417 imp, pos 12.41 | Line-by-line 3-day trip breakdown showing lodging and food at 80% of the bill; description no longer implies a bare fuel estimate |
| `salary-increase-calculator` | 258 imp, pos 15.28 | Real-increase matrix by raise (2–8%) and inflation (2–5%), break-even diagonal visible; FAQ on the raise needed to keep pace |
| `daily-commute-cost-calculator` | 250 imp, pos 10.88 | Monthly fuel-cost table by one-way distance and consumption; **description corrected** — it promised parking and wear the tool does not calculate |
| `test-score-percentage-calculator` | 234 imp, pos 16.49 | Correct-answers-needed table for 60–90% across 20/25/40/50-question papers, with the round-up rule explained |
| `ingredient-weight-converter` | 220 imp | Grams per cup, tablespoon and teaspoon for all 15 ingredients the tool ships with, taken from its own density list |
| `present-value-calculator` | thinnest page at 360 words | Discount-factor table for $10,000 across four rates and four horizons |
| `salary-to-hourly-calculator` | 387 words | Salary → hourly/daily/weekly/monthly table from $30,000 to $150,000; **description corrected** — it promised an unpaid-time adjustment the tool does not make |

Two defects found while writing these tables:

- `daily-commute-cost-calculator`'s description advertised "fuel, parking, and
  wear"; the calculator prices fuel only. Rewritten to match the tool.
- The first draft of the exponential-growth description exceeded 160
  characters and was being clamped mid-phrase ("…total change and doubling").
  Rewritten so the rendered description is complete.

### 3.5 Volume-cluster intent overlap resolved

`solid-volume`, `room-volume`, `volume-converter`, `aquarium-volume` and
`pond-volume` all competed around "volume calculator". The titles and H1s were
already distinct, so the fix was structural rather than textual:

- `solid-volume-calculator` owns the head term: title "Volume Calculator -
  Cube, Sphere & Cylinder", H1 "Volume Calculator", and a table of all five
  solids.
- The four specific pages now each link to it, making it the hub for the
  cluster. `volume-converter` stays a unit converter ("Litres, Gallons &
  Cups") and does not compete for the geometric term.

## 4. Files changed

- `src/data/catalog/math.ts` — ratio and solid-volume content, tables, links;
  exponential-growth and test-score tables (28 Nov).
- `src/data/catalog/foodAndAuto.ts` — speed-distance-time table and FAQ;
  trip-cost breakdown table; ingredient-weight density table (28 Nov).
- `src/data/catalog/other.ts` — pet-food and subscription-total tables,
  pet-food description correction; commute-cost table and description
  correction (28 Nov).
- `src/data/catalog/time.ts` — minutes-to-hours table and links;
  weekly-hours table (28 Nov).
- `src/data/catalog/finance.ts` — freelance rate table; net-worth,
  loan-affordability, inflation-adjusted-return, debt-consolidation,
  home-equity, savings-goal tables and example corrections; present-value and
  salary-to-hourly tables (28 Nov).
- `src/data/catalog/sportsAndHome.ts` — salary-increase real-increase matrix;
  aquarium and pond volume hub links (28 Nov).
- `src/data/catalog/construction.ts`, `src/data/catalog/conversion.ts` —
  room-volume and volume-converter hub links (28 Nov).
- `src/data/catalog/other.ts`, `src/data/catalog/sportsAndHome.ts` — inherited
  label and table fixes from the earlier batch.
- `docs/seo-growth/recovery-report-nov-2026.md` — this report.

## 5. URLs affected

Content or metadata changed (no URL changes):

```
/calculators/ratio-proportion-calculator
/calculators/solid-volume-calculator
/calculators/speed-distance-time-calculator
/calculators/pet-food-calculator
/calculators/minutes-to-hours-calculator
/calculators/freelance-rate-calculator
/calculators/subscription-total-calculator
/calculators/net-worth-calculator
/calculators/loan-affordability-calculator
/calculators/inflation-adjusted-return
/calculators/debt-consolidation-calculator
/calculators/home-equity-calculator
/calculators/savings-goal-calculator
/calculators/weekly-hours-calculator
/calculators/exponential-growth-calculator
/calculators/trip-cost-calculator
/calculators/salary-increase-calculator
/calculators/daily-commute-cost-calculator
/calculators/test-score-percentage-calculator
/calculators/ingredient-weight-converter
/calculators/present-value-calculator
/calculators/salary-to-hourly-calculator
/calculators/room-volume-calculator
/calculators/volume-converter
/calculators/aquarium-volume-calculator
/calculators/pond-volume-calculator
```

Newly deployed, never previously crawlable (from the pending build):

```
/calculators/south-africa-paye-calculator
/calculators/south-africa-uif-calculator
/calculators/south-africa-transfer-duty-calculator
/calculators/south-africa-cost-to-company-calculator
/calculators/south-africa-retirement-lump-sum-tax-calculator
/calculators/eskom-tariff-calculator
/calculators/percent-change-calculator
/calculators/percent-difference-calculator
/calculators/percent-of-number-calculator
/widgets
```

## 6. Tests performed

| Check | Result |
|---|---|
| `npx tsc --noEmit` | clean, no output |
| `npm test` | 191 + 24 assertions, 0 failures |
| `npm run audit` | 656/656 PASS, 0 FAIL |
| `npm run build` | 639 pages prerendered |
| Prerender SEO audit | passed — 640 HTML files, 336 sitemap URLs, canonical and indexation checks |
| Sitemap | 336 URLs, one `urlset`, 336 `lastmod` values (15 distinct) |
| Domain migration audit | passed |
| Title lengths (changed pages) | 59–70 characters, all ≤70 |
| Description lengths (changed pages) | 136–160 characters, all within 70–160 |
| Duplicate descriptions (whole site) | none — 639 unique descriptions across 640 HTML files |
| Rendered table present | confirmed on all 13 rebuilt pages |
| Live 404 check before deploy | 6 SA calculators confirmed 404 in production |

## 7. Deployment status

Deployed on 27 November 2026. Commit `e6f83d3`, pushed to
`https://github.com/luckycungwa/calculate-daily` on `main`, which triggers the
Vercel build defined in `vercel.json`.

The remote had moved ahead of the local clone: 7 commits, including PR #5
(`seo/growth-recovery-nov-2026`), which had already upgraded the ratio
calculator into a multi-mode tool with its own component and tests. That work
was integrated, not overwritten. The ratio page now carries the concurrent
branch's simplify/compare/divide modes and this batch's ratio table, with the
conflicting FAQ and metadata resolved in favour of the newer tool.

### Post-deploy verification (27 November 2026)

| Check | Result |
|---|---|
| Live sitemap | 336 URLs (was 326) |
| `/calculators/south-africa-paye-calculator` | 200 |
| `/calculators/south-africa-uif-calculator` | 200 |
| `/calculators/south-africa-transfer-duty-calculator` | 200 |
| `/calculators/south-africa-cost-to-company-calculator` | 200 |
| `/calculators/south-africa-retirement-lump-sum-tax-calculator` | 200 |
| `/calculators/eskom-tariff-calculator` | 200 |
| `/widgets` | 200 |
| Rendered tables on the 7 rebuilt pages | confirmed in production HTML |
| Rendered titles (changed pages) | 62–69 characters, all ≤70 |

The IndexNow workflow (`indexnow.yml`) runs after production deploys and
submits the live sitemap. It could not be confirmed from this environment.

### Second deploy — 28 November 2026

Commit `9600780` (seven pages plus the volume-cluster links) and `8f729b0`
(present-value and salary-to-hourly) pushed to `main`. Verified in production
after the build:

| Check | Result |
|---|---|
| `weekly-hours`, `exponential-growth`, `trip-cost`, `salary-increase` | 200, table rendered |
| `daily-commute-cost`, `test-score-percentage`, `ingredient-weight` | 200, table rendered |
| `present-value`, `salary-to-hourly` | 200, table rendered |
| `room-volume`, `aquarium-volume`, `pond-volume`, `volume-converter` | 200, link to `solid-volume-calculator` present |

## 8. Remaining risks

1. **The suppression is algorithmic, not technical.** Publishing better pages
   does not force re-evaluation. Recovery depends on the core update
   completing and Google re-crawling a materially different site.
2. **A partial content fix may not be enough for AdSense.** 65 of 303 pages now
   carry a data table. The reviewer's objection was the 252-page template, and
   that is only partly addressed.
3. **No guarantee of any ranking outcome.** The South African calculators are
   the defensible position; they are not a guaranteed page-one result.
4. **The commodity conversion pages still compete with calculator.net on a
   domain with a fraction of its history.** Those pages are not expected to
   win, and should not be used to judge the rest of the site.
5. **Search Console data is 8 days old at the time of writing.** Post-deploy
   movement cannot be confirmed until a newer export exists.

## 9. Manual GSC verification requirements

These cannot be done from the repository and need a person with property
access:

1. **Confirm the property is the `www` prefix property** and not a domain
   property with a different filter. A wrong property or filter would explain
   part of the drop.
2. **Check Manual Actions** for "Thin content with little or no added value"
   and "Scaled content abuse". If present, the fix is content, and the report
   should say so rather than guessing.
3. **Check Security Issues** for hacked content or social engineering.
4. **Run URL Inspection on `/calculators/south-africa-paye-calculator`** after
   deploy and record whether it is "URL is on Google" or "Discovered – currently
   not indexed". Do not request indexing for all 303 pages; request the SA
   cluster only.
5. **Confirm the crawl date of the new pages** in the Pages report; indexation
   has a multi-week lead time.
6. **Export a fresh 28-day Pages and Queries file** covering 27 November
   onward, so the next iteration compares like with like.
7. **Confirm no AdSense policy violation notice** is outstanding in the AdSense
   account before any resubmission.

## 10. Next 30-day priorities

1. **Watch indexation, not rankings.** The first signal is the SA pages
   appearing in the Pages report at all.
2. **Finish the depth work on the remaining high-impression pages.**
   Completed on 28 November: `weekly-hours` (506 imp), `trip-cost` (417),
   `exponential-growth` (404), `salary-increase` (258),
   `daily-commute-cost` (250), `test-score-percentage` (234),
   `ingredient-weight-converter` (220). Still open: `data-storage-converter`
   (227) and `volume-converter` (227), both of which already render a
   conversion table — verify the table is the right one before adding more.
3. **Volume-cluster intent overlap — resolved 28 November.** `solid-volume`
   owns "volume calculator"; `room-volume`, `volume-converter`,
   `aquarium-volume` and `pond-volume` now link to it as the hub. Re-check
   after the next export that the head term has not migrated to another URL.
4. **Do not add pages.** The site needs depth on existing URLs, not more URLs.
5. **Re-run the audit and build before every deploy**, and bump `seo.updatedAt`
   on anything meaningfully changed so the sitemap's `lastmod` stays truthful.
6. **Do not request AdSense review again until the template problem is
   substantially resolved.** The rejection reason was content; the content has
   to change first.
