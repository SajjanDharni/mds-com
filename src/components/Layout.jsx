import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageErrorBoundary from '@/components/PageErrorBoundary'
import { useSeo } from '@/lib/useSeo'

export default function Layout() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  useSeo()
  useEffect(() => {
    // POP is first load, Back or Forward: leave the browser's restored position alone.
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:p-2 focus:text-navy-900">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <PageErrorBoundary key={pathname}><Outlet /></PageErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}
