import { site } from '@/site'
import { products } from './products'
import { projects } from './projects'

// Single source of truth for per-page <head> data. Used at build time (prerender) and at
// runtime (client-side navigation via useSeo).

const staticPages = {
  '/': {
    title: `${site.name} | Electrical CAD Drafting, Drives & Transformers`,
    description: 'Professional electrical CAD drafting: schematics, panel layouts and as-built drawings, plus variable speed drives and dry-type transformers.',
  },
  '/services': {
    title: `Electrical CAD Drafting Services | ${site.name}`,
    description: 'Electrical CAD drafting: schematics, panel and MCC layouts, as-built drawings, with recent project case studies.',
  },
  '/products': {
    title: `Variable Speed Drives & Transformers | ${site.name}`,
    description: 'Variable speed drives and dry-type transformers for industrial applications.',
  },
  '/contact': {
    title: `Contact | ${site.name}`,
    description: 'Contact Manjeet Drafting Solutions for a CAD drafting quote or product enquiry.',
  },
}

const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  description: site.tagline,
  areaServed: 'AU',
}

const pages = [
  ...Object.entries(staticPages).map(([path, m]) => ({ path, ...m, jsonLd: path === '/' ? organization : undefined })),
  ...projects.all.map((p) => ({
    path: `/services/${p.slug}`,
    title: `${p.title} | ${site.name}`,
    description: p.excerpt,
    lastmod: p.date,
    jsonLd: { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.excerpt, datePublished: p.date, publisher: { '@type': 'Organization', name: site.name } },
  })),
  ...products.all.map((p) => ({
    path: `/products/${p.slug}`,
    title: `${p.title} | ${site.name}`,
    description: p.excerpt,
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
