# Query Intelligence Report — 19 November 2026

**Status:** audit and proposed change set. Nothing in this document has been implemented.
**Sources:** `Pages.csv` (75 rows), `Queries.csv` (456 lines → 433 records), `Countries.csv` (46 rows), supplied 19 Nov 2026. Site HTML taken from the current `dist/` build (301 calculators, 334 sitemap URLs).

---

## 0. Scope and limitations — read this before the findings

These three exports are the weakest dataset the analysis could reasonably be built on, and four of the seven requested filters cannot be computed from them. Saying so is not a caveat bolted on at the end; it changes which conclusions are supportable.

| Limitation | Consequence |
| --- | --- |
| **No date range** in any export, and no per-day rows. | The window is undated. Every figure below is "one window", not "last 28 days". Ask me for the export dates before quoting any of this externally. |
| **No query↔page pairing.** The Queries tab has no page dimension; the Pages tab has no query dimension. | The mapping in §6 is **inferred** from intent and slug, not reported by Google. Confirm in the GSC UI with the Page filter before acting on any single row. |
| **No prior period and no date field.** | The "rising impressions" filter is **impossible** with this data. It needs two exports with dates, or the GSC date comparison. Not attempted, not guessed. |
| **No device dimension.** | Mobile/desktop split is unknown. For a calculator site that is usually where CTR differences live. |
| **0 clicks across 1,421 impressions.** | Any "CTR below 2%" filter matches **100% of rows** and ranks nothing. It is mathematically unable to discriminate here. |
| **98% of queries are 7+ words** (449 of 456). | The "7+ words" filter also fails to discriminate — it was designed for mature sites where long-tail is a *subset*. Here it is the whole surface. |
| **61% of queries have exactly 1 impression** (264 of 433); median impressions per query = 1. | Per-query recommendations are statistically meaningless. Only cluster-level and page-level patterns are large enough to act on. |

Four of the seven filters therefore collapse: *7+ words* (everything), *CTR < 2%* (everything), *rising impressions* (no data), *multiple URLs per query* (no pairing). The three that survive — **high impressions** and the two **position bands** — are the ones this report is built on, and they turn out to be enough.

---

## 1. Executive summary

The site does not have a traffic problem. It has a **concentration problem**, and it is being measured on the wrong number.

- **1,421 impressions, 0 clicks, weighted position 77.4**, across 75 pages and 433 queries.
- **61% of all impressions are one page**: `/calculators/credit-card-interest-calculator`, 869 impressions at average position **88.51**. At that position a page is on page nine. It cannot produce a click, and it is 61% of the reported "visibility".
- **But the same page ranks at position 4–5** for "*how much is 26.99 apr on $5000?*"-shaped queries. Five impressions, so the number is noise — the *direction* is not. The pattern across this dataset: **queries the site can *calculate a result* for rank at 3–11; queries that ask it to *explain a topic* rank at 67–89.** The site wins when it computes and stalls when it has to be an authority.
- **86.8% of query impressions sit at position 50–100**, and a fifth of all impressions (**20.3%**) come from 31 unit-conversion pages at weighted position **71.0** — a category where Google answers the query on the results page.
- The pages that actually rank are four multi-input cost calculators: `subscription-total-calculator` (3.69), `pet-food-calculator` (7.22), `daily-commute-cost-calculator` (4.73), `commission-calculator` (10.0). Together: **73 impressions at weighted position 5.8** — 5% of impressions, and the only part of the site where a click is realistically available.
- **The queries the site ranks best for are the queries Google answers itself.** "how tall is 3.6 meters in feet?" ranks at position **3.0** and "what is 200lbs in stones and pounds?" at **9.4** — both instant-answer results. A position-3 ranking on a query Google has already answered earns approximately nothing, so the ranking is not an asset.
- **The rank-able, click-able pattern is a multi-input calculation with no SERP answer**: "calculating total cost with recurring service fees" (3.69), "pet store dog food cat food discount total cost calculation" (7.22), "cumulative daily commute mileage over a partial week calculation" (4.73), "ryan earns a 3 percent commission on sales, on top of his base pay" (9.83). Google cannot compute these inline. These are where the site's genuine advantage lies — and each one exposes a **specific input the page is missing** (§9).

