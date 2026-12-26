// Generates the static, crawlable side of the site from scripts/seo-content.mjs and src/guides.json:
//   public/<slug>/index.html, public/pages.css, public/sitemap.xml, public/robots.txt, public/llms.txt,
//   and the static homepage block inside index.html (between the seo:static markers).
// Run with `npm run seo` (it also runs automatically before `npm run build`).
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { SITE, NAV, PAGES, VIDEO } from './seo-content.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pub = join(root, 'public')
const guides = JSON.parse(readFileSync(join(root, 'src/guides.json'), 'utf8'))
const HOME = JSON.parse(readFileSync(join(root, 'src/homeContent.json'), 'utf8'))
const M = SITE.maintainer
const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const today = new Date().toISOString().slice(0, 10)
// Per-page lastmod: a page's date only moves when its generated content changes (scripts/lastmod.json, commit it).
const lmFile = join(root, 'scripts', 'lastmod.json')
const lastmod = existsSync(lmFile) ? JSON.parse(readFileSync(lmFile, 'utf8')) : {}
const seen = new Set()
const stamp = (key, content) => {
  const h = createHash('sha1').update(content).digest('hex').slice(0, 12)
  if (lastmod[key]?.h !== h) lastmod[key] = { h, d: today }
  seen.add(key)
  return lastmod[key].d
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c')

/** width/height of a JPEG, so <img> reserves its space (no layout shift). */
function jpegSize(file) {
  const b = readFileSync(file)
  for (let i = 2; i < b.length;) {
    if (b[i] !== 0xff) { i++; continue }
    const m = b[i + 1]
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }
    i += 2 + b.readUInt16BE(i + 2)
  }
  throw new Error('bad jpeg ' + file)
}

const ORG_ID = SITE.url + '/#organization'
const PERSON_ID = SITE.url + '/#maintainer'
const person = { '@type': 'Person', '@id': PERSON_ID, name: M.name, jobTitle: M.role, url: SITE.url + '/about/#maintainer', worksFor: { '@id': ORG_ID } }
const OG = { url: SITE.url + '/og-image.png', w: 1200, h: 630, alt: 'ReadMesh: Read Together. Learn Together.' }
const WEBPAGE_TYPE = { about: 'AboutPage', contact: 'ContactPage', 'use-cases': 'CollectionPage', features: 'CollectionPage' }
const byslug = Object.fromEntries(PAGES.map((p) => [p.slug, p]))
const label = (slug) => guides.find((g) => g.slug === slug)?.name ?? byslug[slug]?.short ?? byslug[slug]?.h1 ?? slug
const url = (slug) => `${SITE.url}/${slug}/`

const footer = () => `<footer class="site">
<div class="cols">
<div><h2>Use cases</h2><ul>${PAGES.filter((p) => p.group === 'usecase').map((p) => `<li><a href="/${p.slug}/">${esc(p.short)}</a></li>`).join('')}<li><a href="/demo/">Demo video</a></li></ul></div>
<div><h2>Guides</h2><ul>${guides.map((g) => `<li><a href="/${g.slug}/">${esc(g.name)}</a></li>`).join('')}</ul></div>
<div><h2>ReadMesh</h2><ul>${PAGES.filter((p) => p.group === 'site').map((p) => `<li><a href="/${p.slug}/">${esc(p.h1.replace(/^About ReadMesh$/, 'About').replace(/^Contact ReadMesh$/, 'Contact'))}</a></li>`).join('')}<li><a href="/">Open the app</a></li><li><a href="${SITE.repo}" rel="noopener">Source code</a></li></ul></div>
</div>
<p class="fine">${esc(SITE.name)}: ${esc(SITE.category.toLowerCase())}. ${esc(SITE.tagline)} No accounts. No tracking in reading rooms. The home page and these information pages count visits with Google Analytics, without cookies unless you accept (<a href="/privacy/#analytics" data-analytics-choice>change your choice</a>).</p>
</footer>`

