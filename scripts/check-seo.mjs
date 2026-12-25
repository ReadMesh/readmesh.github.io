// Post-build checks on dist/: raw-HTML SEO content, unique titles/descriptions, canonicals, JSON-LD, sitemap, robots, and broken internal links.
// Usage: npm run build && npm run check            (set SITE_URL to check a different origin's canonicals)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, dirname, relative, posix } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const SITE = process.env.SITE_URL || 'https://readmesh.github.io'
const errors = []
const fail = (m) => errors.push(m)
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p] })
const files = walk(root)
const htmls = files.filter((f) => f.endsWith('.html') && !/google[0-9a-f]+\.html$/.test(f) && !f.endsWith('404.html'))
const route = (f) => '/' + relative(root, f).replace(/index\.html$/, '').replace(/\\/g, '/')
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1]

const titles = new Map(), descs = new Map()
for (const f of htmls) {
  const h = readFileSync(f, 'utf8'), r = route(f)
  const title = h.match(/<title>([^<]*)<\/title>/)?.[1]
  const desc = [...h.matchAll(/<meta\s+name="description"[^>]*>/g)].map((m) => attr(m[0], 'content'))[0]
  const canon = h.match(/<link rel="canonical"[^>]*>/)?.[0]
  if (!title) fail(`${r}: missing <title>`); else { if (title.length > 70) fail(`${r}: title is ${title.length} chars (keep it under 70)`); if (titles.has(title)) fail(`${r}: duplicate title with ${titles.get(title)}`); titles.set(title, r) }
  if (!desc) fail(`${r}: missing meta description`); else { if (desc.length < 70 || desc.length > 200) fail(`${r}: meta description is ${desc.length} chars`); if (descs.has(desc)) fail(`${r}: duplicate description with ${descs.get(desc)}`); descs.set(desc, r) }
  if (!canon) fail(`${r}: missing canonical`); else if (attr(canon, 'href') !== SITE + r) fail(`${r}: canonical ${attr(canon, 'href')} should be ${SITE + r}`)
  const h1s = h.match(/<h1[\s>]/g) ?? []
  if (h1s.length !== 1) fail(`${r}: expected exactly one <h1>, found ${h1s.length}`)
  if (!/<meta name="robots" content="index/.test(h)) fail(`${r}: robots meta must allow indexing`)
  if (!/property="og:title"/.test(h) || !/property="og:image"/.test(h)) fail(`${r}: missing Open Graph tags`)
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); if (!j['@context'] || !j['@type']) fail(`${r}: JSON-LD missing @context/@type`) } catch (e) { fail(`${r}: invalid JSON-LD (${e.message})`) }
  }
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/ alt="[^"]+"/.test(m[0])) fail(`${r}: <img> without alt text`)
  // links and assets
  for (const m of h.matchAll(/(?:href|src)="([^"#]+)(#[^"]*)?"/g)) {
    const u = m[1]
    if (/^(https?:|mailto:|data:|tel:)/.test(u)) { if (u.startsWith(SITE) && !exists(u.slice(SITE.length))) fail(`${r}: broken absolute link ${u}`); continue }
    const target = u.startsWith('/') ? u : posix.join(posix.dirname(r === '/' ? '/x' : r + 'x'), u)
    if (!exists(target)) fail(`${r}: broken link ${u}`)
  }
}
function exists(path) {
  const clean = path.split('#')[0].split('?')[0] || '/'
  const f = join(root, clean)
  return existsSync(f) && (statSync(f).isFile() || existsSync(join(f, 'index.html')))
}

// homepage content must exist in the raw HTML (before any JavaScript runs)
const home = readFileSync(join(root, 'index.html'), 'utf8')
const raw = home.replace(/<script[\s\S]*?<\/script>/g, '')
for (const [what, re] of [['H1 "Read Together. Learn Together."', /<h1>Read Together\. Learn Together\.<\/h1>/], ['H2 "Read, Listen and Learn Together"', /<h2[^>]*>Read, Listen and Learn Together<\/h2>/], ['internal links to guides', /href="\/pdf-reader\/"/], ['link to privacy', /href="\/privacy\/"/]])
  if (!re.test(raw)) fail(`/: raw HTML is missing ${what}`)
