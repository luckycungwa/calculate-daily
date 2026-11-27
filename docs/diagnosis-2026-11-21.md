# Diagnosis — 21 November 2026

Why totalcalculation.com is dark, why AdSense said "low value content", and what
actually has to change. Supersedes the dip analysis in
`docs/query-intelligence-2026-11-19.md`.

Evidence base: the dated 28-day Search Console export of 21 Nov 2026
(`Performance-on-Search-2026-11-21`, 29 Oct – 19 Nov), the local build in
`dist/` (301 calculators), the live site probed on 21 Nov 2026, and the AdSense
rejection notice.

---

## 1. What actually happened, in order

The export is now dated, so this is no longer inference.

| Date | Impressions | Clicks |
|---|---|---|
| 30 Oct | 2 | 0 |
| 31 Oct | 1,401 | 0 |
| 1 Nov | 4,005 | 1 |
| 2 Nov | 6,894 | 2 |
| 3 Nov | **9,236** | 2 |
| 4 Nov | 7,712 | 4 |
| 5 Nov | 2,833 | 2 |
| 6 Nov | 2,927 | 2 |
| 7 Nov | 2,475 | 1 |
| 8 Nov | 2,195 | 0 |
| 9 Nov | 1,648 | 0 |
| **10 Nov** | **116** | **0** |
| 11 Nov | 6 | 0 |
| 12 Nov | 0 | 0 |
| 13–19 Nov | 0–1/day | 0 |

There are two separate events here, and conflating them is what produced the
wrong answer on 19 November.

**Event A — the burst, 31 Oct to 9 Nov.** A brand-new domain received roughly
41,000 impressions in ten days at an average position between 26 and 56, and
earned 12 clicks. That shape (huge impressions, terrible positions, no clicks)
is the pattern of a new domain being *surveyed*, not of a new domain being
*read*. It decayed on its own from 3 Nov onward, and would have decayed anyway.

**Event B — the cliff, 10 November.** Impressions fell from 1,648 to 116 in one
day, then to 6, then to zero. The November 2026 core update began on
**10 November 2026 at 10:06 US/Pacific**. The site has been effectively dark for
nine consecutive days.

I previously argued the dip was only Event A decaying and had nothing to do with
the update. Using the undated export I could not tell the two apart, and I
generalised from Event A. **That conclusion was wrong.** The user's reading —
that the November update caused the current state — is correct for Event B, and
Event B is the event that matters, because it is the one that has not recovered.

One honest qualification: a core update beginning on the same day as a collapse
is strong circumstantial evidence, not proof of causation. The falsification
test is to watch whether impressions return when Google publishes the update's
completion, which has not yet happened as of 21 Nov.

---

## 2. The thing that makes this one problem, not two

AdSense and Google Search are two systems looking at the same pages and reaching
the same conclusion. The number that proves it is the click-through rate.

**41,452 impressions. 14 clicks. 0.034%. Average position 40.46.**

That is 3–9× below what an average position of 40 should produce. But the
damning figure is not the sitewide average — it is the top of the site:

| Pages at average position ≤ 10 | 27 |
|---|---|
| Impressions those pages received | 2,721 |
| Clicks those pages received | **0** |

And the individual cases inside that group:

| Page | Impressions | Avg position | Clicks |
|---|---|---|---|
| `pet-food-calculator` | 1,092 | 7.39 | 0 |
| `freelance-rate-calculator` | 723 | 9.50 | 0 |
| `subscription-total-calculator` | 398 | 6.60 | 0 |
| `recipe-scaling-calculator` | 177 | 7.51 | 0 |
| `work-hours-calculator` | 80 | 9.04 | 0 |
| `parking-cost-calculator` | 62 | 10.00 | 0 |
| `down-payment-savings-calculator` | 44 | 6.20 | 0 |

A result sitting at position 7 for 1,092 impressions and being chosen zero times
is not a copywriting failure. Position 7 earns 3–5% CTR in every published
study; the expected figure is 30–55 clicks. Getting zero, repeatedly, across 27
different pages, means one of two things:

