import { useEffect } from 'react'
import { site } from '@/site'

export function useSeo(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : site.name
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
