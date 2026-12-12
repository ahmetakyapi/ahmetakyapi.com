'use client'

import { ArrowDown, Search, SearchX, X } from 'lucide-react'
import Link from 'next/link'
import { useLayoutEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { FILTER_PARAM, GROUP_LABELS, LIST_ID, projectMatcher, projectSearchUrl } from '@/components/projects/project-text'
import { buttonClass } from '@/components/ui/Button'
import { focusResult, useArchiveFilters } from '@/components/ui/useArchiveFilters'
import { PROJECT_GROUPS, type ProjectGroup } from '@/lib/content/types'

type Row = {
  slug: string
  group: ProjectGroup
  featured: boolean
  tint: string
  text: string
  content: ReactNode
}

const GROUPS = [null, ...PROJECT_GROUPS] as const
const FIRST_LINK = 'li:not([hidden]) h3 a'
let returnTo: { url: string; slug: string } | null = null

function remember(event: MouseEvent<HTMLLIElement>, slug: string) {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (event.target instanceof Element && event.target.closest('h3 a')) returnTo = { url: location.href, slug }
}

/**
 * Satır gövdeleri sunucudan hazır gelir. Gizlenen satırlar da yerinde
 * kalır, böylece imleci izleyen önizleme ve morf hedefleri kaybolmaz.
 * Adres ilk açılışta sayfadaki kısa betikle, ardından ortak kancayla okunur.
 */
export function ProjectFilter({ rows }: { rows: Row[] }) {
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const { query, selected, update } = useArchiveFilters(FILTER_PARAM, PROJECT_GROUPS)
  const active = GROUPS[selected]
  const matches = projectMatcher(query)
  const hits = rows.filter((row) => matches(row.text))
  const count = (group: ProjectGroup | null) => group ? hits.filter((item) => item.group === group).length : hits.length
  const visible = hits.filter((row) => !active || row.group === active)
  const restCount = visible.filter((row) => !row.featured).length
  const jump = restCount > 0 && visible.length > restCount

  useLayoutEffect(() => {
    list.current?.setAttribute('data-live', '')
    // Yalnız geri/ileri gezinmesinde odağı açılan projenin adına getir.
    // Kaydırma konumunu tarayıcı geri yükler.
    if (returnTo?.url === location.href && document.documentElement.hasAttribute('data-nav-pop')) {
      const link = list.current?.querySelector<HTMLAnchorElement>(`[data-project="${CSS.escape(returnTo.slug)}"] h3 a`)
      link?.focus({ preventScroll: true })
    }
    returnTo = null
  }, [])

  function reset(text: string, category: number) {
    update(text, category)
    input.current?.focus({ preventScroll: true })
  }

  function renderRow(row: Row) {
    return (
      <li
        key={row.slug}
        className={row.featured ? 'pfeat' : 'prow'}
        style={{ '--card-tint': row.tint } as CSSProperties}
        data-group={row.group}
        data-project={row.slug}
        data-search={row.text}
        hidden={!visible.includes(row)}
        suppressHydrationWarning
        onClickCapture={(event) => remember(event, row.slug)}
      >
        {row.content}
      </li>
    )
  }

  return (
    <>
      <div className="project-tools mt-8 sm:mt-10">
        <nav aria-label="Proje kategorileri" className="tabs">
          {GROUPS.map((group, index) => (
            <Link
              key={group ?? 'all'}
              href={projectSearchUrl(query, group)}
              prefetch={false}
              onNavigate={(event) => {
                event.preventDefault()
                update(query, index)
              }}
              aria-current={selected === index ? 'page' : undefined}
              aria-controls={LIST_ID}
              className="tab"
            >
              {group ? GROUP_LABELS[group] : 'Tümü'}
              <span className="tab-count">{count(group)}</span>
            </Link>
          ))}
        </nav>
        <search className="project-search" aria-label="Projelerde ara">
          <Search aria-hidden="true" />
          <input
            ref={input}
            type="search"
            aria-label="Proje adı, kategori veya teknoloji ara"
            aria-controls={LIST_ID}
            placeholder="Proje veya teknoloji ara"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => update(event.target.value, selected)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === 'Escape' && query) {
                event.preventDefault()
                reset('', selected)
              } else if (event.key === 'Enter' && visible.length) {
                event.preventDefault()
                focusResult(list.current?.querySelector<HTMLAnchorElement>(FIRST_LINK))
              }
            }}
          />
          {query ? (
            <button type="button" onClick={() => reset('', selected)} aria-label="Aramayı temizle">
              <X aria-hidden="true" />
            </button>
          ) : null}
        </search>
        <p className={query.trim() ? 'project-results' : 'sr-only'} role="status" aria-atomic="true">
          <span className="sr-only">{active ? GROUP_LABELS[active] : 'Tüm kategoriler'}. </span>
          {visible.length} proje
        </p>
        {jump && !query.trim() ? (
          <a href="#diger-projeler" className="projects-jump">
            Diğer Projeler
            <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        ) : null}
      </div>

      <div
        ref={list}
        id={LIST_ID}
        className="pscope mt-5 sm:mt-7"
        data-searching={query.trim() ? '' : undefined}
        suppressHydrationWarning
      >
        {!visible.length ? (
          <div className="project-empty">
            <SearchX aria-hidden="true" className="size-7 text-primary-ink" />
            <h2 className="text-title font-semibold text-strong">Proje bulunamadı</h2>
            <p>
              {hits.length
                ? `Diğer kategorilerde aramanla eşleşen ${hits.length} proje var.`
                : 'Başka bir proje adı, kategori veya teknoloji dene.'}
            </p>
            <button type="button" className={buttonClass()} onClick={() => reset(hits.length ? query : '', 0)}>
              {hits.length ? 'Tüm Kategorilerde Ara' : 'Tüm Projeleri Göster'}
            </button>
          </div>
        ) : null}

        <section aria-labelledby="one-cikanlar" className="pfeat-section">
          <h2 id="one-cikanlar" className="sr-only">Öne Çıkan Projeler</h2>
          <ol className="pfeat-list">{rows.filter((row) => row.featured).map(renderRow)}</ol>
        </section>
        <section aria-label="Proje listesi" className="prest-section">
          <header className="prest-head">
            <h2 id="diger-projeler" tabIndex={-1} className="prest-title">
              Diğer Projeler
              <span className="prest-count" suppressHydrationWarning>{restCount}</span>
            </h2>
          </header>
          <ol className="prow-list">{rows.filter((row) => !row.featured).map(renderRow)}</ol>
        </section>
      </div>
    </>
  )
}
