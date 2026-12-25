# Baseline audit (before)

Reproduced on 2026-12-25 against https://readmesh.github.io/ (live, before this PR) using `scripts/check-live.mjs`, a word-count/heading/schema script, and the third-party `seo-geo-aeo` skill method. The supplied scores (SEO 8, GEO 6, AEO 5 out of 10) are one auditor's judgement, not an official measure.

## Reproduced facts
| Item | Result |
|---|---|
| Pages in sitemap | 29, all HTTP 200, 0 errors and 0 warnings from `check-live.mjs` |
| Average main-content words | 256 (shortest `/contact/` 143; home 435; none above 500 except `/privacy/` 623 and `/faq/` 475) |
| Titles, descriptions, canonicals | unique and valid |
| Structured data | WebSite, WebApplication, Organization, VideoObject, BreadcrumbList, WebPage subtypes, FAQPage on `/faq/` |
| Question-style H2s | `/faq/` 13 of 13; other pages 0-3 |
| Comparison tables | 0 |
| Direct 40-60 word answers | 0 |
| Named maintainer / visible review date | none / none (dates only in metadata) |
| External source links | 4 pages link out once each |
| Overlapping thin guides | `study-groups`, `study-rooms`, `discussion-rooms`, `read-pdf-together`, `document-review-community`, `classroom-reading` (180-260 words each) |
| Orphans | none (footer links every page); weakly linked: `notes-sharing`, `use-cases/open-source` |
| Unverified | indexing, rankings, backlinks, field Core Web Vitals, Search Console data |

## Scores, same rubric as `audit-after.md`
See `audit-after.md`; the same rubric applied to the old site gives roughly SEO 64, GEO 44, AEO 34 (crawlability, metadata and schema were already strong; content depth, answers, sources and authorship were the gaps). These are estimates by the author of this document, not independently verified.
