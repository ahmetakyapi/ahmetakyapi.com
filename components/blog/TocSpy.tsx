'use client'

import { useEffect, useRef } from 'react'
import { rememberSection } from './reading'

/** Yalnız listenin kendi kaydırma alanını taşı. Sayfa konumunu ve
 * klavyeyle gezilen satırı değiştirme. */
function revealCurrent(nav: HTMLElement | null) {
  const link = nav?.querySelector<HTMLElement>('[aria-current]')
  if (!nav || !link || nav.contains(document.activeElement)) return
  const top = link.offsetTop
  const bottom = top + link.offsetHeight
  if (top < nav.scrollTop) nav.scrollTop = top
  else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight
}

/** Telefonda içindekiler açıldığında alttaki paragraf yerinde kalır.
 * Betik yüklenmezse <details> belgenin doğal akışında çalışır. */
function attachMenu(menu: HTMLDetailsElement, panel: HTMLElement) {
  const summary = menu.querySelector('summary')
  menu.dataset.ready = ''

  function fit() {
    if (!menu.open) return
    const { top, bottom } = menu.getBoundingClientRect()
    const above = top - (parseFloat(getComputedStyle(menu).top) || 0)
    const below = window.innerHeight - bottom
    panel.toggleAttribute('data-above', above > below)
    panel.style.setProperty('--room', `${Math.max(0, Math.max(above, below) - 12)}px`)
    revealCurrent(panel)
  }

  function outside(event: Event) {
    if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false
  }

  function escape(event: KeyboardEvent) {
    if (menu.open && event.key === 'Escape') {
      menu.open = false
      summary?.focus({ preventScroll: true })
    }
  }

  function choose(event: MouseEvent) {
    if (event.target instanceof Element && event.target.closest('a')) menu.open = false
  }

  fit()
  menu.addEventListener('toggle', fit)
  panel.addEventListener('click', choose)
  window.addEventListener('resize', fit)
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
  document.addEventListener('keydown', escape)
  return () => {
    menu.removeEventListener('toggle', fit)
    panel.removeEventListener('click', choose)
    window.removeEventListener('resize', fit)
    document.removeEventListener('pointerdown', outside)
    document.removeEventListener('focusin', outside)
    document.removeEventListener('keydown', escape)
    delete menu.dataset.ready
  }
}

export function TocSpy({ slug }: { slug: string }) {
  const progress = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = progress.current
    const post = bar?.closest('.post')
    const body = post?.querySelector<HTMLElement>('.post-prose')
    if (!post || !body || !bar) return

    const headings = [...body.querySelectorAll<HTMLElement>(':scope > h2[id]')]
    const desktop = post.querySelector<HTMLElement>('.post-toc')
    const percent = post.querySelector<HTMLElement>('.post-toc-progress')
    const menu = post.querySelector<HTMLDetailsElement>('.post-toc-m')
    const title = menu?.querySelector<HTMLElement>('.post-toc-m-title')
    const count = menu?.querySelector<HTMLElement>('.post-toc-m-count')
    const panel = menu?.querySelector<HTMLElement>('.post-toc-m-list')
    const detach = menu && panel ? attachMenu(menu, panel) : undefined
    const links = [...post.querySelectorAll<HTMLAnchorElement>('.post-toc a, .post-toc-m-list a')]
    const labels = [...post.querySelectorAll('.post-toc-m-list a > span:last-child')].map((s) => s.textContent)
    let offsets: number[] = []
    let start = 0
    let line = 0
    let current: number | undefined
    let previous = -1
    let frame = 0

    // Başlık, yorumlar, öneriler ve site altlığı okuma yüzdesine girmez.
    // Yazının son satırı görünür olduğunda %100'e ulaşılır.
    const update = () => {
      frame = 0
      const { top, height } = body.getBoundingClientRect()
      if (!height) return
      const distance = Math.max(1, height - window.innerHeight + start)
      const ratio = Math.min(1, Math.max(0, (start - top) / distance))
      const value = Math.floor(ratio * 100)
      const index = offsets.findLastIndex((offset) => offset + top <= line)
      bar.style.transform = `scaleX(${ratio})`
      if (value !== previous || current !== index) {
        if (percent) percent.textContent = value ? `%${value}` : ''
        if (count) count.textContent = value ? `%${value}` : `${headings.length} Bölüm`
        if (ratio === 1) rememberSection(slug, null)
        else if (index >= 0 && (current !== index || previous === 100)) rememberSection(slug, headings[index].id)
        previous = value
      }
      if (current === index) return
      current = index
      for (const link of links) {
        if (link.hash === `#${headings[index]?.id}`) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      }
      if (title) title.textContent = labels[index] || 'Bu Yazıda'
      if (desktop?.clientHeight) revealCurrent(desktop)
      if (menu?.open && panel) revealCurrent(panel)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const measure = () => {
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const margin = headings[0] ? parseFloat(getComputedStyle(headings[0]).scrollMarginTop) || 0 : 0
      start = padding + margin
      line = Math.max(window.innerHeight * 0.28, start + 2)
      offsets = headings.map((heading) => heading.offsetTop)
      current = undefined
      schedule()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(body)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    measure()
    return () => {
      detach?.()
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', schedule)
    }
  }, [slug])

  return <div ref={progress} className="post-progress" aria-hidden="true" />
}