**The single most useful sentence in this report:** every query this site ranks for is one where the searcher wanted a *result* — a total, a conversion, an interest charge, a payoff. Every query it fails on is one where the searcher wanted an *explanation* of a subject. Build more of the first kind, stop adding pages for the second, and in both cases add the missing input that the query actually names.

Technical baseline, for the record: **0** pages missing a meta description, **0** descriptions outside 70–160 characters or duplicated, **0** titles over 70, schema (`WebApplication` + `FAQPage` + `BreadcrumbList`) present across all pages, sitemap intact at 334 URLs. The on-page fundamentals are not the problem. One genuine HTML defect exists (§4), one structural content problem, and 129 titles are wasting space (§8).

---

## 2. The data

### Position bands — pages (75 pages, 1,421 impressions)

| Position | Pages | Impressions | Share |
| --- | ---: | ---: | ---: |
| 0–2 | 1 | 1 | 0.1% |
| 3–9 | 7 | 84 | 5.9% |
| 10–19 | 5 | 23 | 1.6% |
| 20–29 | 2 | 4 | 0.3% |
| 30–49 | 8 | 36 | 2.5% |
| **50–100** | **50** | **1,271** | **89.4%** |

Fifteen pages sit at position ≤30 and carry 150 impressions between them. Fifty pages at 50–100 carry everything else.

### Position bands — queries (433 queries, 1,420 impressions)

| Position | Queries | Impressions | Share |
| --- | ---: | ---: | ---: |
| 0–2 | 2 | 2 | 0.1% |
| 3–9 | 31 | 116 | 8.2% |
| 10–14 | 9 | 16 | 1.1% |
| 15–19 | 7 | 19 | 1.3% |
| 20–29 | 5 | 11 | 0.8% |
| 30–49 | 18 | 22 | 1.5% |
| **50–100** | **359** | **1,232** | **86.8%** |

(Queries total 1,420 against 1,421 page impressions — the normal gap from queries Google withholds.)

### Countries

| Country | Impressions | Position |
| --- | ---: | ---: |
| United Kingdom | 912 (64.2%) | 88.14 |
| United States | 231 (16.3%) | 63.94 |
| Canada | 39 | 62.95 |
| Brazil | 38 | 27.39 |
| Australia | 27 | 64.74 |
| Russia | 19 | 18.68 |
| South Africa | 16 | 67.44 |

The UK share and the credit-card share are the same phenomenon: the site is being shown to UK credit-card searchers, at position 88. Note that the page is denominated in dollars and cites the CFPB, a US regulator — a plausible relevance mismatch against the audience it is actually being shown to. That is a hypothesis, not a finding, and it is not worth acting on before the rollout closes.

---

## 3. The seven filters, individually

| Filter | Verdict |
| --- | --- |
| **7+ words** | **Non-discriminating.** 449 of 456 lines qualify (98%). Useful only as a description of the query surface: it is almost entirely natural-language questions, including pasted homework problems. |
| **CTR below 2%** | **Non-discriminating.** Zero clicks means every row is 0%. But one derived reading is informative — see below. |
| **High impressions** | **Discriminating, and damning.** Three pages carry 66% of impressions and none of them rank. |
| **Positions 4–15** | **Discriminating.** 39 queries, 103 impressions. This is the real opportunity set. |
| **Positions 15–30** | **Nearly empty.** 13 queries, 31 impressions. The site has almost no "nearly ranking" middle — it is either top-10 or page nine. That shape is not normal for a mature site and is the clearest signal of a young domain. |
| **Multiple URLs per query** | **Not computable.** No pairing. Structural risk discussed in §10. |
| **Rising impressions** | **Not computable.** No dates, no comparison period. |

