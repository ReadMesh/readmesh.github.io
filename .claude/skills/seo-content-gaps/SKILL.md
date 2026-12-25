---
name: seo-content-gaps
description: Find keyword and content gaps for ReadMesh and add well-made landing pages (or improve weak ones). Use when asked for new pages, keyword ideas, what to write next, competitor gaps or programmatic SEO.
---

# ReadMesh content gaps

Principle: **a few great pages beat many thin ones.** Do not generate lists of near-duplicate pages ("read PDF together for X"). Add a page only if it has its own search intent and something true and useful to say.

## Workflow
0. Read `docs/seo/product-facts.md` and `docs/seo/keyword-map.csv` first; never contradict the fact sheet.
1. **Inventory:** read `scripts/seo-content.mjs` and `src/guides.json`. List slug, target query, group, word count, inbound links.
2. **Intent map:** for each page write the one query it should win. Flag overlaps.
3. **Research (WebSearch, standard mode first):** for each candidate query look at what ranks: type of page, depth, what it lacks. Candidates: "read pdf with friends online", "co-reading app", "shared annotation pdf free", "online journal club tool", "audiobook club app", "remote classroom reading", "alternatives to ..." and comparison pages (only if fair and factual about competitors' real features; no disparagement, cite nothing you did not check).
4. **Score** each candidate: search intent fit (does ReadMesh genuinely solve it), competition, can we write something better, effort. Pick at most 3.
5. **Draft** with `scripts/guide-kit.mjs` (answer-first template; see `scripts/guides-v2.mjs` and `docs/seo/strategy.md` for ownership and the consolidation plan). Fields: `slug`, `group`, `title` (under 70), `desc` (70-200), `h1`, `lead`, `image` + `imageAlt` (reuse `public/img/*`), `body` with an answer-first intro, steps, limits and honest "good to know", `related` (3), `qa` if useful. Add to `PAGES`; add a card to `src/guides.json` if it is a guide.
6. **Verify:** `npm test && npm run build && npm run check`; read the generated page; confirm it is linked from `/`, a hub page and two related pages.
7. **Improve before adding:** often the best move is rewriting an existing page that is thin. Prefer that.

## Rules
Only describe features that exist (see the features page "Not available yet"). No fake testimonials, numbers or competitor claims. No named organisations as customers. Open a PR; never merge.
