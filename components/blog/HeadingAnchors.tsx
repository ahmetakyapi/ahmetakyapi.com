'use client'

import { useEffect, useState } from 'react'
import { copyText } from '@/components/ui/CopyButton'

/**
 * Bölüm bağlantılarının (PostBody → SectionAnchor) davranışı: tıklanınca
 * bölümün adresini panoya kopyalar, adres çubuğuna çapayı yazar ve "Bağlantı
 * Kopyalandı" der. Çizim yapmaz; bağlantılar sunucuda basılı, bu adacık
 * belgedeki tıklamayı yakalar (TocSpy ve ShotViewer ile aynı desen).
 *
 * Neden: çapalar başlıktan türüyor ve paylaşılmak için okunur tutuldu
 * (components/blog/posts.ts → `slugify`), ama okurun o adresi alacağı bir
 * yol yoktu; içindekilerden tıklayıp adres çubuğundan kopyalamak gerekiyordu.
 *
 * Adres kanonik bağlantıdan kurulur (`<link rel="canonical">`): paylaşılan
 * adres her zaman sitenin asıl adresi, yerelde ya da önizlemede açılmış olsa
 * da. JavaScript yoksa bağlantı düz çapa: bölüme gider, adres değişir.
 * Sayfa kaydırılmaz: okur zaten o başlığın üstünde.
 */
const RESET_MS = 1800

export function HeadingAnchors() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    let timer: number | undefined
    let active: HTMLElement | null = null
    let attempt = 0

    async function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-anchor]') : null
      if (!anchor) return
      event.preventDefault()

      const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href
      const base = canonical || `${location.origin}${location.pathname}`
      const current = ++attempt
      const ok = await copyText(`${base}${anchor.hash}`)
      if (current !== attempt || !anchor.isConnected) return
      /* Durum `null`: Next yönlendiricisi bu çağrıyı kendi adresine işler.
         `history.state` geçilseydi (`__NA` taşıyor) yönlendirici atlanır ve
         sonraki ilk güncellemede (tema değişimi gibi) çapa adresten silinirdi. */
      window.history.replaceState(null, '', anchor.hash)

      active?.removeAttribute('data-copy')
      window.clearTimeout(timer)
      active = anchor
      anchor.setAttribute('data-copy', ok ? 'done' : 'error')
      setMessage(ok ? 'Bölümün bağlantısı kopyalandı.' : 'Bağlantı kopyalanamadı. Adres çubuğundan kopyalayabilirsin.')
      timer = window.setTimeout(() => {
        anchor.removeAttribute('data-copy')
        setMessage('')
      }, ok ? RESET_MS : RESET_MS * 2)
    }

    document.addEventListener('click', onClick)
    return () => {
      attempt++
      active?.removeAttribute('data-copy')
      document.removeEventListener('click', onClick)
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <p className="sr-only" aria-live="polite">
      {message}
    </p>
  )
}
