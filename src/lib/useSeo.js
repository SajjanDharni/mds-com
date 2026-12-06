import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getMeta, headTags } from '@/lib/seo'

// Keeps <head> in sync on client-side navigation. The initial head is written at build time
// by scripts/prerender.mjs from the same data.
export function useSeo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/(.)\/+$/, '$1')
    const meta = getMeta(path)
    document.title = meta.title
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    const add = (tag, attrs, text) => {
      const el = document.createElement(tag)
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
      el.setAttribute('data-seo', '')
      if (text) el.textContent = text
      document.head.appendChild(el)
    }
    headTags(meta, path).forEach(([tag, attrs]) => add(tag, attrs))
    if (meta.jsonLd) add('script', { type: 'application/ld+json' }, JSON.stringify(meta.jsonLd))
  }, [pathname])
}
