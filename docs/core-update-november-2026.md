# November 2026 Core Update - Verified Facts, and What They Mean for This Site

> **Written:** 2026-11-19
> **Why this file exists:** so that any later explanation of a traffic change is checked against a
> dated record instead of a memory. Google's own guidance asks for exactly this.

## 1. The verified event (not interpretation)

| Fact | Source |
| --- | --- |
| Incident began 2026-11-10 at 10:06 US/Pacific | Google Search Status Dashboard, incident `WLxcJyC6jMWMfryxsKMc` |
| The update was released at 10:07 PST, "applies globally and to all languages", rollout "may take up to 2 weeks to complete" | Same dashboard entry |
| As of 2026-11-19 the dashboard lists **only the release entry** - no "completed" entry has been posted, so by Google's own record the rollout is still open | Same dashboard, fetched 2026-11-19 |
| Google has published no list of affected sites and no checklist of required changes | The dashboard says nothing beyond the two lines above |

In South African time the rollout began at **20:06 on 10 November 2026**; in UTC, 18:06.

Three things follow directly, and they are the reason not to panic:

1. A core update is not a penalty. It reassesses how content is evaluated across the whole
   index; pages move because other pages are judged better, not because a rule was broken.
2. The dashboard confirms the *start*, not the cause of any individual site's movement. Any claim
   that "the core update cost us X clicks" is an inference, not a fact.
3. Google's guidance is to confirm the update has finished and then wait **at least a full week**
   before comparing Search Console periods.

## 2. What the site's own data says

From the 12-day export (`Chart.csv`, 2026-10-29 to 2026-11-10):

- The domain went live around **30-31 October 2026** - the first impressions appear on 30 October.
- Impressions ramped 0 -> 1,401 -> 4,005 -> 6,894 -> 9,236 across 31 Oct to 3 Nov, then 7,712,
  2,833, 2,927, 2,475, 2,195, 1,648, and finally **116** on 10 November.
- Clicks across the whole window: 14.

Two observations that matter more than the headline:

**The final row cannot be the core update.** The update started at 20:06 SAST on 10 November. A
day-bucketed figure for 10 November is almost entirely *before* the update existed. The 116
impressions on that row are either a real decline that began earlier, or - more likely - an
incomplete final day in an export taken on or around 10-11 November. Either way it is not
evidence of a core-update hit, and it should not be used as one.

**The site is 20 days old.** Average position 35.9 across 41,598 impressions, 142 URLs
"Discovered - currently not indexed", 6 "Crawled - currently not indexed", and 16 URLs never
crawled at all (including `/guides`). That is the profile of a new domain mid-ramp, not a domain
that lost established rankings. There was nothing substantial to lose.

## 3. The honest answer to "will our updates improve things?"

The pending changes are **defect fixes**, not ranking tactics:

- unique, keyword-bearing titles and descriptions on every page (0 duplicates, 0 over length)
- an H1 on the homepage that contains the words people search for
- percentage intent split into three pages instead of one 3-in-1 page
- a visible publisher byline and a real review date on every calculator and guide
- source-dated South African tools (SARS, Department of Employment and Labour, Eskom) instead of
  remembered rates

Each removes a reason a page could be held back. None of them creates a ranking. Google states
plainly that improvements can take time and do not guarantee a particular outcome, and that
adding a date or several hundred words does not by itself make a page more useful. Anyone
promising that a content refresh reverses a core update is selling something.

What is measurable and available *now* is **indexation**, not ranking. 334 indexable URLs exist;
a large share of them have never been crawled. No amount of copy improves a page Google has not
fetched.

Realistic expectation: **4-8 weeks after the deploy and the indexing requests**, with new links
or new demand, before click data is meaningful at this site's size. Week-to-week click counts at
14 clicks a month are noise.

## 4. What to do, and in what order

**Do now (these are not "core-update reactions" - they are independently verifiable faults):**

1. **Deploy the pending build.** 8 new indexable pages plus the trust signals. The live build is
   still `030aa14`, which lacks `/disclaimer` and the advertising-cookie disclosure.
2. **Log the deploy date in this file** (see the log at the bottom) so that any later movement can
   be attributed to it or cleared of it.
3. **Attack the indexation backlog**, which is the actual constraint: resubmit the sitemap (334
   URLs), request indexing for the newest 30 URLs including `/guides` and `/widgets`, run
   `npm run indexnow`.
4. **Internal links to the new pages.** The homepage featured block and the `/widgets` page are
   the two places that pass the most equity to the South African tools.

**Do not do yet:**

- Do not restructure the site again mid-rollout. Two large changes inside one rollout make the
  result unattributable, and you will not know which one did what.
- Do not judge performance until Google posts the completion entry **and** a full week has passed
  after it, then compare 28-day windows, not days.
- Do not delete or noindex pages because they "lost traffic" during a rollout. On a 20-day-old
  domain they never had traffic to lose.

**The one thing worth watching that is genuinely diagnostic:** the ratio of *indexed* pages to
*submitted* pages. If that climbs while impressions stay flat, the content is being fetched and
the problem is relevance or authority, not access. If it does not climb, nothing else matters yet.

## 5. What would falsify this read

Recorded in advance, so the explanation cannot be rewritten later:

- If Google posts the completion entry and impressions for pages that were already ranking
  (position 4-30, 108 pages, 12,614 impressions, 0 clicks) fall further, that is a real
  re-evaluation and worth a content audit of those specific pages.
- If `/disclaimer` and the advertising disclosure were absent at review time and AdSense rejects
  on policy, that is a build-deploy problem, not an algorithm problem.
- If indexation climbs for four weeks and clicks stay at zero on pages ranking 4-10, the problem
  is titles and snippets, not access or authority - and that is fixable quickly.

## Decision log

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-11-19 | Build the Eskom tariff calculator from the published 2026/27 booklet rather than from remembered rates | The booklet is the authoritative source; every figure recomputed from the VAT-exclusive column before entering it |
| 2026-11-19 | Deploy the pending build during the rollout rather than waiting for it to finish | The changes fix defects (missing disclaimer, missing ad disclosure, weak H1, bundled percentage intent); they are not a reaction to the update, and holding them back keeps real faults live |
| 2026-11-19 | Freeze structural changes after this deploy until the update completes plus one week | A second large change inside the same rollout makes attribution impossible |
| 2026-11-19 | Judge results on 28-day windows, not daily rows | 14 clicks a month makes daily movement pure noise |
