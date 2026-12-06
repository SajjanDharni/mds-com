import manifest from '@/content/products/index.json'
import { makeCollection } from '@/lib/collection'

const bodies = import.meta.glob('../content/products/*.md', { query: '?raw', import: 'default', eager: true })
export const products = makeCollection(manifest, bodies)

// Filter tabs come straight from the categories used in index.json.
export const productCategories = [...new Set(products.all.map((p) => p.category))].map((name) => ({ name }))
