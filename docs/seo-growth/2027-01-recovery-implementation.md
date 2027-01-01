# January 2027 SEO recovery implementation

**Date:** 2027-01-01  
**Branch:** `seo/positioning-and-topic-hubs-2027`  
**Purpose:** Shift the site from a broad calculator-directory message toward practical task discovery and stronger connections between tools and reviewed guides.

## Search Console baseline supplied for this cycle

The attached Search Console export covers the 28-day reporting window represented by 3–30 December 2026.

| Measure | Export result |
|---|---:|
| Clicks | 1 |
| Impressions | 48 |
| Homepage impressions | 46 |
| Homepage average position | 74.91 |
| Homepage clicks | 0 |
| Flooring calculator clicks | 1 |
| Flooring calculator impressions | 2 |
| Flooring calculator average position | 6 |

The leading query was `total calculator` (7 impressions, average position 80.29). The remaining query set was fragmented, with most terms recording one or two impressions. This is too small a sample to infer stable rankings or forecast traffic. The isolated positions of 1–10 on pages with one or two impressions are discovery signals, not proof of durable top-10 visibility.

**Diagnosis:** the homepage is receiving a small number of impressions for broad, weakly aligned head terms, while individual calculators are being tested for more specific intents. The immediate priority is clearer task-based positioning and better discovery paths into useful calculator clusters, not increasing the raw calculator count.

## Implemented changes

### 1. Homepage positioning and information architecture

- Replaced the generic catalogue-first hero proposition with a practical problem-solving proposition.
- Updated the homepage description to describe the actual jobs the site helps visitors complete.
- Added four task-oriented entry points:
  - Construction and renovation estimates.
  - Money decisions and scenario planning.
  - Maths and study.
  - South African calculations.
- Added direct links to existing calculator URLs only; no new calculator URL or redirect was introduced.
- Added a prominent route to reviewed calculation guides.

### 2. Calculator-to-guide internal linking

- Added `src/data/guideLinks.ts`, a lightweight metadata map of reviewed guides by calculator category.
- Added a contextual “Read the Related Guide” block to calculator information pages.
- Passed the calculator category into the information section so links stay relevant to the current topic.
- Kept guide link metadata separate from the long-form guide registry to avoid importing every guide body into calculator-page JavaScript.
- The links point only to existing guide slugs; no new guide content or indexing claims are introduced.

### 3. Sitewide guide discovery

- Added “Calculation Guides” to the footer navigation.
- Existing header guide navigation remains unchanged.

## SEO and deployment safeguards

- No calculator slug, guide slug, canonical path, sitemap route, robots directive, or host redirect was changed.
- No existing calculator was deleted, consolidated, or noindexed.
- No claims of new ranking, indexing, traffic, or conversion gains are made.
- The changes are on a dedicated branch and should be merged only after the repository CI passes.

## Remaining evidence-led work

The homepage and internal discovery improvements do not resolve historical content differentiation concerns by themselves. The next audit must compare current calculator copy at sentence and section level, review actual page usefulness and formula accuracy, and prioritize the pages with measurable impressions, external links, or strong task-specific intent. Avoid blanket word-count targets and avoid rewriting every calculator with a common template.

After deployment, compare a fresh 28-day Search Console window against this baseline, segmented by page and query. Watch homepage query mix, impressions/clicks for the construction and finance clusters, guide impressions, and clicks on pages that previously received only isolated impressions. Use a sufficiently large sample before interpreting average position changes.
