import { Link, useParams } from 'react-router-dom'
import Markdown from '@/components/Markdown'
import ContentImage from '@/components/ContentImage'
import { projects } from '@/lib/projects'
import NotFound from '@/pages/NotFound'

export default function ProjectPage() {
  const { slug } = useParams()
  const p = projects.get(slug)
  if (!p) return <NotFound />
  return (
    <article className="container-page section">
      <Link to="/services" className="text-link">← All work</Link>
      <h1 className="text-heading mt-3 text-3xl font-black">{p.title}</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{p.client} · {p.industry}</p>
      <ContentImage file={p.image} alt={p.title} className="my-6 aspect-[4/3] w-full rounded-lg object-cover" />
      <Markdown>{p.body}</Markdown>
      <Link to="/contact" className="btn btn-dark mt-8">Discuss a similar project</Link>
    </article>
  )
}
