// Markdown-backed content collection: `index.json` is the ordered manifest (metadata),
// each `<slug>.md` holds only the body. Adding an item = drop a .md + add a manifest entry.
export function makeCollection(manifest, bodies) {
  const bySlug = Object.fromEntries(
    Object.entries(bodies).map(([path, raw]) => [
      path.split('/').pop().replace(/\.md$/, ''),
      raw.replace(/^﻿?---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trimStart(),
    ])
  )
  const all = [...manifest]
    .map((e) => ({ ...e, body: bySlug[e.slug] ?? '' }))
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  return {
    all,
    // Entries whose manifest has "showOnHome": true appear on the home page.
    home: all.filter((e) => e.showOnHome),
    get: (slug) => all.find((e) => e.slug === slug),
  }
}
