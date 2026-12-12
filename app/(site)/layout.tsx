import type { ReactNode } from 'react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { RouteProgress } from '@/components/site/RouteProgress'
import { SiteSearch } from '@/components/site/SiteSearch'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <RouteProgress />
      <SiteSearch />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  )
}
