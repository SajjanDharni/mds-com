import { Link, useParams } from 'react-router-dom'
import Markdown from '@/components/Markdown'
import ProductImage from '@/components/ProductImage'
import { products } from '@/lib/products'
import { useSeo } from '@/lib/useSeo'
import NotFound from './NotFound'

export default function ProductPage() {
  const { slug } = useParams()
  const p = products.get(slug)
  useSeo(p?.title, p?.excerpt)
  if (!p) return <NotFound />
  return (
    <article className="container-page py-10 sm:py-14">
      <Link to="/products" className="text-sm font-semibold text-blueprint-dark dark:text-blueprint-light">← All products</Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <ProductImage kind={p.art} className="aspect-[5/4] w-full" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-blueprint-dark dark:text-blueprint-light">{p.category}</p>
          <h1 className="mt-1 text-3xl font-black text-navy-900 dark:text-white">{p.title}</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">{p.excerpt}</p>
          {p.specs && (
            <dl className="mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 text-sm dark:divide-white/10 dark:border-white/10">
              {Object.entries(p.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-2">
                  <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="text-right font-medium text-navy-900 dark:text-white">{v}</dd>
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