if (!/WebSite/.test(home) || !/WebApplication/.test(home)) fail('/: missing WebSite or WebApplication JSON-LD')

// content quality gates (see docs/seo/): claims, freshness, orphans, duplicates, leaks, size
const BAD = [
  [/\b(is|are|being)\s+(fully |completely |totally |100% )?(secure|compliant|anonymous|safe for (kids|children))\b/i, 'unsupported security/compliance/safety claim'],
  [/\b(GDPR|FERPA|HIPAA|COPPA|WCAG|SOC ?2|ISO ?27001)[- ](compliant|certified)/i, 'compliance claim'],
  [/\b(trusted by|used by)\s+(over\s+)?[\d,]+/i, 'unverifiable adoption number'],
  [/\b(testimonial|award-winning|best-in-class|#1\b)/i, 'testimonial or superlative claim'],
]
const texts = new Map(), inbound = new Map(htmls.map((f) => [route(f), 0]))
const today = new Date(Date.now() + 864e5).toISOString().slice(0, 10) // UTC plus one day, so a review dated in a timezone ahead of UTC is not rejected
for (const f of htmls) {
  const h = readFileSync(f, 'utf8'), r = route(f)
  const noScript = h.replace(/<script[\s\S]*?<\/script>/g, '')
  const main = (noScript.match(/<main[\s\S]*<\/main>/) ?? [noScript])[0]
  const plain = main.replace(/<[^>]+>/g, ' ').replace(/&\w+;/g, ' ').replace(/\s+/g, ' ').trim()
  texts.set(r, plain)
  for (const [re, why] of BAD) { const m = plain.match(re); if (m) fail(`${r}: ${why}: "${m[0]}"`) }
  for (const m of plain.matchAll(/\b(prevent|prevents|stop|stops|block|blocks|detect|detects)\s+(all\s+)?(screenshots?|screen recording)/gi)) { // allowed only when negated ("cannot stop screenshots")
    const before = plain.slice(Math.max(0, m.index - 45), m.index).toLowerCase()
    if (!/(cannot|can't|can not|does not|doesn't|do not|never|no website can|no way to|nor|not|unable to|without|\bcan (readmesh|it|we|you|a page|a website|a web page))\s*(\w+\s+){0,3}$/.test(before)) fail(`${r}: screenshot-prevention claim: "${before.slice(-25)}${m[0]}"`)
  }
  if (/\b[A-Za-z0-9]{6}~[A-Za-z0-9]{22}/.test(h)) fail(`${r}: contains something that looks like an invite token`)
  if (/ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[bp]-[A-Za-z0-9-]{10,}/.test(h)) fail(`${r}: contains what looks like a secret`)
  if (h.length > 250000) fail(`${r}: HTML is ${Math.round(h.length / 1024)} KB`)
  const t = h.match(/<time datetime="([^"]+)"/)
  if (t && (!/^\d{4}-\d{2}-\d{2}$/.test(t[1]) || t[1] > today)) fail(`${r}: invalid or future review date ${t[1]}`)
  if (t && !/Maintained by/.test(h)) fail(`${r}: review date without a named maintainer`)
  if (/class="answer"/.test(h)) { const n = h.match(/<p class="answer">([^<]*)</)?.[1]?.trim().split(/\s+/).length ?? 0; if (n < 40 || n > 60) fail(`${r}: direct answer is ${n} words (40-60)`) }
  if (r !== '/') for (const m of main.matchAll(/href="(\/[^"#?]*)/g)) { const to = m[1]; if (to !== r && inbound.has(to)) inbound.set(to, inbound.get(to) + 1) }
}
for (const [r, n] of inbound) if (r !== '/' && n < 2) fail(`${r}: orphan or weakly linked (${n} inbound links from page bodies; need 2)`)
inbound.set('/', 99)
// near-duplicate content: shingle overlap between pages (review any hit by hand; 0.6+ fails, 0.45+ warns)
const shingles = (t) => { const w = t.toLowerCase().split(/\W+/).filter(Boolean), out = new Set(); for (let i = 0; i + 5 <= w.length; i++) out.add(w.slice(i, i + 5).join(' ')); return out }
const sh = [...texts].filter(([r]) => r !== '/').map(([r, t]) => [r, shingles(t)])
for (let i = 0; i < sh.length; i++) for (let j = i + 1; j < sh.length; j++) {
  const [a, A] = sh[i], [b, B] = sh[j]; if (!A.size || !B.size) continue
  let c = 0; for (const x of A) if (B.has(x)) c++
  const sim = c / Math.min(A.size, B.size)
  if (sim >= 0.6) fail(`near-duplicate content: ${a} and ${b} overlap ${(sim * 100).toFixed(0)}%`)
  else if (sim >= 0.45) console.warn(`warning: ${a} and ${b} overlap ${(sim * 100).toFixed(0)}%`)
}

// robots + sitemap
const robots = readFileSync(join(root, 'robots.txt'), 'utf8')
if (!/^Sitemap: .*\/sitemap\.xml$/m.test(robots)) fail('robots.txt: missing Sitemap line')
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt: disallows everything')
const sm = readFileSync(join(root, 'sitemap.xml'), 'utf8')
if (!/^<\?xml/.test(sm) || (sm.match(/<urlset/g) ?? []).length !== 1 || (sm.match(/<url>/g) ?? []).length !== (sm.match(/<\/url>/g) ?? []).length) fail('sitemap.xml: not well-formed')
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
for (const l of locs) if (!l.startsWith(SITE) || !exists(l.slice(SITE.length) || '/')) fail(`sitemap.xml: ${l} does not exist in the build`)
for (const m of sm.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]*)<\/lastmod>/g)) if (!/^\d{4}-\d{2}-\d{2}$/.test(m[2]) || Number.isNaN(Date.parse(m[2]))) fail(`sitemap.xml: ${m[1]} has an invalid lastmod "${m[2]}"`)
if ((sm.match(/<url>/g) ?? []).length !== (sm.match(/<lastmod>/g) ?? []).length) fail('sitemap.xml: every <url> needs a <lastmod>')
for (const m of sm.matchAll(/<(?:image:loc|video:thumbnail_loc|video:content_loc)>([^<]+)</g)) if (!m[1].startsWith(SITE) || !exists(m[1].slice(SITE.length))) fail(`sitemap.xml: media ${m[1]} does not exist in the build`)
if (new Set(locs).size !== locs.length) fail('sitemap.xml: duplicate URLs')
for (const f of htmls) if (!locs.includes(SITE + route(f))) fail(`sitemap.xml: missing ${route(f)}`)
if (!existsSync(join(root, 'llms.txt'))) fail('llms.txt missing')

