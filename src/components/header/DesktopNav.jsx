import { Link, NavLink } from 'react-router-dom'
import { navLinkClass } from '@/components/header/navLinkClass'
import { nav } from '@/site'

export default function DesktopNav() {
  return (
    <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
      {nav.map((n) => (
        <NavLink key={n.to} to={n.to} end={n.end} className={navLinkClass}>{n.label}</NavLink>
      ))}
      <Link to="/contact" className="btn btn-primary ml-2">Get a quote</Link>
    </nav>
  )
}