### The one derived CTR reading that is informative

42 queries at position ≤15 carry 134 impressions and **0 clicks**. At a 5% CTR that is ~7 expected clicks and the probability of observing zero is about 0.1%; at 3%, about 1.7%.

That looks like a snippet failure. It almost certainly is not. The queries in that band are dominated by conversions Google answers inline — *"what is 200lbs in stones and pounds?"*, *"how tall is 1.95 meters in feet?"*, *"3.6 meters in feet"* — where the SERP itself is the answer. The honest conclusion is not "fix your snippets"; it is **"these rankings cannot convert, so stop counting them as wins."**

---

## 4. Site audit — what is actually wrong

Everything below was read from the current `dist/` build, not assumed.

**Working correctly.** Meta descriptions present on all 301 pages, all within 70–160 characters, no duplicates. No title over 70 characters. Every calculator page has exactly one H1, a canonical tag, and `WebApplication` + `FAQPage` + `BreadcrumbList` schema. Internal links resolve. Sitemap 334 URLs, `/widgets` and `/guides` included.

**Defect 1 — broken strings in the Quick Answer block (2 pages).** `shortLabel()` in `src/components/common/ConversionReference.tsx:16` extracts the parenthetical from a unit label, so `'Year (365 days)'` becomes `365days` and `'Month (30 days)'` becomes `30days`. Rendered output on the live-style build:

- `/calculators/years-to-days-calculator` → *"1 365days = 365 Day. Multiply 365days by 365 to get Day…"*
- `/calculators/months-to-days-calculator` → *"1 30days = 30 Day. Multiply 30days by 30 to get Day…"*

The Quick Answer block is the most snippet-eligible element on a converter page, and it currently reads as nonsense. Two pages, one function, low risk.

**Defect 2 — the heading template.** All 301 calculator pages share the identical H2 skeleton: *What This Calculator Does · How It Works · Example · Formula · Reading the Results · Continue the Workflow · Frequently Asked Questions · Related Calculators*. No heading on any page contains the words people actually search. This is the reason the site's on-page relevance is generic: the structure describes the *tool*, never the *question*.

**Observation — six sitewide footer links.** `src/components/Footer.tsx:22` renders a fixed "Top Tools" list on all 636 pages, including `oz-to-cups-calculator`. Standard footer practice and not harmful, but on a 301-page site the six slots could adapt per category instead of showing a cooking converter on a triangle calculator. Low priority; noted for completeness, not proposed for change now.

---

## 5. Intent clusters

Nine clusters. Four matter.

| Cluster | Queries | Impressions | Share | Weighted position |
| --- | ---: | ---: | ---: | ---: |
| Credit card interest / APR | 108 | 870 | 61.3% | **88.5** |
| Unit conversion | 183 | 274 | 19.3% | 67.0 |
| Other / unclassified | 46 | 71 | 5.0% | 74.6 |
| **Cost / price / fees** | **7** | **62** | **4.4%** | **11.0** |
| Time / hours / dates | 43 | 61 | 4.3% | 73.0 |
| Loans / EMI / mortgage | 12 | 31 | 2.2% | 58.5 |
| Math / geometry / statistics | 17 | 30 | 2.1% | 33.9 |
| Food / cooking / pets | 12 | 14 | 1.0% | 68.4 |
| Health / body | 5 | 7 | 0.5% | 55.7 |

**The credit card cluster is mostly an exclusion — but not entirely, and the exception is the most important finding in this report.** 94 of its 108 queries sit at position 80–100, carrying 820 of its 870 impressions. On the surface this is a page that cannot compete against Bankrate, NerdWallet and MoneySavingExpert, and Google is *testing* it broadly rather than *ranking* it. But three queries in the same cluster sit at the top of page one:

| Query | Impressions | Position |
| --- | ---: | ---: |
| "how much is 26.99 apr on $3,000" | 1 | **4.0** |
| "how much is 26.99 apr on $5000?" | 2 | **4.5** |
| "how much is 26.99 apr on $3000?" | 2 | **5.0** |

