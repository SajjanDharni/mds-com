import { Link, useParams } from 'react-router-dom'
import Markdown from '@/components/Markdown'
import ContentImage from '@/components/ContentImage'
import { products } from '@/lib/products'
import NotFound from '@/pages/NotFound'

export default function ProductPage() {
  const { slug } = useParams()
  const p = products.get(slug)
  if (!p) return <NotFound />
  return (
    <article className="container-page section">
      <Link to="/products" className="text-link">← All products</Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <ContentImage file={p.image} alt={p.title} className="aspect-[5/4] w-full rounded-lg object-cover" />
        <div>
          <p className="card-label">{p.category}</p>
          <h1 className="text-heading mt-1 text-3xl font-black">{p.title}</h1>
          <p className="text-muted mt-3">{p.excerpt}</p>
          {p.specs && (
            <dl className="mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 text-sm dark:divide-white/10 dark:border-white/10">
              {Object.entries(p.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-2">
                  <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="text-heading text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <Link to={`/contact?product=${encodeURIComponent(p.title)}`} className="btn btn-dark mt-6 w-full sm:w-auto">Enquire about this product</Link>
        </div>
      </div>
      <div className="mt-10"><Markdown>{p.body}</Markdown></div>
    </article>
  )
}
