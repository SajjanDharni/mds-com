import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import { navLinkClass } from '@/components/header/navLinkClass'
import { nav } from '@/site'

// Hamburger button and slide-in drawer, shown below the md breakpoint.
export default function MobileNav() {
  const [open, setOpen] = useState(false)
  return (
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
              <NavLink key={n.to} to={n.to} end={n.end} className={navLinkClass} onClick={() => setOpen(false)}>
                <span className="block py-1 text-base">{n.label}</span>
              </NavLink>
            ))}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
