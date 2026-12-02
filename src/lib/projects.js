import manifest from '@/content/projects/index.json'
import { makeCollection } from './collection'

const bodies = import.meta.glob('../content/projects/*.md', { query: '?raw', import: 'default', eager: true })
export const projects = makeCollection(manifest, bodies)
