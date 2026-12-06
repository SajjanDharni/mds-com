import { site } from '@/site'
import text from '@/content/pages.json'
import { products } from '@/lib/products'
import { projects } from '@/lib/projects'

// Single source of truth for per-page <head> data. Used at build time (prerender) and at
// runtime (client-side navigation via useSeo).

// Search results cut titles off at about 60 characters, so long ones use the short name.
const withName = (title) => {
  const full = `${title} | ${site.name}`
  return full.length <= 60 ? full : `${title} | ${site.short}`
}

// Page titles and descriptions come from src/content/pages.json.
const staticPages = {
  '/': { ...text.home.seo, title: `${site.name} | ${text.home.seo.title}` },
  ...Object.fromEntries(
    ['services', 'products', 'contact'].map((key) => [`/${key}`, { ...text[key].seo, title: withName(text[key].seo.title) }]),
  ),
}

const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  description: site.tagline,
  areaServed: 'AU',
  email: site.email,
  telephone: site.phones.map((p) => p.number),
}

const pages = [
  ...Object.entries(staticPages).map(([path, m]) => ({ path, ...m, jsonLd: path === '/' ? organization : undefined })),
  ...projects.all.map((p) => ({
    path: `/services/${p.slug}`,
    title: withName(p.title),
    description: p.seoDescription ?? p.excerpt,
    lastmod: p.date,
    jsonLd: { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.excerpt, datePublished: p.date, publisher: { '@type': 'Organization', name: site.name } },
  })),
  ...products.all.map((p) => ({
    path: `/products/${p.slug}`,
    title: withName(p.title),
    description: p.seoDescription ?? p.excerpt,
    lastmod: p.date,
    jsonLd: { '@context': 'https://schema.org', '@type': 'Product', name: p.title, description: p.excerpt, category: p.category, brand: { '@type': 'Brand', name: site.name } },
  })),
]

export const allPages = pages
const byPath = Object.fromEntries(pages.map((p) => [p.path, p]))

export const notFoundMeta = { title: `Page not found | ${site.name}`, description: 'The page you are looking for does not exist.', noindex: true }

// Canonical URLs use a trailing slash (static hosting serves each page as <route>/index.html).
export const canonicalUrl = (path) => site.url + (path === '/' ? '/' : `${path}/`)

export const getMeta = (pathname) => byPath[pathname.replace(/(.)\/+$/, '$1')] ?? notFoundMeta

// Flat description of the tags to emit, shared by the string and DOM renderers.
export function headTags(meta, path) {
  const tags = [
    ['meta', { name: 'description', content: meta.description }],
    ['meta', { property: 'og:site_name', content: site.name }],
    ['meta', { property: 'og:locale', content: 'en_AU' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: meta.title }],
    ['meta', { property: 'og:description', content: meta.description }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ]
  if (meta.noindex) tags.push(['meta', { name: 'robots', content: 'noindex' }])
  else {
    const url = canonicalUrl(path)
    tags.push(['link', { rel: 'canonical', href: url }], ['meta', { property: 'og:url', content: url }])
  }
  return tags
}
