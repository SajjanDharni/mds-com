import Logo from './Logo'
import { site } from '@/site'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-900 text-slate-300 dark:bg-black/30">
      <div className="container-page flex flex-col items-center gap-3 py-5 text-sm sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <Logo onDark className="h-8 w-auto" />
          <span className="font-semibold text-white">{site.name}</span>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          <li><a className="hover:text-blueprint-light" href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a className="hover:text-blueprint-light" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
        </ul>
      </div>
      <div className="border-t border-white/10 px-4 py-2.5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  )
}
