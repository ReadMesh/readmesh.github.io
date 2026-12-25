# ReadMesh organic growth strategy

Mission: **Make knowledge a shared experience.** Positioning: **Read deeply. Learn together.** One product, four coherent audience pathways. Not four products.

## Audience pillars and content priority (editorial hypothesis, not market share)
| Pillar | Share of content effort | Who | Entry pages |
|---|---|---|---|
| Education | 30% | Lecturers, libraries, tutoring centres, adult and distance learners | `/study-rooms/`, `/use-cases/education/`, `/classroom-reading/`, `/open-educational-resources/` |
| Book clubs and communities | 25% | Clubs, reading groups, read-alongs | `/book-clubs/`, `/use-cases/book-clubs/`, `/epub-reader/`, `/audiobook-player/` |
| Personal focus | 20% | Independent learners, exam aspirants | `/personal-reading/`, `/pdf-reader/` |
| Professional and research | 15% | Researchers, engineers, trainers, review teams | `/document-review-tool/`, `/use-cases/research/` |
| Family | 10% | Parents and grandparents organising (adult-facing) | `/family-reading/` |

No prospect names, contact details or correspondence appear on the site or in these docs. Interest signals from outreach (academic reading groups, journal clubs, book clubs, open educational content, distance education, libraries, teacher associations, open-source communities) only shaped which intents to write for. India and English-speaking international audiences first; no country-specific doorway pages.

## Page ownership (one canonical page per intent)
Proposed routes from the brief are mapped to existing URLs. New URLs were added only where no existing page owned the intent.

| Proposed | Decision | Owner URL |
|---|---|---|
| Homepage | improved | `/` |
| PDF reader | rewritten | `/pdf-reader/` |
| Study rooms | rewritten | `/study-rooms/` |
| Book clubs | rewritten | `/book-clubs/` |
| `/education/` | not created; existing page owns it | `/use-cases/education/` (plus `/study-rooms/`) |
| `/professional/` | not created; existing pages own it | `/document-review-tool/`, `/use-cases/research/` |
| Personal reading | new (no page owned focused solo reading) | `/personal-reading/` |
| Family reading | new | `/family-reading/` |
| Open educational resources | new | `/open-educational-resources/` |
| Privacy, About, FAQ | improved | `/privacy/`, `/about/`, `/faq/` |

### Overlaps: resolved by differentiation (2026-12-26)
GitHub Pages cannot issue 301 redirects, so instead of merging, each older guide was rewritten around one distinct intent. URLs are kept because they may already have links.
- `/study-rooms/`: set-up and tools for students and lecturers. `/study-groups/`: the weekly routine of a peer group (prepare, Review tab, copy the list). `/classroom-reading/`: a teacher-led lesson flow. `/discussion-rooms/`: facilitating a live discussion.
- `/pdf-reader/`: the full guide with comparison. `/read-pdf-together/`: the 60-second quick start with a troubleshooting table.
- `/document-review-tool/`: private team review and its limits. `/document-review-community/`: open review rounds of public drafts with volunteers.
- `/notes-sharing/`: the four note types and who sees them. `/annotations/` remains the short feature overview.
Still to do: deepen `/annotations/`, `/collaborative-reading/` and the four `/use-cases/` pages so they do not overlap the guides.

## Conversion pathways (existing destinations only)
| Audience | Primary action | Supporting action |
|---|---|---|
| Personal | Start a Reading Room (`/`) | Watch the demo (`/demo/`) |
| Book clubs | Start a Reading Room | Read the book club guide |
| Educators | Read the education use case | Try a session (`/`); questions via GitHub issues |
| Professionals | Read the document review guide and limits | Try a session |
| Families | Read the family guide | Try a session |
No new forms, pilots or sign-ups are offered. A pilot enquiry route should only be added after the owner confirms what is on offer.

## Measurement framework (data not yet collected)
- Google Search Console (verified property): sitemap status, index coverage by page, impressions, clicks, CTR and position by query and page, branded versus non-branded, Core Web Vitals (field).
- Bing Webmaster Tools: add the site, import from Search Console, submit the sitemap. IndexNow runs after deploy.
- Referring domains and independent mentions: log in `authority-plan.md` only once verified.
- AI visibility: `ai-visibility-benchmark.md`, 30-50 fixed questions, run by a person monthly; treat as variable observations.
- GA4 on the home and information pages gives cookieless counts for visitors who have not accepted; treat as a lower bound. No analytics in the app.
- The weekly workflow (`seo-weekly.yml`) checks the live site; `seo-weekly-report` records numbers in `SEO-LOG.md`.

## Performance and accessibility findings
- Lab Lighthouse (local build, 2026-12-25): home performance 92 (LCP 2.4 s, TBT 270 ms), PDF guide 98, OER guide 100; accessibility 100, best practices 100, SEO 100 on all three; CLS 0.
- These are lab results. Field data (INP, real-user LCP) needs Search Console after traffic exists.
- Automated accessibility checks catch only part of the issues. A keyboard and screen-reader review of the reading room and the information pages has not been done; the site makes no accessibility conformance claim.

## Quality gates (`npm run check`)
One H1, unique titles and descriptions, canonicals, valid JSON-LD, broken links, orphan/weak-link pages (fewer than 2 inbound body links), near-duplicate text (60% fails), 40-60 word answer blocks, review dates (valid, not future, with a named maintainer), unsupported-claim blocklist (secure, compliant, anonymous, safe for children, screenshot prevention, adoption numbers, testimonials), invite-token and secret patterns, page size. The unsupported-claims gate is a safety net, not a replacement for review.
