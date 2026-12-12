'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useSyncExternalStore, type ComponentProps } from 'react'
import { onRestore } from './reading'

const KEY = 'blog:arsiv'

function rememberArchive(slug: string) {
  const params = new URLSearchParams(location.search)
  const filters = new URLSearchParams()
  for (const key of ['ara', 'etiket']) {
    const value = params.get(key)
    if (value) filters.set(key, value)
  }

  try {
    if (filters.size) sessionStorage.setItem(KEY, `${slug}?${filters}`)
    else sessionStorage.removeItem(KEY)
  } catch {
    // Depolama kapalıysa normal geri tuşu filtreleri URL'den yükler.
  }
}

function archiveHref(slug: string) {
  try {
    const saved = sessionStorage.getItem(KEY)
    if (saved?.startsWith(`${slug}?`)) return `/blog${saved.slice(slug.length)}`
  } catch {
    return '/blog'
  }
  return '/blog'
}

/** Filtreler yalnızca dönüş bağlantısına aittir. Yazının paylaşılan
 * adresi arama terimi taşımamalı. */
export function ArticleLink({ slug, section, ...props }: Omit<ComponentProps<typeof Link>, 'href'> & {
  slug: string
  section?: string
}) {
  return (
    <Link
      {...props}
      href={`/blog/${slug}${section ? `#${section}` : ''}`}
      transitionTypes={['nav-forward']}
      onNavigate={() => rememberArchive(slug)}
    />
  )
}

export function ArchiveBackLink({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const href = useSyncExternalStore(onRestore, () => archiveHref(slug), () => '/blog')
  return (
    <Link href={href} transitionTypes={['nav-back']} className="post-back">
      {!compact && <ArrowLeft className="size-4" aria-hidden="true" />}
      {href === '/blog' ? 'Tüm Yazılar' : 'Sonuçlara Dön'}
    </Link>
  )
}
