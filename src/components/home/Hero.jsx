import { Link } from 'react-router-dom'
import ContentImage from '@/components/ContentImage'

export default function Hero({ eyebrow, title, highlight, text, formats, images }) {
  return (
    <section className="hero-bg relative isolate overflow-hidden">
      <div className="container-page grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="text-heading mt-4 text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl">
            {title}{' '}
            <span className="block text-blueprint-dark dark:text-blueprint-light">{highlight}</span>
          </h1>
          <p className="mt-5 max-w-lg text-base text-slate-600 dark:text-slate-300 sm:text-lg">{text}</p>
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
          <ContentImage file={images[0]} alt="" className="aspect-[4/3] w-[88%] rounded-md shadow-2xl ring-1 ring-black/30" />
          <ContentImage file={images[1]} alt="" className="absolute bottom-0 right-0 aspect-[4/3] w-[58%] rounded-md shadow-2xl ring-1 ring-black/30" />
        </div>
      </div>
    </section>
  )
}
