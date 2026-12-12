'use client'

import { ArrowRight, Bookmark, Search, SearchX, X } from 'lucide-react'
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { focusResult, useArchiveFilters } from '@/components/ui/useArchiveFilters'
import { matchesTokens, queryTokens } from '@/lib/search'
import { ArticleLink } from './ArchiveLinks'
import { lastSection, onRestore } from './reading'

type Entry = { slug: string; title: string; sections: string[]; tag: number; search: string; card: ReactNode }

/** İlk yazı hep aynı kapağı taşır. Süzgeçte elenirse arşiv yukarı gelir.
 * Çip sayıları arama sonuçları içindeki dağılımı gösterir. */
export function BlogArchive({ tags, entries }: { tags: string[]; entries: Entry[] }) {
  const { query, selected, update } = useArchiveFilters('etiket', tags)
  const input = useRef<HTMLInputElement>(null)
  const all = useRef<HTMLInputElement>(null)
  const tokens = queryTokens(query)
  const matches = entries.filter((entry) => matchesTokens(entry.search, tokens))
  const visible = matches.filter((entry) => selected === 0 || entry.tag === selected)
  const featured = entries[0] && visible[0] === entries[0] ? entries[0] : null
  const archive = featured ? visible.slice(1) : visible
  const filtering = selected !== 0 || tokens.length > 0
  const saved = useSyncExternalStore(onRestore, lastSection, () => null)
  const [slug, section] = saved?.split('#') ?? []
  const resume = visible.find((post) => post.slug === slug && post.sections.includes(section))

  // Geri dönüşte ya da paylaşılan bağlantıda seçili etiket yatay
  // listenin dışında kalmasın. Sayfanın dikey konumu korunur.
  useEffect(() => {
    const list = all.current?.closest('fieldset')
    const chip = list?.querySelector<HTMLInputElement>(':checked')?.parentElement
    if (!list || !chip || list.scrollWidth <= list.clientWidth) return
    const outer = list.getBoundingClientRect()
    const inner = chip.getBoundingClientRect()
    if (inner.left < outer.left + 16 || inner.right > outer.right - 32) {
      list.scrollLeft += inner.left - outer.left - (outer.width - inner.width) / 2
    }
  }, [selected])

  function clear(resetTag = false) {
    update('', resetTag ? 0 : selected)
    if (resetTag) {
      all.current?.focus()
    } else {
      input.current?.focus()
    }
  }

  return (
    <>
      <div className="bl-tools mt-8 sm:mt-10">
        <fieldset className="bl-filter tabs">
          <legend className="sr-only">Etikete göre süz</legend>
          {['Tümü', ...tags].map((label, index) => (
            <label key={index} className="bl-chip tab">
              <input
                ref={index === 0 ? all : undefined}
                type="radio"
                name="bl-tag"
                id={`bl-f-${index}`}
                checked={index === selected}
                onChange={() => update(query, index)}
                className="bl-chip-input"
              />
              {label}
              <span className="tab-count">
                {index === 0 ? matches.length : matches.filter((entry) => entry.tag === index).length}
              </span>
            </label>
          ))}
        </fieldset>

        <search className="bl-search" aria-label="Yazılarda ara">
          <Search aria-hidden="true" />
          <input
            ref={input}
            type="search"
            autoComplete="off"
            spellCheck={false}
            aria-label="Başlık, özet veya etiket ara"
            placeholder="Yazılarda ara"
            value={query}
            onChange={(event) => update(event.target.value, selected)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === 'Escape' && query) {
                event.preventDefault()
                clear()
              } else if (event.key === 'Enter' && visible.length) {
                event.preventDefault()
                focusResult(event.currentTarget.closest('.bl-scope')?.querySelector<HTMLAnchorElement>('.bl-featured, .bl-row-link'))
              }
            }}
          />
          {query ? (
            <button type="button" aria-label="Aramayı temizle" onClick={() => clear()}>
              <X aria-hidden="true" />
            </button>
          ) : null}
        </search>
      </div>

      <div className={filtering && visible.length ? 'bl-results' : 'sr-only'}>
        <p role="status">
          {visible.length ? `${visible.length} yazı` : 'Yazı bulunamadı.'}
        </p>
        {filtering && visible.length > 0 ? (
          <button type="button" onClick={() => clear(true)}>
            <X aria-hidden="true" /> Filtreleri temizle
          </button>
        ) : null}
      </div>
      {resume ? (
        <ArticleLink className="bl-resume" slug={resume.slug} section={section}>
          <Bookmark aria-hidden="true" />
          <span>
            <strong>Kaldığın yerden devam et · {resume.sections.indexOf(section) + 1}. bölüm</strong>
            <span>{resume.title}</span>
          </span>
          <ArrowRight aria-hidden="true" />
        </ArticleLink>
      ) : null}
      {visible.length === 0 ? (
        <div className="bl-empty">
          <SearchX aria-hidden="true" />
          <h2>Yazı bulunamadı</h2>
          <p>{matches.length ? `Diğer etiketlerde aramanla eşleşen ${matches.length} yazı var.` : 'Başka bir kelime veya etiket deneyebilirsin.'}</p>
          <button type="button" className={buttonClass({ size: 'sm' })} onClick={() => {
            if (!matches.length) return clear(true)
            update(query, 0)
            all.current?.focus()
          }}>
            {matches.length ? 'Tüm Etiketlerde Ara' : 'Tüm Yazıları Göster'}
          </button>
        </div>
      ) : null}
      {featured ? (
        <article className="bl-featured-item mt-8 sm:mt-10" data-tag={featured.tag}>
          {featured.card}
        </article>
      ) : null}
      {archive.length > 0 ? (
        <section aria-labelledby="arsiv" className="bl-archive">
          <h2 id="arsiv" className="bl-archive-title">
            {filtering ? (featured ? 'Diğer Sonuçlar' : 'Sonuçlar') : 'Önceki Yazılar'}
          </h2>
          <ol className="bl-list">
            {archive.map((entry) => (
              <li key={entry.slug} className="bl-row" data-tag={entry.tag}>
                <div className="reveal">{entry.card}</div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </>
  )
}
