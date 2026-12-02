import PageHeader from '@/components/PageHeader'
import { ProjectCard } from '@/components/Cards'
import { projects } from '@/lib/projects'
import { useSeo } from '@/lib/useSeo'

const offerings = [
  ['Electrical schematics', 'Single-line diagrams, control and wiring schematics for drives and panels.'],
  ['Panel & MCC layouts', 'General arrangement, busbar and door layouts with cable and terminal schedules.'],
  ['As-built & redraw', 'Convert paper, PDF or site markups into clean, editable CAD files.'],
  ['Mechanical & architectural', 'Supporting plans, elevations, assemblies and fabrication drawings.'],
]

export default function Services() {
  useSeo('Services', 'Electrical CAD drafting: schematics, panel and MCC layouts, as-built drawings, with recent project case studies.')
  return (
    <>
      <PageHeader eyebrow="Services" title="Electrical CAD drafting solutions">
        Precise documentation for electrical design, fabrication and installation, drawn to international (IEC) and Australian (AS/NZS) standards.
      </PageHeader>

      <section className="py-10 sm:py-14">
        <div className="container-page">
          <p className="eyebrow">What we draw</p>
          <h2 className="section-title">Drafting services</h2>
          <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {offerings.map(([t, d]) => (
              <div key={t} className="border-t-2 border-blueprint pt-3">
                <h3 className="font-semibold text-navy-900 dark:text-white">{t}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-alt py-10 sm:py-14">
        <div className="container-page">
          <p className="eyebrow">Portfolio</p>
          <h2 className="section-title">Recent work</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.all.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
    </>
  )
}