Five impressions is noise for any other purpose. As a *direction* it is not, and the pattern recurs across the dataset:

- Query asks for a **result the site can calculate** → position 3–11. ("calculating total cost with recurring service fees" 3.69; "how much is 26.99 apr on $5000" 4.5; "cumulative daily commute mileage over a partial week" 4.73; "pet store dog food cat food discount total cost" 7.22; "how tall is 3.6 meters in feet" 3.0)
- Query asks for an **explanation of a topic** → position 67–89. ("how to figure out credit card interest charges" 89.2; "how do i figure out my interest rate credit card" 92.2)

Note that the first group splits in two. The *lookup* queries ("3.6 meters in feet") rank at 3–10 but earn nothing, because Google answers them on the results page. The *computation* queries rank at 4–11 **and** can produce a click, because Google cannot run a multi-input calculation inline. That second group is the only commercially useful part of the site's rankings today, and it is exactly the group the four cost calculators belong to.

The relationship is a strong tendency, not a law — "calculating internal triangle area ratio from side divisions" sits at 16.14 without asking for either. But the shape is unmistakable.

"how much is 26.99 apr on $5000" → 4.5. "how to figure out credit card interest charges" → 89.2. Same page, same cluster, an 85-position spread determined by whether the searcher wanted a number back or wanted the concept explained. The site ranks when it can be *the thing that computes*, and it disappears when it has to *be the authority on a subject*.

That is the strategic finding, and it is actionable without waiting for authority to accrue.

**The cost/fees cluster is the inverse.** Seven queries, 62 impressions, weighted position **11.0** — an order of magnitude better than anything else. It is small in absolute terms and it is the only cluster where the site is competitive.

**Unit conversion is structurally unwinnable.** 183 queries, 274 impressions, position 67. Even where converters rank (position 9), Google has already answered the query on the SERP. This is 20% of impressions that cannot become traffic regardless of optimisation.

---

## 6. Query-to-page mapping

**Inferred, not reported** — the export carries no query↔page pairing. Rows are matched by intent and slug. Confirm individual rows in the GSC UI before acting.

| Query cluster | Existing URL | Imp | Position | Intent | Content gap | Priority |
| --- | --- | ---: | ---: | --- | --- | --- |
| "calculating total cost with recurring service fees" (29 imp, 3.69) | `/calculators/subscription-total-calculator` | 29 | 3.69 | Compute a total | **No annual-billing input; no service-fee line.** Five monthly slots only. | **P1** |
| "pet store dog food cat food discount total cost calculation" (23, 7.22) | `/calculators/pet-food-calculator` | 23 | 7.22 | Compute a discounted total | **No discount field.** Two inputs: bag price, weeks per bag. | **P1** |
| "cumulative daily commute mileage over a partial week calculation" (11, 4.73) | `/calculators/daily-commute-cost-calculator` | 11 | 4.73 | Compute a partial-period total | **No days-per-week input** — only "work days per month", so a partial week cannot be expressed. | **P1** |
| "ryan earns a 3 percent commission on sales, on top of his base pay…" (6, 9.83) | `/calculators/commission-calculator` | 10 | 10.0 | Compute commission **plus base** | **No base-salary field.** Returns commission and split only. | **P1** |
| Credit card interest / APR — 108 queries, **94 at position 80–100 (820 imp)** but **3 at position 4–5** | `/calculators/credit-card-interest-calculator` | 869 | 88.51 | Understand + compute | Head-term competition; US framing against a 64% UK audience; **no worked-example table for the numeric queries that already rank at 4–5**. | **P2** |
| "what is 200lbs in stones and pounds?" (10, 9.4) | `/calculators/pounds-to-stone-calculator` | 19 | 37.84 | Instant conversion | None — SERP answers it. No click available. | P4 (no action) |
| "10 30 to 4pm is how much hours in decimal" (5, 10.2) | `/calculators/decimal-hours-calculator` | 15 | 58.4 | Compute | Page exists and is correct; the query ranks 10.2 but the page averages 58.4 — worth confirming which URL Google serves. | P3 |
| "figure out credit card interest levittown pa" (4, 29) | `/calculators/credit-card-interest-calculator` | — | 29 | Local/transactional | Geo-modified. Not addressable without location pages, which are out of scope by policy. | none |
| "calculating internal triangle area ratio from side divisions" (7, 16.14) | `/calculators/triangle-calculator` | 11 | 14.91 | Compute | Geometry word problem; page handles the standard triangle solve. | P3 |
| "how to determine ph based off of sample size calculator" (3, 24.33) | `/calculators/ph-calculator` | 3 | 24.33 | Compute | Accidental match — query is about statistical power, not pH. Not a real opportunity. | none |
| 31 converter pages, 288 imp | e.g. `/calculators/gallons-to-liters-calculator` (31, 81.39), `/calculators/mph-to-kph-calculator` (28, 73.25), `/calculators/meters-to-feet-calculator` (27, 63.81) | 288 | 71.0 | Instant conversion | Structural, not content. Do not expand. | P4 |

