# Scorecard (after this change)

Internal rubric from the brief (100 points per dimension). Scores are the author's, awarded only for what is **implemented and checked in the repository or the built site**. Anything that needs time or a third party (indexing, rankings, backlinks, AI citations, real-user data, a manual accessibility review) is scored low or zero and marked **unverified**. Nothing here is an official search-engine score. The 9/10 target is **not** met today; the table says why.

Evidence date: 2026-12-25. Checks: `npm test` (43 pass), `npm run build`, `npm run check` (32 pages, all gates pass), `scripts/check-live.mjs` (live, before deploy: 0 errors), a real-app flow test in Chrome, Lighthouse lab runs on the local build.

## SEO: 74 / 100
| Criterion | Max | Score | Evidence |
|---|---|---|---|
| Crawlability and indexability | 20 | 19 | 32 pages in sitemap, canonicals, robots, real noindex 404, rooms excluded (`#/s/` fragment, app sets noindex), per-page `lastmod`. -1: Search Console index status unverified. |
| Search intent and canonical ownership | 20 | 15 | Ownership matrix in `keyword-map.csv`; 7 pages rewritten or added with distinct intent. Six older guides still overlap (see consolidation plan); GitHub Pages cannot 301, so they are not merged yet. |
| Content usefulness and originality | 20 | 12 | 7 guides at 680-990 words, homepage about 1,070 words, About and FAQ expanded. About 20 pages are still 140-340 words. |
| Internal linking and architecture | 10 | 8 | Related links, footer, home audience section, breadcrumbs, orphan/weak-link gate. New pages linked from hubs. |
| Metadata and structured data | 10 | 9 | Unique titles and descriptions, OG, Person, Organization, TechArticle, FAQPage, BreadcrumbList; `check` parses all JSON-LD. Rich Results Test not run. |
| Performance and accessibility fundamentals | 10 | 8 | Lab Lighthouse on local build: home 92/100/100/100 (perf, a11y, best practice, SEO), PDF guide 98/100/100/100, OER guide 100/100/100/100; CLS 0. Lab data only; accessibility not manually audited. |
| External authority and measurement readiness | 10 | 3 | Measurement framework and weekly live check exist. No verified Search Console, Bing, or backlink data. |

## GEO: 68 / 100
| Criterion | Max | Score | Evidence |
|---|---|---|---|
| Entity clarity and consistency | 20 | 17 | One fact sheet, About "at a glance", llms.txt facts, home JSON-LD, same name and description everywhere on the site. GitHub About text and README not yet aligned (needs owner action). |
| Verifiable factual accuracy | 20 | 16 | UI labels checked in a real session; limits listed on every guide; claim-blocklist gate. Not independently audited. |
| Extractable, self-contained content | 15 | 11 | Answer-first blocks on 7 guides, definition lists, tables. Older pages lack them. |
| Primary-source references | 15 | 8 | Sources on 7 guides (MDN, W3C, Creative Commons, UNESCO, repositories); 17 older pages have none. |
| Authorship and project credibility | 10 | 8 | Named maintainer, review dates, corrections process, licence and source links. No biography (not approved). |
| Machine-readable documentation | 10 | 8 | llms.txt with facts and limits, sitemap, JSON-LD. No llms-full.txt (decided against: duplicates pages, more to maintain). |
| Independent mentions and AI visibility evidence | 10 | 0 | **Unverified.** Benchmark prepared, not run. No third-party mentions confirmed. |

## AEO: 68 / 100
| Criterion | Max | Score | Evidence |
|---|---|---|---|
| Coverage of real audience questions | 20 | 14 | FAQ has 25 Q and A covering the brief's list; each guide has its own 3-5. |
| Direct-answer quality | 20 | 14 | 40-60 word answers enforced by the build on 7 guides; none on older pages. |
| Practical workflows and comparisons | 15 | 10 | Step lists and honest comparison tables on 7 guides, verified against the UI. |
| Semantic information structure | 15 | 12 | Question H2s, ordered steps, tables with scoped headers, one H1. |
| Accurate structured data | 10 | 8 | FAQPage only where Q and A are visible; no HowTo or Speakable (deliberately). |
| Product facts and limitations | 10 | 9 | Limits section on every guide and on the home page. |
| Answer verification and measurement | 10 | 1 | **Unverified.** `ai-visibility-benchmark.md` ready, not run. |

## Implementation readiness vs observed outcomes
- **Implementation readiness:** high for the seven rewritten or new guides, the home page, About and FAQ; medium for the remaining thin pages.
- **Observed external performance:** none yet. No ranking, traffic, citation or backlink claims are made.

## What would raise the scores
1. Rewrite or merge the six overlapping older guides (+8 SEO, +5 AEO, +4 GEO).
2. Add primary sources and answer-first blocks to the remaining pages (+5 GEO, +4 AEO).
3. Verify indexing in Google Search Console and Bing Webmaster Tools, submit the sitemap, record results (+4 SEO, +2 AEO).
4. Run the AI benchmark, record it, fix wrong facts (+5 AEO, +4 GEO).
5. Earn real third-party mentions (`authority-plan.md`) (+6 SEO, +6 GEO). This takes time and cannot be done by the repository.
6. A manual accessibility review with a screen reader and keyboard (+2 SEO).
