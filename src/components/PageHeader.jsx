// Navy "drawing sheet" banner used at the top of inner pages.
export default function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="hero-bg relative border-b-4 border-blueprint">
      <div className="container-page py-10 sm:py-14">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-2 max-w-3xl text-3xl font-black tracking-tight text-navy-900 dark:text-white sm:text-4xl">{title}</h1>
        {children && <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{children}</p>}
      </div>
    </section>
  )
}
