import { Link } from 'react-router-dom'

export default function SectionHeading({ eyebrow, title, to, linkLabel }) {
  const heading = (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
    </div>
  )
  if (!to) return heading
  return (
    <div className="flex items-end justify-between gap-4">
      {heading}
      <Link to={to} className="text-link hover:underline">{linkLabel}</Link>
    </div>
  )
}