### Note on the pages Google matched by accident

Three queries reveal the site being found for something it is not about: *"how do i calculate my organic ctr"* (2 imp, position 16), *"17135: how do i calculate my organic ctr"* (2, 16), and *"how to determine ph based off of sample size calculator"* (3, 24.33) which matched `ph-calculator` while asking about statistical power. These are category errors. They do not justify new content, and building for them would be exactly the kind of scaled low-value page the framework prohibits.

---

## 7. The November core update — where I stand, and what I got wrong

The update is real and well-documented: began **10 November 2026, 10:06 US/Pacific (20:06 SAST)**, global, all languages, rollout stated as up to two weeks. As of today the Google Search Status Dashboard lists only the release entry and **no completion entry**, so by Google's own record the rollout is still open.

**Where I was wrong.** In my earlier response I argued the dip "cannot be" the update because a chart row showed impressions before the rollout started. That was one row of a daily chart, and it was too thin to carry the claim. Two better pieces of evidence exist, and I should have used them:

1. **The decay began before the update.** Daily impressions peaked at 9,236 on 3 November, then fell to 7,712 on 4 November and 2,833 on 5 November — six days before the rollout started on the 10th. An effect cannot precede its cause.
2. **Pages that genuinely rank held their positions.** `pet-food-calculator` 7.4 → 7.22 (flat). `subscription-total-calculator` 6.6 → **3.69** (improved). A core update that demotes a site moves the pages it demotes. These did not move.

**Where you are right, and I was too dismissive.** A core update can shrink a page's **query eligibility** — the set of queries it is allowed to appear for — without moving its position on the queries it keeps. That mechanism produces exactly the signature here: impressions collapse while retained positions stay put. The credit-card page's 869 impressions at position 88 is precisely the kind of broad-match eligibility a core update reassesses. I cannot rule it out from this data, and my earlier framing implied I could.

**The honest synthesis:** the primary cause is **new-domain launch-burst decay** — the site went live 30–31 October, the burst peaked around 3 November, and the fall is the normal pattern for a fresh domain being tested and then re-priced. The update is a **plausible secondary contributor** to the broad-match contraction on the one page that was already at position 88, and this data cannot separate the two.

**Why it matters less than it seems.** "The dip was the update" and "the site has a structural problem" are not competing explanations. The 61%-of-impressions-on-one-page-at-position-88 problem, and the 31-converter-pages-at-position-71 problem, exist either way — and neither is fixed by waiting for the rollout to close.

**The test that would settle it.** Track the 15 pages at position ≤30 for 30 days after Google posts a completion entry.

- If they hold within ±1 position, the update did not demote the site and the dip was burst decay.
- If they drop by 2+ positions in aggregate across the cohort, the update demoted the site and I am wrong.

That is falsifiable, and it is the only version of this argument worth having.

