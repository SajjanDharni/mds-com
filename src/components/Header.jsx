import BrandLink from '@/components/header/BrandLink'
import DesktopNav from '@/components/header/DesktopNav'
import MobileNav from '@/components/header/MobileNav'
import ThemeToggle from '@/components/ThemeToggle'

// Mobile-first: hamburger drawer by default, inline nav from the md breakpoint up.
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/95 text-white backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between sm:h-16">
        <BrandLink />
        <div className="flex items-center gap-1">
          <DesktopNav />
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
