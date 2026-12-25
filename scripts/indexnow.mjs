// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver; not Google) which URLs are new or changed.
// Sends the sitemap URLs whose lastmod is the newest date in the sitemap, or every URL with --all.
// The key file lives at /<key>.txt (public/), which is how IndexNow proves we own the site. Run after a deploy:  node scripts/indexnow.mjs
import { readdirSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const HOST = 'readmesh.github.io', SITE = `https://${HOST}`
const keyFile = readdirSync(join(root, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
if (!keyFile) { console.error('no IndexNow key file in public/'); process.exit(1) }
const key = keyFile.replace('.txt', '')
const sm = await (await fetch(`${SITE}/sitemap.xml`)).text()
const all = [...sm.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]*)<\/lastmod>/g)].map((m) => ({ u: m[1], d: m[2] }))
const newest = all.map((x) => x.d).sort().pop()
const urlList = (process.argv.includes('--all') ? all : all.filter((x) => x.d === newest)).map((x) => x.u)
if ((await (await fetch(`${SITE}/${keyFile}`)).text()).trim() !== key) { console.error('key file is not live yet; deploy first'); process.exit(1) }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${keyFile}`, urlList }) })
console.log(`IndexNow: submitted ${urlList.length} URL(s) (lastmod ${newest}), HTTP ${r.status}`)
if (r.status >= 400 && r.status !== 429) process.exit(1)