// 404 page, web manifest, security.txt, icons
const nf = join(root, '404.html')
if (!existsSync(nf)) fail('404.html missing'); else if (!/<meta name="robots" content="noindex/.test(readFileSync(nf, 'utf8'))) fail('404.html must be noindex')
try {
  const mf = JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8'))
  for (const k of ['name', 'short_name', 'start_url', 'icons', 'theme_color']) if (!mf[k]) fail(`manifest.webmanifest: missing ${k}`)
  for (const i of mf.icons ?? []) if (!exists(i.src)) fail(`manifest.webmanifest: icon ${i.src} not found`)
} catch (e) { fail(`manifest.webmanifest: ${e.message}`) }
for (const f of ['apple-touch-icon.png', '.well-known/security.txt', 'og-image.png', 'favicon.svg']) if (!existsSync(join(root, f))) fail(`${f} missing`)
if (!/rel="manifest"/.test(home) || !/rel="apple-touch-icon"/.test(home)) fail('/: missing manifest or apple-touch-icon link')

if (errors.length) { console.error(`SEO check failed (${errors.length}):\n- ` + errors.join('\n- ')); process.exit(1) }
console.log(`SEO check passed: ${htmls.length} pages, ${locs.length} sitemap URLs, unique titles and descriptions, valid JSON-LD, no broken internal links.`)
