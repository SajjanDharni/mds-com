// Prerenders every route to static HTML (with per-page <head>) and generates sitemap.xml.
// Run after `vite build` (client) and `vite build --ssr` (see the "build" npm script).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const { render, allPages, getMeta, headTags, site } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = await readFile(join(dist, 'index.html'), 'utf8')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const tag = ([name, attrs]) => `<${name} ${Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} data-seo>`

function page(path, html) {
  const meta = getMeta(path)
  const head = [
    ...headTags(meta, path).map(tag),
    ...(meta.jsonLd ? [`<script type="application/ld+json" data-seo>${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n    ')
  return template
    // Function replacers, so "$" in page content is not read as a replacement pattern.
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(meta.title)}</title>`)
    .replace('</head>', () => `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
}

for (const { path } of allPages) {
  const dir = path === '/' ? dist : join(dist, path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), page(path, await render(path)))
}
// 404 page for the host's ErrorDocument (noindex via getMeta fallback).
await writeFile(join(dist, '404.html'), page('/404', await render('/404')))

const urls = allPages
  .map((p) => `  <url><loc>${site.url}${p.path === '/' ? '/' : `${p.path}/`}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}</url>`)
  .join('\n')
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)

await rm(ssrDir, { recursive: true, force: true })
console.log(`prerendered ${allPages.length + 1} pages + sitemap.xml`)