**Operational consequence, unchanged:** deploy the pending build (it fixes defects, it is not a reaction to the update), then freeze structural work until the rollout closes plus one week. The changes proposed in §9 are content additions inside existing pages, not structural moves, and are safe to do — but there is no urgency that justifies doing them during an open rollout.

---

## 8. Title and description opportunities

Descriptions are clean: 0 missing, 0 outside 70–160, 0 duplicates. Titles are the weakness.

**Median title is 46 characters; 129 of 301 pages use under 45; the shortest is 33.** The `| Total Calculation` suffix consumes 20 of those characters, leaving about 25 for the phrase that has to rank. Highest-impression examples drawn from the pages that actually receive impressions:

| URL | Current title | Chars | Proposed | Chars |
| --- | --- | ---: | --- | ---: |
| `/calculators/triangle-calculator` | Triangle Calculator \| Total Calculation | 39 | Triangle Calculator - Sides, Angles & Area | 42 |
| `/calculators/room-area-calculator` | Room Area Calculator \| Total Calculation | 40 | Room Area Calculator - Square Feet & Metres | 43 |
| `/calculators/mph-to-kph-calculator` | MPH to KPH Converter \| Total Calculation | 40 | MPH to KPH Converter - mph to km/h Table | 40 |
| `/calculators/commission-calculator` | Sales Commission Calculator \| Total Calculation | 47 | Commission Calculator - Rate, Split & Base Pay | 46 |
| `/calculators/loan-affordability-calculator` | Loan Affordability Calculator \| Total Calculation | 49 | Loan Affordability Calculator - How Much Can I Borrow? | 54 |
| `/calculators/decimal-hours-calculator` | Decimal Hours Converter \| Total Calculation | 43 | Decimal Hours Calculator - Hours and Minutes | 46 |
| `/calculators/pounds-to-stone-calculator` | Pounds to Stone Converter - Stones & Pounds \| Total Calculation | 63 | *(no change — already within limit and specific)* | 63 |
| `/calculators/credit-card-interest-calculator` | Credit Card Interest Calculator - Monthly Cost \| Total Calculation | 66 | *(no change — already specific and within limit)* | 66 |

I would **not** rewrite all 129 at once. Bulk title rewrites on a three-week-old domain, during an open core rollout, with 0 clicks of baseline to measure against, trade a small relevance gain for an unmeasurable and unrecoverable risk. Do the ~12 pages that carry impressions; revisit the rest when there is traffic to measure against.

---

## 9. Proposed content changes — the five that matter

Each addresses a **specific input the query names and the page lacks**. None creates a new URL. None changes structure.

### P1. `subscription-total-calculator` — add annual billing and service fees
- **Evidence:** "calculating total cost with recurring service fees", 29 impressions, position **3.69** — the site's best-ranking query of any size.
- **Problem:** five monthly slots. The page cannot express an annual subscription, and has no line for a recurring service fee, which is the phrase in the query it already ranks for.
- **Proposed:** add a billing-frequency selector per slot (monthly/annual, annual normalised to /12) and an optional recurring service-fee line included in both totals. Add H2 **"How to total recurring service fees"** above the existing FAQ, answering the query in the first two sentences.
- **Expected benefit:** protects and extends the site's single strongest position. Modest traffic; high certainty.

### P2. `pet-food-calculator` — add a discount field
- **Evidence:** "pet store dog food cat food discount total cost calculation", 23 impressions, position **7.22**.
- **Problem:** two inputs (cost per bag, weeks per bag). The query says *discount*; the page has no discount.
- **Proposed:** optional discount % applied to bag price before the weekly/monthly derivation, so the result still reads as cost per week. Add H2 **"Adding a discount to the weekly cost"**.
- **Expected benefit:** closes a literal gap on a position-7 query. Cheapest change on the list.

