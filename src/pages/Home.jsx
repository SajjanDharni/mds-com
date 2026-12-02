import { Link } from 'react-router-dom'
import WorkImage from '@/components/WorkImage'
import { ProductCard, ProjectCard } from '@/components/Cards'
import { products } from '@/lib/products'
import { projects } from '@/lib/projects'
import { useSeo } from '@/lib/useSeo'

const strengths = [
  { n: '01', t: 'Motor control', d: 'Variable speed drives matched to your motor and process.' },
  { n: '02', t: 'Power distribution', d: 'Dry-type transformers for reliable industrial and commercial supply.' },
  { n: '03', t: 'Drawn by engineers', d: 'Every installation backed by clear CAD documentation to IEC and Australian (AS/NZS) standards.' },
]

const formats = ['DWG', 'DXF', 'PDF', 'STEP', 'IGES']

export default function Home() {
  useSeo('', 'Professional electrical CAD drafting: schematics, panel layouts and as-built drawings. Manjeet Drafting Solutions.')
  return (
    <>
      <section className="hero-bg relative isolate overflow-hidden">
        <div className="container-page grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="eyebrow">CAD drafting solutions</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.1] tracking-tight text-navy-900 dark:text-white sm:text-5xl">
              Precision CAD drafting
              <span className="block text-blueprint-dark dark:text-blueprint-light">for electrical projects.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-slate-600 dark:text-slate-300 sm:text-lg">
              From site markups to construction-ready drawings, we produce accurate electrical schematics, panel layouts and as-built sets.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/services" className="btn btn-dark">Our drafting work</Link>
              <Link to="/contact" className="btn btn-outline-adaptive">Request a quote</Link>
            </div>
            <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
              Drawings in <span className="font-mono text-navy-900 dark:text-slate-200">{formats.join(' · ')}</span>
            </p>
          </div>

          {/* AutoCAD-style drawings */}
          <div className="relative pb-10 sm:pb-14">
            <div className="absolute inset-0 -z-10 rounded-full bg-blueprint/20 blur-3xl dark:bg-blueprint/10" />
            <WorkImage kind="sld" className="w-[88%] rounded-md shadow-2xl ring-1 ring-black/30" />
            <WorkImage kind="schematic" className="absolute bottom-0 right-0 w-[58%] rounded-md shadow-2xl ring-1 ring-black/30" />
          </div>
        </div>
      </section>

      {products.home.length > 0 && (
        <section className="py-14 sm:py-20">
          <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Electrical products</p>
              <h2 className="section-title">Drives and transformers</h2>
            </div>
            <Link to="/products" className="text-sm font-semibold text-blueprint-dark hover:underline dark:text-blueprint-light">All products →</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8">
            {products.home.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
          </div>
        </section>
      )}

      <section className="section-alt py-14 sm:py-20">
        <div className="container-page">
        <p className="eyebrow">Why MDS</p>
        <h2 className="section-title">Engineering you can build from</h2>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {strengths.map((h) => (
            <div key={h.t} className="border-t-2 border-blueprint pt-4">
              <span className="font-mono text-sm font-semibold text-blueprint-dark dark:text-blueprint-light">{h.n}</span>
              <h3 className="mt-1 text-lg font-bold text-navy-900 dark:text-white">{h.t}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{h.d}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      {projects.home.length > 0 && (
      <section className="py-14 sm:py-20">
        <div className="container-page">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">CAD drafting</p>
            <h2 className="section-title">Recent electrical drafting work</h2>
          </div>
          <Link to="/services" className="text-sm font-semibold text-blueprint-dark hover:underline dark:text-blueprint-light">View all →</Link>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.home.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
        </div>
      </section>
      )}

      <section className="hero-bg">
        <div className="container-page flex flex-col items-center gap-5 py-14 text-center sm:py-16">
          <h2 className="text-2xl font-black tracking-tight text-navy-900 dark:text-white sm:text-3xl">Need a drive, transformer or drawing set?</h2>
          <p className="max-w-lg text-slate-600 dark:text-slate-300">Send us your requirements and we will reply with a clear quote and timeline.</p>
          <Link to="/contact" className="btn btn-dark">Contact us</Link>
        </div>
      </section>
    </>
  )
}
