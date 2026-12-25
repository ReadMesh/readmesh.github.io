---
name: seo-weekly-report
description: Weekly SEO review for ReadMesh: combines the live check, the GitHub issue from the weekly workflow, and Search Console / GA numbers the user pastes, then writes a dated entry in SEO-LOG.md with the 3 actions for the week. Use for "weekly SEO", "how is SEO going", "what should I do this week".
---

# Weekly SEO report

## Inputs
1. `node scripts/check-live.mjs` (or the `seo-report` artifact from the "Weekly SEO check" workflow, or the open issue labelled `seo`).
2. **Ask the user to paste** (you cannot read these): Search Console Performance (last 28 days: clicks, impressions, CTR, position; top 10 queries; top 10 pages), Pages report counts (indexed / not indexed with reasons), Sitemaps status; GA4 Realtime / Reports: visits by page, source.
3. Last entry in `SEO-LOG.md`, to compare.

## Output (append to `SEO-LOG.md`, newest on top)
```
## YYYY-MM-DD
Live check: N errors / N warnings (list any)
Search Console: clicks X (Δ), impressions Y (Δ), avg position P (Δ), indexed A / not indexed B
Winners: ...   Losers: ...   Queries with impressions but CTR < 2%: ... (rewrite title/description)
Queries at position 8-20: ... (strengthen those pages: expand, add internal links)
Not indexed: page -> reason -> fix
This week's 3 actions (each: file, change, expected effect)
Next review: YYYY-MM-DD
```

## Rules
- Report numbers exactly as given; never invent traffic. Say "no data yet" for a new site and keep the report short.
- Small sites move slowly: judge trends over 4+ weeks, not days. Expect indexing to take days to weeks.
- Actions should be the smallest change that tests an idea (rewrite one title, strengthen one page, add internal links). Record what you changed so the next report can attribute the effect.
- Open a PR for any change; never merge. Analytics numbers come from consent-light data (cookieless hits for visitors who did not accept), so treat them as a lower bound with less detail.