1. Those impressions were never rendered to a person who could have clicked —
   the site was being crawled, compared, and filed, not read; or
2. The listings were rendered but were so obviously low-quality that every
   single user skipped them.

Both readings point to the same conclusion: **the constraint is not the titles,
not the meta descriptions, not the schema, and not the deploy.** It is the
judgement both systems are making about the pages themselves. I verified the
mechanical explanations were absent:

- Live pages return `200`, no `noindex`, correct self-referencing canonicals
  (homepage and three calculator pages probed as Googlebot on 21 Nov).
- `robots.txt` is clean: `Allow: /`, only `/api/` disallowed.
- `ads.txt` is present and correct: `pub-8180440849942257`.
- Meta descriptions exist and are the right length (70–160 chars).
- The sitemap is valid and complete.

Nothing is broken. That is the worst possible news, because it means there is no
switch to flip.

The same pages are what an AdSense reviewer opened. Their rejection criterion —
"substantial unique value… genuine user interest" — is measuring exactly what
the 0.034% CTR measures. One diagnosis, two systems.

---

## 3. What an AdSense reviewer actually saw

Measured across the 301 calculator pages in the current build:

| Measure | Result |
|---|---|
| Distinct H2 heading skeletons | **37** across 301 pages |
| Pages sharing one of the two biggest skeletons | **256 (85%)** |
| Sentence-level duplication across pages | **12.7%** (1,292 duplicate instances) |
| Pages whose body is identical except for the tool name | most of them |
| Median main-body word count | 690 (mean 674) |
| Pages under 600 words | 116 |
| Pages with a data table in the body | **46 of 301** |
| Pages that received a click in 28 days | **11 of 250** |

The word count is not the problem — 690 words per page is respectable. The
problem is that 256 pages are the same page with different nouns:

> What This Calculator Does → How It Works → Example → Formula → Reading the
> Results → Continue the Workflow → Frequently Asked Questions

That skeleton is fine on ten pages. Across 301 it is the definition of a
template applied at scale, and it reads exactly what it is. A reviewer opening
five random calculators sees the same document five times with the numbers
changed. Google's own spam policy on scaled content names this pattern
("scaled content abuse"), and AdSense's "low value content" is the monetisation
side of the same judgement.

The commercial dimension matters too. AdSense does not reject sites for having
few visitors; it rejects them when the pages give a visitor no reason to stay.
The site competes on ~100 commodity conversions — `meters-to-feet`,
`gallons-to-liters`, `cups-to-ml` — where the entire answer is a single number
that Google already prints above the results. Those pages cannot earn a click,
and they cannot support an ad. That is why 239 of 250 pages earned zero.

---

## 4. The three things that are not going to happen

**Black Friday is 27 November 2026 — six days away.** The site is at 0–6
impressions per day and its newest pages have never been indexed. Organic
traffic cannot be manufactured in six days from this position, and the festive
season will not rescue a site that is currently dark. Any plan that depends on
Black Friday traffic this year is not a plan; it is a hope with a date on it.
The festive season is reachable in 2027, from a site that is actually indexed.

**Re-applying to AdSense now will fail again.** The rejection was not for a
missing policy page. The content has not changed since the rejection. Another
review request on the same pages consumes the limited goodwill available and
produces the same answer.

**There is no version of this that is fast.** The site is in an algorithmic
suppression state that started on 10 November. Google has not yet announced the
core update's completion; even after it does, re-evaluation of a suppressed
domain is measured in weeks to months, not days. Any promise of a date is
fiction.

---

## 5. What will actually work

The site is not short of pages. It is short of pages worth indexing. 90 pages
carry 90% of all impressions; 250 carry the rest; 239 of those earned nothing.
The fix is subtraction plus genuine differentiation, not more volume.

### 5.1 Cut to the pages that earn the right to exist

Keep roughly 90–110 pages:

- the 90 pages that carry 90% of impressions (which includes every page that
  ever earned a click),
- the South African calculators, which are the real differentiator (see 5.3),
- a small number of high-intent finance and health calculators that have real
  query demand behind them.

