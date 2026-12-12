'use client'

import { useEffect } from 'react'

/** İçindekiler sunucuda basılır. Gözlemci yalnızca masaüstünde, başlıklar
 * pencerenin üst üçte birine girip çıkarken çalışır. Kaydırma başına bir
 * son kontrol de hızlı atlayışları ve yumuşak kaydırma sonunu yakalar. */
export function TocSpy({ ids }: { ids: string[] }) {
  useEffect(() => {
    const headings = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-toc] a[href^="#"]'))
    if (headings.length === 0 || links.length === 0) return

    const desktop = window.matchMedia('(min-width: 1024px)')
    let observer: IntersectionObserver | undefined
    let line = 0

    function update() {
      if (!desktop.matches) return
      let current: string | null = null
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id
        else break
      }

      for (const link of links) {
        if (current && link.hash === `#${current}`) {
          if (link.hasAttribute('aria-current')) continue
          link.setAttribute('aria-current', 'location')

          // Alçak pencerelerde yalnız listenin kendi kaydırma alanını taşı.
          const nav = link.closest<HTMLElement>('[data-toc]')
          if (nav && nav.scrollHeight > nav.clientHeight && !nav.contains(document.activeElement)) {
            const top = link.offsetTop
            const bottom = top + link.offsetHeight
            if (top < nav.scrollTop) nav.scrollTop = top
            else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight
          }
        } else {
          link.removeAttribute('aria-current')
        }
      }
    }

    function observe() {
      observer?.disconnect()
      if (!desktop.matches) return

      // Yüzde cinsinden rootMargin bazı motorlarda kökün genişliğine göre
      // hesaplanır. Çizgi yükseklikten türesin ve çapa payının altına insin.
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const margin = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) || 0
      line = Math.round(Math.max(window.innerHeight * 0.3, padding + margin + 2))
      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(update, { rootMargin: `0px 0px ${line - window.innerHeight}px 0px` })
        headings.forEach((heading) => observer?.observe(heading))
      }
      update()
    }

    window.addEventListener('resize', observe)
    window.addEventListener('scrollend', update, { passive: true })
    observe()
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observe)
      window.removeEventListener('scrollend', update)
    }
  }, [ids])

  return null
}