### P3. `daily-commute-cost-calculator` — add days per week
- **Evidence:** "cumulative daily commute mileage over a partial week calculation", 11 impressions, position **4.73**.
- **Problem:** the input is "work days per month". A *partial week* cannot be expressed, which is exactly the query.
- **Proposed:** replace or supplement with "commute days per week" and derive the monthly figure from weeks per month. Add H2 **"Working out a partial week"**.
- **Expected benefit:** makes the top-ranked result actually answer its best query.

### P4. `commission-calculator` — add base pay
- **Evidence:** "ryan earns a 3 percent commission on sales, on top of his base pay. if ryan sells $30,000 worth of merchandise this month, how much extra will he get", 6 impressions, position **9.83**.
- **Problem:** returns gross commission and a recipient split. There is no base-salary field, so "on top of his base pay" cannot be answered.
- **Proposed:** optional base pay, with total pay = base + commission added as a result. Add H2 **"Commission on top of a base salary"**.
- **Expected benefit:** converts a position-9.8 homework query into a satisfied intent. Note this is a word-problem query — the user is checking an answer, so the value is engagement and dwell, not recurring traffic.

### P5. `credit-card-interest-calculator` — add a worked-example table (not a rewrite)
- **Evidence:** the page ranks at position **4–5** for *"how much is 26.99 apr on $3000/$5000"* while the same page ranks at **89.2** for *"how to figure out credit card interest charges"*. The computation-shaped query wins; the topic-shaped query does not.
- **Problem:** the page has no repeatable artefact for computation queries. Each specific-value query is a one-off impression, and the page never accumulates anything from them.
- **Proposed:** a table of balance × APR → monthly interest, in the page's own currency, covering the bands people actually type (balances 1,000–10,000 against 19.9%, 21.9%, 24.9%, 26.99%, 29.9%), plus an H2 **"Worked examples: what interest costs at different balances and APRs"**. A table, not pages — the per-value programmatic route stays off the table.
- **Expected benefit:** converts a scatter of unrelated one-off numeric queries into a single page element that answers all of them, and reinforces the pattern Google is already rewarding. This is the highest-leverage content change available on the site, and the only one that addresses the 61% of impressions.
- **Caveat:** it will not move the head term from 88 to page one. It harvests the tail of the cluster where the site already wins.

### Not proposed
- Rewriting the credit-card page for the head term. Position 88 against Bankrate and MoneySavingExpert is an authority gap, not a content gap, and a three-week-old site will not close it this quarter by editing H2s.
- Any new converter, locale, or per-value page.
- Expanding the 31 converter pages. They are 20% of impressions that cannot become clicks.

---

## 10. Cannibalisation — what can and cannot be said

**Cannot be measured.** The exports contain no query↔page pairing, so "multiple URLs per query" is not computable. Any claim that specific queries are split between specific URLs would be invented.

**Structural risk that is visible in the URL inventory.** Five bidirectional converter pairs both receive impressions, 131 impressions (9.2%) between them:

| Pair A | Pair B |
| --- | --- |
| `gallons-to-liters-calculator` (31 imp, 81.39) | `liters-to-gallons-calculator` (3 imp, 69.67) |
| `pounds-to-stone-calculator` (19 imp, 37.84) | `stone-to-pounds-calculator` (15 imp, 80.67) |
| `grams-to-ounces-calculator` (9 imp, 68.33) | `ounces-to-grams-calculator` (2 imp, 52.0) |
| `acres-to-square-feet-calculator` (9 imp, 80.89) | `square-feet-to-acres-calculator` (14 imp, 64.5) |
| `feet-to-meters-calculator` (2 imp, 81.0) | `meters-to-feet-calculator` (27 imp, 63.81) |

Direction pairs are not duplicated *content* — each serves a distinct query — so this is not a defect to fix by merging. It is evidence for the §1 conclusion: the site has two near-identical pages per conversion instead of one strong one, and neither ranks.

