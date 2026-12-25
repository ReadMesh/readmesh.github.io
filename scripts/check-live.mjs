// Checks the DEPLOYED site (not dist/): every sitemap URL answers 200, has one H1, a title, a description, a canonical that
// matches, no noindex, JSON-LD that parses and images that load; unknown URLs return a real 404; external links still work.
// Usage: node scripts/check-live.mjs [https://readmesh.github.io]    Writes a Markdown report to $GITHUB_STEP_SUMMARY and ./seo-report.md.
import { writeFileSync, appendFileSync } from 'node:fs'

const SITE = (process.argv[2] || process.env.SITE_URL || 'https://readmesh.github.io').replace(/\/$/, '')
const external = new Map() // external url -> pages linking to it
const errors = [], warns = []
const err = (m) => errors.push(m), warn = (m) => warns.push(m)
const UA = { 'user-agent': 'ReadMeshSeoCheck/1.0 (+https://github.com/ReadMesh/readmesh.github.io)' }

async function get(url, opt = {}) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), opt.timeout ?? 20000)
  try { return await fetch(url, { headers: UA, redirect: 'follow', signal: c.signal, ...opt }) } finally { clearTimeout(t) }
}
async function pool(items, n, fn) {
  const out = []; let i = 0
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k) } }))
  return out
}
const attr = (tag, name) => tag?.match(new RegExp(`${name}="([^"]*)"`))?.[1]

// 1. sitemap
const smRes = await get(`${SITE}/sitemap.xml`)
if (!smRes.ok) { err(`sitemap.xml: HTTP ${smRes.status}`); finish([]) }
const sm = await smRes.text()
const urls = [...sm.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]*)<\/lastmod>/g)].map((m) => ({ loc: m[1], lastmod: m[2] }))
if (!urls.length) err('sitemap.xml: no URLs found')
const imgs = [...sm.matchAll(/<(?:image:loc|video:thumbnail_loc|video:content_loc)>([^<]+)</g)].map((m) => m[1])

// 2. every page
const rows = await pool(urls, 6, async ({ loc, lastmod }) => {
  const path = loc.replace(SITE, '') || '/'
  try {
    const r = await get(loc)
    if (r.status !== 200) { err(`${path}: HTTP ${r.status}`); return [path, r.status, '', ''] }
    const h = await r.text(), raw = h.replace(/<script[\s\S]*?<\/script>/g, '')
    const title = h.match(/<title>([^<]*)<\/title>/)?.[1] ?? '', desc = attr(h.match(/<meta\s+name="description"[^>]*>/)?.[0], 'content') ?? ''
    const canon = attr(h.match(/<link rel="canonical"[^>]*>/)?.[0], 'href')
    if (!title) err(`${path}: no <title>`); else if (title.length > 70) warn(`${path}: title ${title.length} chars`)
    if (desc.length < 70 || desc.length > 200) err(`${path}: description ${desc.length} chars`)
    if (canon !== loc) err(`${path}: canonical is ${canon}`)
    if (/<meta name="robots" content="[^"]*noindex/.test(h)) err(`${path}: noindex on a sitemap page`)
    const h1 = raw.match(/<h1[\s>]/g)?.length ?? 0; if (h1 !== 1) err(`${path}: ${h1} H1 tags`)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) err(`${path}: bad lastmod "${lastmod}"`)
    for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]) } catch { err(`${path}: invalid JSON-LD`) } }
    for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/ alt="[^"]+"/.test(m[0])) err(`${path}: <img> without alt`)
    for (const m of raw.matchAll(/href="(https?:\/\/[^"#]+)/g)) if (!m[1].startsWith(SITE)) { if (!external.has(m[1])) external.set(m[1], new Set()); external.get(m[1]).add(path) }
    return [path, 200, title.length, desc.length]
  } catch (e) { err(`${path}: ${e.name === 'AbortError' ? 'timed out' : e.message}`); return [path, 'ERR', '', ''] }
})

// 3. media in the sitemap
await pool([...new Set(imgs)], 4, async (u) => { try { const r = await get(u, { method: 'HEAD' }); if (!r.ok) err(`media ${u.replace(SITE, '')}: HTTP ${r.status}`) } catch (e) { err(`media ${u}: ${e.message}`) } })

// 4. site files + a real 404
for (const f of ['robots.txt', 'llms.txt', 'manifest.webmanifest', 'favicon.svg', 'og-image.png', '.well-known/security.txt', 'funding.json']) {
  try { const r = await get(`${SITE}/${f}`, { method: 'HEAD' }); if (!r.ok) err(`/${f}: HTTP ${r.status}`) } catch (e) { err(`/${f}: ${e.message}`) }
}
try { const r = await get(`${SITE}/this-page-should-not-exist-${Date.now()}/`); if (r.status !== 404) err(`unknown URL returned ${r.status}, expected 404`) } catch (e) { err(`404 test: ${e.message}`) }
try { const robots = await (await get(`${SITE}/robots.txt`)).text(); if (!new RegExp(`^Sitemap: ${SITE}/sitemap.xml$`, 'm').test(robots)) err('robots.txt: Sitemap line missing or wrong') } catch { /* reported above */ }

// 5. external links (4xx/5xx are errors; 403/429 and timeouts are warnings because sites block bots)
await pool([...external.keys()], 5, async (u) => {
  try {
    let r = await get(u, { method: 'HEAD', timeout: 15000 }); if (r.status >= 400) r = await get(u, { timeout: 15000 }) // some servers answer HEAD with 404/405/403 but serve GET
    if (r.status === 403 || r.status === 429) warn(`external ${u}: HTTP ${r.status} (may block bots)`)
    else if (r.status >= 400) err(`external ${u}: HTTP ${r.status} (on ${[...external.get(u)].join(', ')})`)
  } catch (e) { warn(`external ${u}: ${e.name === 'AbortError' ? 'timed out' : e.message}`) }
})
finish(rows)

function finish(rows) {
  const md = [`# ReadMesh live SEO check`, `Site: ${SITE}  ·  ${new Date().toISOString()}`, '',
    `**${errors.length} errors, ${warns.length} warnings**, ${rows.length} pages checked, ${external?.size ?? 0} external links.`, '',
    ...(errors.length ? ['## Errors', ...errors.map((e) => `- ${e}`), ''] : []), ...(warns.length ? ['## Warnings', ...warns.map((w) => `- ${w}`), ''] : []),
    ...(rows.length ? ['## Pages', '| Page | HTTP | Title | Description |', '|---|---|---|---|', ...rows.map((r) => `| ${r.join(' | ')} |`)] : [])].join('\n')
  writeFileSync('seo-report.md', md + '\n')
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + '\n')
  console.log(md.split('\n').slice(0, 3 + errors.length + warns.length + 6).join('\n'))
  process.exit(errors.length ? 1 : 0)
}
