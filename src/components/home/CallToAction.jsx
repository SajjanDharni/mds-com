import { Link } from 'react-router-dom'

export default function CallToAction({ title, text }) {
  return (
    <section className="hero-bg">
      <div className="container-page flex flex-col items-center gap-5 py-12 text-center sm:py-16">
        <h2 className="text-heading text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>
        <p className="max-w-lg text-slate-600 dark:text-slate-300">{text}</p>
        <Link to="/contact" className="btn btn-dark">Contact us</Link>
      </div>
    </section>
  )
}