**Real risk on the finance side.** Six pages target card-and-debt intent: `credit-card-interest-calculator`, `credit-card-payoff-calculator`, `credit-utilization-calculator`, `debt-consolidation-calculator`, `debt-payoff-calculator`, `debt-to-income-calculator`. **Only one of them appears in the export at all** — `credit-card-interest-calculator`, with 869 impressions at position 88.51. The other five received **no impressions whatsoever** in this window. That is the signature of a fragmented cluster where Google has not identified a canonical page for the topic, and it is a reason **not** to add a seventh.

---

## 11. Internal linking

Every calculator page links to 2–4 contextual siblings plus the same six footer links. Anchor text on contextual links carries the full card description, not a phrase — e.g. `Emergency Fund CalculatorBuild savings t…` — because the whole card is inside the `<a>`. That dilutes anchor relevance on every internal link on the site.

Proposed, low-risk:

| Source | Destination | Anchor | Reason |
| --- | --- | --- | --- |
| `credit-card-interest-calculator` | `credit-card-payoff-calculator` | "what a payoff plan costs" | Sends the head-term page's broad traffic to the page that answers the follow-up question. Currently only reachable from the footer. |
| `personal-loan-emi-calculator` | `loan-affordability-calculator` | "how much you can borrow" | `loan-affordability` is one of only two finance pages at position ≤15 (7.4) and gets no contextual links from the loan cluster. |
| `subscription-total-calculator` | `budget-calculator` | "put the total into a monthly budget" | Already linked; strengthen anchor to a phrase rather than the card title. |
| `daily-commute-cost-calculator` | `fuel-cost-calculator` | "fuel cost for a single trip" | Already linked; anchor currently a card title. |
| `commission-calculator` | `freelance-rate-calculator` | "turning commission into a billable rate" | Commission earners' next question. (`self-employment-tax-calculator` does **not** exist — I checked. `freelance-rate-calculator` does.) |

Separately: truncate anchor text to a phrase for all contextual internal links. That is a template change in the related-calculator component, affecting every page — it should wait until the rollout closes.

---

## 12. Prioritised roadmap

| # | Change | Effort | Confidence | When |
| --- | --- | --- | --- | --- |
| 0 | Fix `shortLabel()` → `years-to-days` and `months-to-days` Quick Answer strings | minutes | certain | approve now |
| 1 | Deploy the pending build; resubmit sitemap (334); request indexing for the newest 30 including `/guides` and `/widgets`; run `npm run indexnow` | low | high | on your authorisation |
| 2 | P2 `pet-food` discount field + H2 | low | high | after rollout closes |
| 3 | P4 `commission` base pay + H2 | low | high | after rollout closes |
| 4 | P3 `commute` days-per-week + H2 | low | high | after rollout closes |
| 5 | P5 `credit-card` worked-example table + H2 | medium | medium | after rollout closes |
| 6 | P1 `subscription` annual billing + service fee + H2 | medium | high | after rollout closes |
| 7 | 12 title rewrites on impression-bearing pages | low | medium | after rollout closes |
| 8 | Truncate internal-link anchor text (template-wide) | low | medium | after rollout closes |
| 9 | Re-export GSC with **Page + Query** paired, dated, 28-day window | none (yours) | — | before any of 2–8 is measured |

Nothing in 2–8 is structural, so none of it is blocked by the rollout freeze on indexation and URL work — but none of it is urgent enough to do during an open rollout either.

---

## 13. What I need from you

1. **The export date range.** Without it I cannot state the window, and none of these numbers should be quoted externally until it is known.
2. **A paired export**: GSC → Performance → Pages tab → add a *query* filter, or use the "Query" dimension with the page filter applied, over a 28-day window. That single export replaces every "inferred" label in §6 with fact.
3. **A second dated export** (even 7 days) — that makes "rising impressions" computable, which is currently impossible.
4. **Whether to fix the two broken Quick Answer strings now.** They are unambiguous defects and I can have them in the next commit.

---

*All figures derived from the three supplied CSV exports of 19 November 2026 and the current `dist/` build. Results are estimates from search-console data, not guarantees, and no metric here is a prediction of future traffic.*
