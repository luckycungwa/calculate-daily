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

- Pages with a data table: **46 → 65** of 303.
- Pages under 400 body words: **14 → 8**.
- Pages under 500 body words: **78 → 73**.

The remaining eight pages under 400 words are health calculators
(`blood-pressure`, `metabolic-age`, `waist-to-hip`, and similar). They are
deliberately not being padded: a table on those pages must rest on a published
reference range, and inventing one would be worse than the thin page.

## 4. Files changed

- `src/data/catalog/math.ts` — ratio and solid-volume content, tables, links.
- `src/data/catalog/foodAndAuto.ts` — speed-distance-time table and FAQ.
- `src/data/catalog/other.ts` — pet-food and subscription-total tables,
  pet-food description correction.
- `src/data/catalog/time.ts` — minutes-to-hours table and links.
- `src/data/catalog/finance.ts` — freelance rate table; net-worth,
  loan-affordability, inflation-adjusted-return, debt-consolidation,
  home-equity, savings-goal tables and example corrections.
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
| Sitemap | 336 URLs, one `urlset`, 336 `lastmod` values |
| Domain migration audit | passed |
| Title lengths (changed pages) | 59–69 characters, all ≤70 |
| Description lengths (changed pages) | 121–160 characters, all within 70–160 |
| Duplicate descriptions (changed pages) | none |
| Rendered table present | confirmed on all 7 pages |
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
2. **Finish the depth work on the remaining high-impression pages** —
   `exponential-growth` (404 imp), `trip-cost` (417), `weekly-hours` (506),
   `salary-increase` (258), `daily-commute-cost` (250),
   `test-score-percentage` (234), `data-storage-converter` (227),
   `volume-converter` (227), `ingredient-weight-converter` (220).
3. **Resolve the volume cluster's intent overlap.** `solid-volume`,
   `room-volume`, `volume-converter`, `aquarium-volume`, and `pond-volume` all
   target variants of "volume calculator". Decide which one owns the head term
   and point the others at it.
4. **Do not add pages.** The site needs depth on existing URLs, not more URLs.
5. **Re-run the audit and build before every deploy**, and bump `seo.updatedAt`
   on anything meaningfully changed so the sitemap's `lastmod` stays truthful.
6. **Do not request AdSense review again until the template problem is
   substantially resolved.** The rejection reason was content; the content has
   to change first.
