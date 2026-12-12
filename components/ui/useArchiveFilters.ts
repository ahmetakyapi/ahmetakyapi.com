'use client'

import { useSyncExternalStore } from 'react'
import { foldTr } from '@/lib/search'

const CHANGE = 'archive-filters'

function subscribe(refresh: () => void) {
  window.addEventListener('popstate', refresh)
  window.addEventListener('pageshow', refresh)
  window.addEventListener(CHANGE, refresh)
  return () => {
    window.removeEventListener('popstate', refresh)
    window.removeEventListener('pageshow', refresh)
    window.removeEventListener(CHANGE, refresh)
  }
}

// İlk Enter odağı taşır. İkincisi bağlantıyı açtığında önceki sayfanın
// kaydırma animasyonu yeni sayfaya taşınmasın.
export function focusResult(link?: HTMLAnchorElement | null) {
  link?.focus({ preventScroll: true })
  link?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
}

function key(label: string) {
  return foldTr(label.trim()).replace(/\s+/g, '-')
}

/** Sıfır tümü, sonrakiler labels sırasıyla. Dizinler statik olarak tam
 * listeyle üretilir. Paylaşılan URL ve geri/ileri aynı durumu geri yükler. */
export function useArchiveFilters(param: string, labels: readonly string[]) {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => '')
  const params = new URLSearchParams(search)
  const query = params.get('ara') ?? ''
  const category = key(params.get(param) ?? '')
  const selected = labels.findIndex((label) => key(label) === category) + 1

  function update(text: string, index: number) {
    const url = new URL(window.location.href)
    const label = labels[index - 1]
    if (text) url.searchParams.set('ara', text)
    else url.searchParams.delete('ara')
    if (label) url.searchParams.set(param, key(label))
    else url.searchParams.delete(param)
    url.hash = ''
    if (url.href === window.location.href) return

    // Her harf geçmişe ayrı kayıt eklemesin. Kategori değişimleri geri alınabilir.
    if (index === selected) window.history.replaceState(null, '', url)
    else window.history.pushState(null, '', url)
    window.dispatchEvent(new Event(CHANGE))
  }

  return { query, selected, update }
}
