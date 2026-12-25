---
name: seo-schema
description: Add or fix JSON-LD structured data for ReadMesh pages (WebApplication, Organization, VideoObject, BreadcrumbList, WebPage subtypes, FAQPage, HowTo). Use when asked about schema, rich results, structured data or knowledge panel.
---

# ReadMesh structured data

## Where it lives
- Homepage (hand-written in `index.html`): `WebSite`, `WebApplication`, `Organization` (`@id` `https://readmesh.github.io/#organization`), `VideoObject`.
- Every generated page (`page()` in `scripts/build-seo.mjs`): `BreadcrumbList`, `WebPage` (or `AboutPage` / `ContactPage` / `CollectionPage` via `WEBPAGE_TYPE`), `FAQPage` when `faq: true`, `VideoObject` when `video: true`. Pages carry `dateModified` from `scripts/lastmod.json`.

## Rules
1. **Mark up only what is visible on the page.** No invented ratings, reviews, prices, counts or awards. No `aggregateRating`. The app is free: `offers.price 0`.
2. Use the most specific type that is true. `WebApplication` (browser app) for the product, not `MobileApplication`.
3. FAQPage no longer produces Google rich results for most sites; keep it only because it matches visible Q&A and helps other engines and AI. Do not promise rich results.
4. Keep `@id` references consistent (`#organization`). One Organization, defined on the homepage.
5. Dates are ISO 8601. URLs absolute. `inLanguage: "en"`.
6. After a change: `npm run build && npm run check` (check parses every JSON-LD block), then validate a sample in the Rich Results Test and Schema Markup Validator (ask the user, or `curl` the page and inspect the JSON). Report what validated and what you could not run.

## Add a type
Edit the generator, not the output. Add the object in `page()`; add a `WEBPAGE_TYPE` entry for a new subtype; for a one-off, put it in the page's content module. Keep `JSON.stringify` escaping via the `json()` helper (it escapes `<`).
