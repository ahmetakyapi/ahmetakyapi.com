'use client'

import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { PaletteLink } from '@/components/site/CommandPalette'
import { NAV_ITEMS } from '@/lib/nav'

/**
 * ⌘K komut paletinin açıcısı: ilk yükte yalnızca bu küçük dinleyici var.
 *
 *   <CommandPaletteLauncher projects={…} posts={…} />   // SiteSearch.tsx
 *
 * Açılış yolları: ⌘K, Ctrl+K, metin alanı dışında /, arama butonu (`command-palette:open`
 * olayı) ve G H / G P / G B kısayolları (iki tuş, 800 ms içinde).
 *
 * Paletin kendisi (ikonlar, arama, liste) tembel: tarayıcı boşta kalınca
 * önden indirilir, ilk açılışta hazır olur. Ölçüldü: palet ilk yükteyken
 * her sayfa ~5 KB (gzip) fazladan taşıyordu.
 */
const CommandPalette = dynamic(() => import('@/components/site/CommandPalette'), { ssr: false })

/** İki tuşluk dizinin (G sonra H) tamamlanma süresi. */
const SEQUENCE_MS = 800
/** İkinci tuş → adres, NAV_ITEMS'taki `G H` biçiminden: { h: '/', p: '/projeler', b: '/blog' }. */
const SEQUENCES: Record<string, string> = Object.fromEntries(
  NAV_ITEMS.map((item) => [item.shortcut.split(' ')[1].toLowerCase(), item.href]),
)

export function CommandPaletteLauncher({ projects, posts }: { projects: PaletteLink[]; posts: PaletteLink[] }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  /* Boşta kalınca paleti önden indir: ilk ⌘K beklemesin. */
  useEffect(() => {
    const preload = () => void import('@/components/site/CommandPalette')
    // Safari'de requestIdleCallback yok: kısa bir gecikmeyle aynı iş.
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(preload, { timeout: 4000 })
      return () => window.cancelIdleCallback(id)
    }
    const t = setTimeout(preload, 2000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    let lastKey = ''
    let lastKeyAt = 0

    function onKey(e: KeyboardEvent) {
      if (e.isComposing || e.defaultPrevented || e.altKey) return
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (document.querySelector('dialog[open]')) return
        e.preventDefault()
        if (!e.repeat) setOpen((v) => !v)
        return
      }
      if (open) {
        // Ağ yavaşsa palet yüklenmeyi beklerken de kapatılabilir.
        if (e.key === 'Escape') {
          e.preventDefault()
          setOpen(false)
        }
        return
      }

      const target = e.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return
      if (e.metaKey || e.ctrlKey || e.repeat || document.querySelector('dialog[open]')) return

      // Türkçe klavyede / Shift ile yazıldığından shiftKey engellenmez.
      if (e.key === '/') {
        e.preventDefault()
        setOpen(true)
        return
      }

      const now = Date.now()
      if (lastKey === 'g' && now - lastKeyAt < SEQUENCE_MS) {
        const href = SEQUENCES[e.key.toLowerCase()]
        if (href) {
          e.preventDefault()
          window.dispatchEvent(new CustomEvent('route-progress:start', { detail: href }))
          router.push(href)
        }
        lastKey = ''
        return
      }
      lastKey = e.key.toLowerCase() === 'g' ? 'g' : ''
      lastKeyAt = now
    }

    function onOpenRequest() {
      if (!document.querySelector('dialog[open]')) setOpen(true)
    }

    function closeOnHistoryChange() {
      setOpen(false)
    }

    window.addEventListener('popstate', closeOnHistoryChange)
    window.addEventListener('keydown', onKey)
    window.addEventListener('command-palette:open', onOpenRequest)
    return () => {
      window.removeEventListener('popstate', closeOnHistoryChange)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('command-palette:open', onOpenRequest)
    }
  }, [open, router])

  return open ? <CommandPalette projects={projects} posts={posts} onClose={() => setOpen(false)} /> : null
}
