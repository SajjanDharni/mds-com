import { Link } from 'react-router-dom'
import WorkImage from './WorkImage'
import ProductImage from './ProductImage'

const card =
  'group flex flex-col'

function Card({ to, image, label, title, excerpt }) {
  return (
    <Link to={to} className={card}>
      {image}
      <div className="pt-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-blueprint-dark dark:text-blueprint-light">{label}</p>
        <h3 className="mt-1 font-semibold text-navy-900 group-hover:text-blueprint-dark dark:text-white dark:group-hover:text-blueprint-light">{title}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{excerpt}</p>
      </div>
    </Link>
  )
}

export const ProjectCard = ({ p }) => (
  <Card to={`/services/${p.slug}`} image={<WorkImage kind={p.art} className="aspect-[4/3] w-full rounded-lg" />} label={p.industry} title={p.title} excerpt={p.excerpt} />
)

export const ProductCard = ({ p }) => (
  <Card to={`/products/${p.slug}`} image={<ProductImage kind={p.art} className="aspect-[5/4] w-full" />} label={p.category} title={p.title} excerpt={p.excerpt} />
)
