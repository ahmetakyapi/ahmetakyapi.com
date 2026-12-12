import { ChevronDown, ListTree } from 'lucide-react'
import { Inline } from './Inline'
import type { PostSection } from './posts'

/**
 * İçindekiler, iki biçimde ve ikisi de sunucuda basılı:
 *   - masaüstünde (lg) metnin sağında yapışkan liste,
 *   - telefonda başlığın altında katlanır `<details>`: JavaScript'siz açılır.
 * Numaralar gövdedeki bölüm başlıklarıyla aynı sırada.
 * Etkin bölüm işaretini yalnızca TocSpy koyar.
 */
function TocList({ sections }: { sections: PostSection[] }) {
  return (
    <ol>
      {sections.map((section, index) => (
        <li key={section.id}>
          <a href={`#${section.id}`}>
            <span className="post-toc-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span><Inline text={section.text} /></span>
          </a>
        </li>
      ))}
    </ol>
  )
}

export function PostTocAside({ sections }: { sections: PostSection[] }) {
  if (sections.length === 0) return null
  return (
    <nav aria-label="Bu yazının bölümleri" className="post-toc" data-toc="">
      <p className="post-toc-title">
        <ListTree aria-hidden="true" className="size-4 text-primary-ink" />
        Bu Yazıda
        <span className="post-toc-progress" aria-hidden="true" />
      </p>
      <TocList sections={sections} />
    </nav>
  )
}

export function PostTocInline({ sections }: { sections: PostSection[] }) {
  if (sections.length === 0) return null
  return (
    <details className="post-toc-m">
      <summary>
        <ListTree aria-hidden="true" />
        <span className="post-toc-m-title">Bu Yazıda</span>
        <span className="post-toc-m-count">{sections.length} Bölüm</span>
        <ChevronDown aria-hidden="true" />
      </summary>
      <nav aria-label="Bu yazının bölümleri" className="post-toc-m-list">
        <TocList sections={sections} />
      </nav>
    </details>
  )
}
