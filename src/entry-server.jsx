import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from '@/App'

export { site } from '@/site'
export { allPages, getMeta, headTags } from '@/lib/seo'

// Renders a route to an HTML string, waiting for lazy route chunks to resolve.
export async function render(url) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  )
  return new Response(prelude).text()
}
