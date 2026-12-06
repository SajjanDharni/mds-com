import PageHeader from '@/components/PageHeader'
import SectionHeading from '@/components/SectionHeading'
import { ProjectCard } from '@/components/Cards'
import { projects } from '@/lib/projects'
import pages from '@/content/pages.json'

const text = pages.services

export default function Services() {
  return (
    <>
      <PageHeader eyebrow={text.eyebrow} title={text.title}>
        {text.intro}
      </PageHeader>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow={text.offerings.eyebrow} title={text.offerings.title} />
          <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {text.offerings.items.map((item) => (
              <div key={item.title} className="feature pt-3">
                <h3 className="text-heading font-semibold">{item.title}</h3>
                <p className="text-muted mt-1 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-page">
          <SectionHeading eyebrow={text.work.eyebrow} title={text.work.title} />
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.all.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
    </>
  )
}
