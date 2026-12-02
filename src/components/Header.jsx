import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import { nav } from '@/site'

const link = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'text-blueprint-light' : 'text-slate-300 hover:text-white'
  }`

// Mobile-first: hamburger drawer by default, inline nav from the md breakpoint up.
export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/95 text-white backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between sm:h-16">
        <Link to="/" aria-label="Manjeet Drafting Solutions home" className="flex items-center gap-2.5">
          <Logo onDark className="h-10 w-auto sm:h-12" />
          <span className="leading-tight">
            <span className="block text-sm font-black uppercase tracking-wide text-white sm:text-base">Manjeet</span>
            <span className="block text-[0.6rem] font-bold uppercase tracking-[0.18em] text-blueprint-light sm:text-[0.68rem]">Drafting Solutions</span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={link}>{n.label}</NavLink>
            ))}
            <Link to="/contact" className="btn ml-2 bg-blueprint text-navy-950 hover:bg-blueprint-light">Get a quote</Link>
          </nav>

          <ThemeToggle />

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 md:hidden" aria-label="Open menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-950/60" />
              <Dialog.Content className="fixed right-0 top-0 z-50 h-full w-72 max-w-[85vw] bg-navy-900 p-4 text-white shadow-xl">
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
                <Dialog.Close className="mb-4 ml-auto flex h-10 w-10 items-center justify-center rounded-md text-white" aria-label="Close menu">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </Dialog.Close>
                <nav className="flex flex-col gap-1 text-base">
                  {nav.map((n) => (
                    <NavLink key={n.to} to={n.to} end={n.end} className={link} onClick={() => setOpen(false)}>
                      <span className="block py-1 text-base">{n.label}</span>
                    </NavLink>
                  ))}
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  )
}
