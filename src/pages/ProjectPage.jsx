import { Link, useParams } from 'react-router-dom'
import Markdown from '@/components/Markdown'
import WorkImage from '@/components/WorkImage'
import { projects } from '@/lib/projects'
import { useSeo } from '@/lib/useSeo'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug } = useParams()
  const p = projects.get(slug)
  useSeo(p?.title, p?.excerpt)
  if (!p) return <NotFound />
  return (
    <article className="container-page py-10 sm:py-14">
      <Link to="/services" className="text-sm font-semibold text-blueprint-dark dark:text-blueprint-light">← All work</Link>
      <h1 className="mt-3 text-3xl font-black text-navy-900 dark:text-white">{p.title}</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{p.client} · {p.industry}</p>
      <WorkImage kind={p.art} className="my-6 aspect-[4/3] w-full rounded-lg" />
      <Markdown>{p.body}</Markdown>
      <Link to="/contact" className="btn btn-dark mt-8">Discuss a similar project</Link>
    </article>
  )
}
