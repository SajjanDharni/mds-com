import SectionHeading from '@/components/SectionHeading'

export default function WhyUs({ eyebrow, title, items }) {
  return (
    <section className="section section-alt">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {items.map((item, i) => (
            <div key={item.title} className="feature pt-4">
              <span className="font-mono text-sm font-semibold text-blueprint-dark dark:text-blueprint-light">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-heading mt-1 text-lg font-bold">{item.title}</h3>
              <p className="text-muted mt-2 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