function page(p, modified) {
  const u = url(p.slug)
  const crumbs = [['ReadMesh', SITE.url + '/'], ...(p.group === 'usecase' ? [['Use cases', SITE.url + '/use-cases/']] : []), [p.h1, u]]
  const ld = [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    { '@context': 'https://schema.org', '@type': p.article ? 'TechArticle' : (WEBPAGE_TYPE[p.slug] ?? 'WebPage'), ...(p.article ? { headline: p.h1, author: { '@id': PERSON_ID }, mainEntityOfPage: u } : { name: p.title }), url: u, description: p.desc, inLanguage: 'en', dateModified: p.reviewed || modified || undefined, primaryImageOfPage: { '@type': 'ImageObject', url: p.image ? `${SITE.url}/img/${p.image}.jpg` : OG.url }, isPartOf: { '@type': 'WebSite', name: SITE.name, url: SITE.url + '/' }, publisher: { '@id': ORG_ID } }]
  if (p.slug === 'about') ld.push({ '@context': 'https://schema.org', ...person }, { '@context': 'https://schema.org', '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.url + '/', slogan: SITE.mission, founder: { '@id': PERSON_ID }, sameAs: [SITE.repo, SITE.instagram] })
  if (p.gqa?.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.gqa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  if (p.faq) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  const vid = `<figure class="demo"><video controls preload="none" playsinline width="720" height="720" poster="${VIDEO.poster}" aria-label="${esc(VIDEO.name)}"><source src="${VIDEO.file}" type="video/mp4" />Your browser cannot play this video. <a href="${VIDEO.file}">Download the ${esc(VIDEO.name)} (MP4, ${VIDEO.duration} seconds)</a>.</video><figcaption>${esc(VIDEO.name)} (${VIDEO.duration} seconds)</figcaption></figure>`
  if (p.video) ld.push({ '@context': 'https://schema.org', '@type': 'VideoObject', name: VIDEO.name, description: VIDEO.description, thumbnailUrl: SITE.url + VIDEO.poster, uploadDate: VIDEO.uploadDate, duration: VIDEO.iso, contentUrl: SITE.url + VIDEO.file, inLanguage: 'en', isAccessibleForFree: true })
  let figure = ''
  if (p.image) {
    const f = join(pub, 'img', p.image + '.jpg')
    const { w, h } = jpegSize(f)
    figure = `<figure><img src="/img/${p.image}.jpg" width="${w}" height="${h}" alt="${esc(p.imageAlt)}" fetchpriority="high" decoding="async" /><figcaption>${esc(p.imageAlt)}</figcaption></figure>`
  }
  const body = p.faq ? p.qa.map(([q, a]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>`).join('\n') + '<p>More: <a href="/privacy/">privacy</a>, <a href="/features/">features</a>, <a href="/how-it-works/">how it works</a>.</p>' : p.body
  const related = p.related?.length ? `<aside class="related" aria-labelledby="rel"><h2 id="rel">Keep exploring</h2><ul>${p.related.map((s) => `<li><a href="/${s}/">${esc(label(s))}</a></li>`).join('')}</ul></aside>` : ''
  const nav = NAV.map(([h, t]) => `<a href="${h}"${h === `/${p.slug}/` ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}" />
<link rel="canonical" href="${u}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="theme-color" content="#241B3D" />
<meta name="author" content="${SITE.name}" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/manifest.webmanifest" />
<link rel="stylesheet" href="/pages.css" />
<meta property="og:type" content="article" />
<meta property="og:locale" content="en_US" />
<meta property="og:site_name" content="${SITE.name}" />
<meta property="article:modified_time" content="${p.reviewed || modified}" />
<meta property="og:title" content="${esc(p.title)}" />
<meta property="og:description" content="${esc(p.desc)}" />
<meta property="og:url" content="${u}" />
<meta property="og:image" content="${OG.url}" />
<meta property="og:image:width" content="${OG.w}" />
<meta property="og:image:height" content="${OG.h}" />
<meta property="og:image:alt" content="${esc(OG.alt)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(p.title)}" />
<meta name="twitter:description" content="${esc(p.desc)}" />
<meta name="twitter:image" content="${OG.url}" />
<meta name="twitter:image:alt" content="${esc(OG.alt)}" />
${ld.map((x) => `<script type="application/ld+json">${json(x)}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><a class="brand" href="/">${SITE.name}</a><nav aria-label="Main">${nav}</nav></header>
<main id="main">
<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">ReadMesh</a></li>${p.group === 'usecase' ? '<li><a href="/use-cases/">Use cases</a></li>' : ''}<li aria-current="page">${esc(p.h1)}</li></ol></nav>
<h1>${esc(p.h1)}</h1>
<p class="lead">${esc(p.lead)}</p>
${p.reviewed ? `<p class="byline">Maintained by <a href="/about/#maintainer">${esc(M.name)}</a>, founder of ReadMesh. Last reviewed <time datetime="${p.reviewed}">${fmtDate(p.reviewed)}</time>. <a href="/about/#corrections">How we keep this accurate</a>.</p>` : ''}
${p.video && p.slug === 'demo' ? vid : ''}
${figure}
${body}${p.video && p.slug !== 'demo' ? '<h2>Watch the demo</h2>' + vid : ''}
${related}
<p class="cta"><a class="btn" href="/">Start a Reading Room</a> <a class="btn ghost" href="/features/">See all features</a></p>
</main>
${footer()}
<script src="/analytics.js" defer></script>
</body>
</html>
`
}

function notFound() {
  const links = ['/features/', '/use-cases/', '/demo/', '/how-it-works/', '/faq/', '/privacy/']
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Page not found | ${SITE.name}</title>
<meta name="robots" content="noindex, follow" />
<meta name="theme-color" content="#241B3D" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="stylesheet" href="/pages.css" />
</head>
<body>
<header class="site"><a class="brand" href="/">${SITE.name}</a></header>
<main id="main">
<h1>This page does not exist</h1>
<p class="lead">The link may be old or mistyped. If someone sent you an invite link, ask them to send it again.</p>
<ul>${links.map((l) => `<li><a href="${l}">${esc(label(l.replace(/^\/|\/$/g, '')))}</a></li>`).join('')}</ul>
<p class="cta"><a class="btn" href="/">Start a Reading Room</a></p>
</main>
<script src="/analytics.js" defer></script>
</body>
</html>
`
}

// 1. pages (remove stale generated folders first)
const keep = new Set(PAGES.map((p) => p.slug))
const generated = join(root, 'scripts', '.generated.json')
if (existsSync(generated)) for (const s of JSON.parse(readFileSync(generated, 'utf8'))) if (!keep.has(s)) rmSync(join(pub, s), { recursive: true, force: true })
const modified = {}
for (const p of PAGES) { modified[p.slug] = stamp(p.slug, page(p, '')); mkdirSync(join(pub, p.slug), { recursive: true }); writeFileSync(join(pub, p.slug, 'index.html'), page(p, modified[p.slug])) }
writeFileSync(generated, JSON.stringify([...keep]))

// 2. css
writeFileSync(join(pub, 'pages.css'), `*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:#faf9fc;color:#241b3d;font:17px/1.65 Georgia,"Times New Roman",serif}
.skip{position:absolute;left:-999px;top:0;background:#241b3d;color:#fff;padding:8px 14px;z-index:9}.skip:focus{left:8px;top:8px}
header.site{display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center;padding:12px 24px;border-bottom:1px solid #e3deee;background:#fff}
.brand{font:700 20px/1 system-ui,sans-serif;color:#241b3d;text-decoration:none}
header.site nav{display:flex;flex-wrap:wrap;gap:4px 18px;font:15px system-ui,sans-serif}header.site nav a{color:#4a3f6b;text-decoration:none;padding:8px 0}header.site nav a:hover,header.site nav a[aria-current]{color:#9b2c55;text-decoration:underline}
main{max-width:46rem;margin:0 auto;padding:22px 24px 56px}h1{font-size:2.2rem;line-height:1.2;margin:.3em 0 .3em}h2{font-size:1.35rem;margin:1.7em 0 .4em}
.lead{font-size:1.25rem;color:#4a3f6b}a{color:#9b2c55}li{margin:.35em 0}
.crumbs ol{list-style:none;display:flex;gap:8px;padding:0;margin:0;font:14px system-ui,sans-serif;color:#6b6283}.crumbs li{margin:0}.crumbs li+li::before{content:"/";margin-right:8px}.crumbs a{color:#6b6283}
figure{margin:1.6em 0}figure img{display:block;width:100%;height:auto;border:1px solid #e3deee;border-radius:12px;box-shadow:0 8px 24px #241b3d1a}figcaption{font:13.5px system-ui,sans-serif;color:#6b6283;margin-top:8px}
ul.check{list-style:none;padding-left:0}ul.check li{padding-left:1.6em;position:relative}ul.check li::before{content:"\\2713";position:absolute;left:0;color:#1a7f4b;font-weight:700}
ul.soon{padding-left:1.2em}ul.soon li{color:#4a3f6b}
.related{margin-top:2.4em;padding-top:1em;border-top:1px solid #e3deee}.related h2{margin-top:.4em;font-size:1.1rem}.related ul{display:flex;flex-wrap:wrap;gap:6px 20px;padding:0;list-style:none}
.cta{margin-top:2.2em;display:flex;flex-wrap:wrap;gap:12px}.btn{display:inline-block;background:#9b2c55;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none;font:600 16px system-ui,sans-serif}.btn:hover{background:#7d2244}.btn.ghost{background:transparent;color:#9b2c55;border:1px solid #9b2c55}
footer.site{border-top:1px solid #e3deee;padding:26px 24px;color:#6b6283;font:14.5px system-ui,sans-serif;background:#fff}footer.site .cols{max-width:46rem;margin:0 auto;display:flex;flex-wrap:wrap;gap:20px 56px}footer.site h2{font-size:14px;margin:0 0 6px;color:#241b3d}footer.site ul{list-style:none;margin:0;padding:0}footer.site li{margin:2px 0}footer.site a{color:#4a3f6b;display:inline-block;padding:3px 0}.fine{max-width:46rem;margin:18px auto 0;font-size:13px}
h3{font-size:1.1rem;margin:1.2em 0 .3em}.answer{font-size:1.1rem;border-left:4px solid #9b2c55;padding:.4em 1em;background:#f3eef8;margin:.8em 0}.byline{font:14px system-ui,sans-serif;color:#6b6283;margin:.2em 0 1em}.byline a{color:#6b6283}
.tablewrap{overflow-x:auto;margin:1em 0}table{border-collapse:collapse;width:100%;font:14.5px/1.45 system-ui,sans-serif}th,td{border:1px solid #d9d3e8;padding:8px 10px;text-align:left;vertical-align:top}thead th{background:#f3eef8}tbody th{font-weight:600}
dl.facts{display:grid;grid-template-columns:max-content 1fr;gap:6px 18px;font:15.5px/1.5 system-ui,sans-serif}dl.facts dt{font-weight:600}dl.facts dd{margin:0}ul.sources{font:15px/1.5 system-ui,sans-serif}
code{font:.9em ui-monospace,monospace;background:#efeaf7;padding:1px 5px;border-radius:4px}
figure.demo{margin:1.4rem 0}figure.demo video{display:block;width:100%;max-width:560px;height:auto;aspect-ratio:1/1;margin:0 auto;background:#241b3d;border-radius:12px}figure.demo figcaption{text-align:center}ul.usecases{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}ul.usecases a{display:block;height:100%;padding:14px 16px;border:1px solid #d9d3e8;border-radius:12px;background:#fff;text-decoration:none;color:inherit}ul.usecases a:hover{border-color:#9b2c55}ul.usecases b{display:block;color:#241b3d;margin-bottom:3px}
@media (prefers-color-scheme:dark){.answer,thead th{background:#241b3d}th,td{border-color:#2e2740}.byline,.byline a{color:#9d93b8}body{background:#17121f;color:#ece8f5}header.site,footer.site{background:#1e1829;border-color:#2e2740}.brand,footer.site h2{color:#ece8f5}header.site nav a,footer.site a{color:#bdb3d6}.lead,ul.soon li{color:#bdb3d6}a{color:#f08bb0}figure img{border-color:#2e2740;box-shadow:none}.related{border-color:#2e2740}code{background:#2a2238}.btn{background:#c24274}.btn.ghost{background:transparent;color:#f08bb0;border-color:#f08bb0}.crumbs ol,.crumbs a,figcaption,.fine{color:#9d93b8}}
`)

writeFileSync(join(pub, 'consent.css'), `#rm-consent{position:fixed;left:12px;right:12px;bottom:12px;max-width:38rem;margin:0 auto;z-index:50;background:#fff;color:#241b3d;border:1px solid #cfc7e2;border-radius:12px;padding:14px 16px;box-shadow:0 8px 30px rgba(36,27,61,.18);font:14.5px/1.5 system-ui,sans-serif}#rm-consent p{margin:0 0 12px}#rm-consent div{display:flex;gap:10px;justify-content:flex-end}#rm-consent button{font:600 14.5px system-ui,sans-serif;padding:9px 18px;min-height:40px;border-radius:8px;border:1px solid #9b2c55;background:#fff;color:#9b2c55;cursor:pointer}#rm-consent button[data-v=granted]{background:#9b2c55;color:#fff}#rm-consent button:focus-visible{outline:3px solid #241b3d;outline-offset:2px}
@media (prefers-color-scheme:dark){#rm-consent{background:#1e1829;color:#ece8f5;border-color:#2e2740}#rm-consent button{background:#1e1829;color:#f0b7cb;border-color:#f0b7cb}#rm-consent button[data-v=granted]{background:#f0b7cb;color:#17121f}}\n`)

// 4. llms.txt
writeFileSync(join(pub, 'llms.txt'), `# ${SITE.name}

> ${SITE.name} (product: ${SITE.product}) is a free ${SITE.category.toLowerCase()} for reading PDFs and EPUBs and listening to audiobooks together, at the same moment, with other people. One person hosts a room and shares a link; everyone reads or listens together, marks passages and replies in the margin. There are no accounts and no analytics inside the app (the home page and information pages count visits with Google Analytics in a cookieless mode unless you accept, and you can decline), and no ${SITE.name} server stores files, notes or reading activity: the file travels directly from the host's browser to each guest's browser over an encrypted WebRTC peer-to-peer connection.

Important limits: the host's browser is the room, so the host must keep the tab open and the room ends when the host leaves. Peers find each other through public signaling relays and STUN servers, which can see connection metadata such as IP addresses but never contents. The optional AI Assistant (PDF and EPUB only) sends the current page's text to the provider the user chose (Anthropic with their own key, or a local Ollama). The optional Call tab uses Jitsi, so audio and video are not peer-to-peer. Files are limited to 100 MB.

## Facts

- Mission: ${SITE.mission}
- Licence: MIT (${SITE.license}). Source: ${SITE.repo}. Version: ${SITE.version}.
- Maintained by ${M.name}, founder of ReadMesh (an open source project, not a registered company).
- Formats: PDF, EPUB and audio (MP3, M4A, M4B, AAC, OGG, Opus, WAV, FLAC), up to 100 MB, as far as the browser supports them.
- Not available: screenshot prevention, accounts, class rosters, LMS or single sign-on integration, focus timers, personal libraries, hardware. No accessibility audit has been done.
- ReadMesh is not affiliated with or endorsed by any educational repository or government platform mentioned on its pages.

## Product

- [Open the app](${SITE.url}/): start a Reading Room or join one with an invite link.
${PAGES.filter((p) => p.group === 'site').map((p) => `- [${p.h1}](${url(p.slug)}): ${p.lead}`).join('\n')}

## Use cases

${PAGES.filter((p) => p.group === 'usecase').map((p) => `- [${p.short}](${url(p.slug)}): ${p.lead}`).join('\n')}

## Guides

${guides.map((g) => `- [${g.name}](${url(g.slug)}): ${g.blurb}`).join('\n')}

## Optional

- [Source code](${SITE.repo}): the open source repository.
- [Instagram](${SITE.instagram}): updates and short clips (@read_mesh).
`)

// 5. static homepage block in index.html
const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('')
const homeSections = `<section class="learn" aria-labelledby="what">
        <h2 id="what">${esc(HOME.what.h)}</h2>
        <p class="explain">${esc(HOME.what.p)}</p>
        <h2>${esc(HOME.how.h)}</h2>
        <ol class="explain">${li(HOME.how.steps)}</ol>
        <h2>${esc(HOME.formats.h)}</h2>
        <p class="explain">${esc(HOME.formats.p)}</p>
        <h2>${esc(HOME.can.h)}</h2>
        <ul class="explain">${li(HOME.can.items)}</ul>
        <h2>${esc(HOME.audiences.h)}</h2>
        <ul class="ways">${HOME.audiences.items.map((a) => `<li><a href="${a.href}"><b>${esc(a.name)}</b><span>${esc(a.text)}</span></a></li>`).join('')}</ul>
        <h2>${esc(HOME.privacy.h)}</h2>
        <p class="explain">${esc(HOME.privacy.p)} <a href="/privacy/">${esc(HOME.privacy.link)}</a>.</p>
        <h2>${esc(HOME.open.h)}</h2>
        <p class="explain">${esc(HOME.open.p)} <a href="${SITE.repo}" rel="noopener">Source code</a> · <a href="${SITE.license}" rel="noopener">MIT licence</a> · <a href="/about/">About</a></p>
        <h2>${esc(HOME.limits.h)}</h2>
        <ul class="explain">${li(HOME.limits.items)}</ul>
        <h2>${esc(HOME.faq.h)}</h2>
        ${HOME.faq.qa.map(([q, a]) => `<h3>${esc(q)}</h3><p class="explain">${esc(a)}</p>`).join('')}
        <p class="explain credit">${esc(HOME.credit)}</p>
      </section>`
const home = `<!--seo:static-->
    <main class="home">
      <header class="home-bar"><span class="brand"><b>${SITE.name}</b></span></header>
      <section class="hero"><div class="hero-copy">
        <h1>${esc(HOME.h1)}</h1>
        <p class="lead">${esc(HOME.lead)}</p>
        <p><a href="#explore">Explore ReadMesh</a></p>
      </div></section>
      <section class="explore" id="explore" aria-labelledby="ways">
        <h2 id="ways">Read, Listen and Learn Together</h2>
        <ul class="ways">${guides.map((g) => `<li><a href="/${g.slug}/"><b>${esc(g.name)}</b><span>${esc(g.blurb)}</span></a></li>`).join('')}</ul>
        <h2>Built for the way you learn together</h2>
        <ul class="ways">${PAGES.filter((p) => p.group === 'usecase').map((p) => `<li><a href="/${p.slug}/"><b>${esc(p.short)}</b><span>${esc(p.lead)}</span></a></li>`).join('')}</ul>
        <p><a href="/demo/">Watch the demo video</a> or see all <a href="/use-cases/">use cases</a>.</p>
      </section>
      ${homeSections}
      <footer class="home-foot"><nav aria-label="Learn more"><a href="/features/">Features</a><a href="/how-it-works/">How it works</a><a href="/privacy/">Privacy</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/faq/">FAQ</a><a href="${SITE.repo}" rel="noopener">Source code</a><a href="${SITE.instagram}" rel="noopener">Instagram</a><a href="/privacy/#analytics" data-analytics-choice>Analytics choice</a></nav></footer>
    </main>
    <!--/seo:static-->`
const homeDate = stamp('/', home)
const idx = join(root, 'index.html')
let html = readFileSync(idx, 'utf8')
if (/<!--seo:static-->[\s\S]*?<!--\/seo:static-->/.test(html)) html = html.replace(/<!--seo:static-->[\s\S]*?<!--\/seo:static-->/, () => home)
else html = html.replace('<div id="root"></div>', () => `<div id="root">\n    ${home}\n    </div>`)
html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(HOME.title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*"/, (_, a) => `${a}${esc(HOME.description)}"`)
  .replace(/(<meta property="og:title" content=")[^"]*"/, (_, a) => `${a}${esc(HOME.title)}"`)
  .replace(/(<meta property="og:description" content=")[^"]*"/, (_, a) => `${a}${esc(HOME.description)}"`)
  .replace(/(<meta name="twitter:title" content=")[^"]*"/, (_, a) => `${a}${esc(HOME.title)}"`)
  .replace(/(<meta name="twitter:description" content=")[^"]*"/, (_, a) => `${a}${esc(HOME.description)}"`)
writeFileSync(idx, html)

// 6. sitemap + robots (last, so each URL's lastmod reflects its generated content)
const urls = [['/', '1.0', homeDate], ...PAGES.map((p) => [`/${p.slug}/`, p.group === 'guide' || p.group === 'usecase' || p.slug === 'use-cases' || p.slug === 'demo' ? '0.8' : '0.7', modified[p.slug]])]
const imgs = (u, slug) => { const p = byslug[slug]; const list = []; if (u === '/') list.push([OG.url, OG.alt]); if (p?.image) list.push([`${SITE.url}/img/${p.image}.jpg`, p.imageAlt]); return list.map(([l, t]) => `<image:image><image:loc>${l}</image:loc><image:title>${esc(t)}</image:title></image:image>`).join('') }
const vids = (u) => u === '/demo/' ? `<video:video><video:thumbnail_loc>${SITE.url}${VIDEO.poster}</video:thumbnail_loc><video:title>${esc(VIDEO.name)}</video:title><video:description>${esc(VIDEO.description)}</video:description><video:content_loc>${SITE.url}${VIDEO.file}</video:content_loc><video:duration>${VIDEO.duration}</video:duration><video:publication_date>${VIDEO.uploadDate}</video:publication_date><video:family_friendly>yes</video:family_friendly></video:video>` : ''
writeFileSync(join(pub, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls.map(([u, pr, d]) => `  <url><loc>${SITE.url}${u}</loc><lastmod>${d}</lastmod><priority>${pr}</priority>${imgs(u, u.replace(/^\/|\/$/g, ''))}${vids(u)}</url>`).join('\n')}\n</urlset>\n`)
writeFileSync(join(pub, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`)

// 7. 404 page (GitHub Pages serves /404.html for unknown URLs; it must not be indexed)
writeFileSync(join(pub, '404.html'), notFound())

// 8. remember lastmod dates (drop pages that no longer exist)
for (const k of Object.keys(lastmod)) if (!seen.has(k)) delete lastmod[k]
writeFileSync(lmFile, JSON.stringify(lastmod, null, 1) + '\n')
console.log(`seo: ${PAGES.length} pages, sitemap with ${urls.length} URLs, robots.txt, llms.txt, static homepage`)
