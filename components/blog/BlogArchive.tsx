'use client'

import { Search, SearchX, X } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { matchesTokens, queryTokens } from '@/lib/search'

type Entry = { slug: string; tag: number; search: string; card: ReactNode }

/** İlk yazı hep aynı kapağı taşır. Süzgeçte elenirse arşiv yukarı gelir.
 * Çip sayıları arama sonuçları içindeki dağılımı gösterir. */
export function BlogArchive({ tags, entries }: { tags: string[]; entries: Entry[] }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const all = useRef<HTMLInputElement>(null)
  const tokens = queryTokens(query)
  const matches = entries.filter((entry) => matchesTokens(entry.search, tokens))
  const visible = matches.filter((entry) => selected === 0 || entry.tag === selected)
  const featured = entries[0] && visible[0] === entries[0] ? entries[0] : null
  const archive = featured ? visible.slice(1) : visible
  const filtering = selected !== 0 || tokens.length > 0

  function clear(resetTag = false) {
    setQuery('')
    if (resetTag) {
      setSelected(0)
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
                onChange={() => setSelected(index)}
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
            aria-label="Başlık, özet veya etiket ara"
            placeholder="Yazılarda ara"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && query && !event.nativeEvent.isComposing) {
                event.preventDefault()
                clear()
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

      <p role="status" className="sr-only">
        {visible.length ? `${visible.length} yazı` : 'Yazı bulunamadı.'}
      </p>
      {visible.length === 0 ? (
        <div className="bl-empty">
          <SearchX aria-hidden="true" />
          <h2>Yazı bulunamadı</h2>
          <p>Başka bir kelime veya etiket deneyebilirsin.</p>
          <button type="button" className={buttonClass({ size: 'sm' })} onClick={() => clear(true)}>
            Tüm Yazıları Göster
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
