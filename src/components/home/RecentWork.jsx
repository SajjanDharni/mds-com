import { ProjectCard } from '@/components/Cards'
import SectionHeading from '@/components/SectionHeading'
import { projects } from '@/lib/projects'

export default function RecentWork({ eyebrow, title }) {
  if (projects.home.length === 0) return null
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} to="/services" linkLabel="View all →" />
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.home.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  )
}
