import { Link } from 'react-router-dom'
import ContentImage from '@/components/ContentImage'

function Card({ to, image, label, title, excerpt }) {
  return (
    <Link to={to} className="group flex flex-col">
      {image}
      <div className="pt-3">
        <p className="card-label">{label}</p>
        <h3 className="text-heading mt-1 font-semibold group-hover:text-blueprint-dark dark:text-white dark:group-hover:text-blueprint-light">{title}</h3>
        <p className="text-muted mt-2 text-sm">{excerpt}</p>
      </div>
    </Link>
  )
}

export const ProjectCard = ({ p }) => (
  <Card to={`/services/${p.slug}`} image={<ContentImage loading="lazy" file={p.image} alt={p.title} className="aspect-[4/3] w-full rounded-lg object-cover" />} label={p.industry} title={p.title} excerpt={p.excerpt} />
)

export const ProductCard = ({ p }) => (
  <Card to={`/products/${p.slug}`} image={<ContentImage loading="lazy" file={p.image} alt={p.title} className="aspect-[5/4] w-full rounded-lg object-cover" />} label={p.category} title={p.title} excerpt={p.excerpt} />
)