Consolidate the commodity conversions rather than deleting them. There is no
reason for `cups-to-ml`, `liters-to-gallons`, `gallons-to-liters`,
`pints-to-quarts` and `volume-converter` to be five separate documents. Each
parent converter page already renders a full reference table; the per-pair pages
should become anchors and rows on the parent, with 301s from the old URLs.
That is the "ongoing curation and structural maintenance" AdSense asked for,
performed literally: a decision about what the site does not publish.

Deleting pages that already have zero clicks costs nothing. It removes the
evidence the reviewer and the algorithm are reacting to.

### 5.2 Give the surviving pages something a template cannot produce

For each kept page, the differentiator has to be content that only exists here:

- **worked examples with real numbers**, including the failure cases — what
  happens at 0%, at a negative input, at the boundary,
- **the assumptions stated out loud** — what rate, what year, what jurisdiction,
  and what changes the answer,
- **a data table with more than a handful of trivial values** (46 of 301 have
  one today),
- **the question the tool cannot answer**, stated plainly, so the page is
  trusted for what it does not claim.

That is not more words. It is different words, per page, that a machine could
not have generated from the template.

### 5.3 South Africa is the only defensible position, and it is unshipped

This is the most concrete finding of the whole audit.

South Africa currently produces **428 impressions, 0 clicks, average position
40.3** — and the top 1,000 queries contain almost no South African queries at
all. That is not because there is no demand. It is because **four of the five
South African calculators have never been deployed.**

The live site has 326 sitemap URLs. The local build has 334. The eight
differences are:

- `/calculators/south-africa-paye-calculator`
- `/calculators/south-africa-uif-calculator`
- `/calculators/south-africa-transfer-duty-calculator`
- `/calculators/eskom-tariff-calculator`
- `/calculators/percent-change-calculator`
- `/calculators/percent-difference-calculator`
- `/calculators/percent-of-number-calculator`
- `/widgets`

The site's single best differentiator — SARS PAYE, UIF, transfer duty, and an
Eskom tariff calculator, none of which the big international calculator sites
bother to build — has been sitting in an undeployed build. It has never been
crawlable, so it has never ranked, so it explains the 428 impressions and no
clicks exactly.

That is the wedge: not another `kg-to-lbs` page competing with a thousand
others, but the calculators South African searchers cannot find a good version
of anywhere. It is also the one area where the content genuinely cannot be
templated, because the thresholds, rebates and tariff blocks are specific,
verified, and change on a schedule — which gives the site a legitimate reason
to be maintained, which is precisely what AdSense asked for.

---

## 6. Order of work

1. **Deploy the pending build.** It fixes real defects and it is the only way
   the four South African calculators ever enter the index. This must be
   authorised, and it is the highest-value action available today — not because
   of Black Friday, but because indexation has a multi-week lead time and
   nothing else starts until the clock starts.
2. **Cut and consolidate** the page set down to ~100, with redirects. Requires
   approval; it is irreversible in the index.
3. **Rebuild the surviving pages** so each has content that could not have been
   generated from a template. This is the slow part and the part that decides
   the outcome.
4. **Expand South Africa** deliberately: PAYE (with rebates and thresholds),
   UIF, transfer duty, Eskom tariffs, municipal rates, and the fuel/levy
   calculators — each with an effective-date table, because that is content that
   must be maintained and cannot be scraped into existence.
5. **Wait for the core update to complete**, then re-evaluate. Do not request an
   AdSense review before step 3 is finished; the content is the reason for the
   rejection, so the content has to change before the review request is honest.

---

## 7. What I got wrong, plainly

On 19 November I told the user the dip was launch-burst decay and not the
November update. With undated data I could not separate the burst from the
cliff, and I chose the explanation that required no action. The dated export
shows a collapse on the update's first day that has not recovered. The user was
right and I was wrong; the correct reading is in section 1.

I also treated the AdSense rejection and the organic collapse as two problems
with two fixes. They are one problem: 301 templated pages that neither a reviewer
nor a ranking system could find a reason to value. Any plan that fixes one
without the other will fail at both.
