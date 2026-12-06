import CopyrightYear from '@/components/CopyrightYear'
import Logo from '@/components/Logo'
import { EmailLinks, PhoneLinks } from '@/components/ContactLinks'
import { site } from '@/site'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-900 text-slate-300 dark:bg-black/30">
      <div className="container-page grid justify-items-center gap-4 py-5 text-center text-sm md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="flex items-center gap-3 md:justify-self-start">
          <Logo onDark className="h-8 w-auto" />
          <span className="font-semibold text-white">{site.name}</span>
        </div>
        <ul>
          <EmailLinks className="inline-block py-1 hover:text-blueprint-light" />
        </ul>
        <ul className="md:justify-self-end md:text-right">
          <PhoneLinks className="inline-block py-1 hover:text-blueprint-light" />
        </ul>
      </div>
      <div className="border-t border-white/10 px-4 py-2.5 text-center text-xs text-slate-400">
        © <CopyrightYear /> {site.name}. All rights reserved.
      </div>
    </footer>
  )
}
