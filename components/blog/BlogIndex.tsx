import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react'
import { splitLead } from '@/components/projects/project-text'
import { Container } from '@/components/ui/Container'
import { KunyeLine } from '@/components/ui/Kunye'
import { SketchUnderline } from '@/components/ui/Sketch'
import type { BlogPost } from '@/lib/content/types'
import { formatPostDate, readingTime } from '@/lib/reading-time'
import { foldTr } from '@/lib/search'
import { ArticleLink } from './ArchiveLinks'
import { BlogArchive } from './BlogArchive'
import { Inline } from './Inline'
import { PostCover } from './PostCover'
import { postSections } from './posts'

/** Kapaklar ve satırlar sunucuda çizilir. Arama için yalnızca kısa dizin
 * gönderilir, yazı gövdeleri istemci paketine girmez. */
export function BlogIndex({ posts }: { posts: readonly BlogPost[] }) {
  const counts = new Map<string, number>()
  for (const post of posts) counts.set(post.tag, (counts.get(post.tag) ?? 0) + 1)
  const tags = [...counts].sort(([a, x], [b, y]) => y - x || a.localeCompare(b, 'tr')).map(([name]) => name)
  const entries = posts.map((post, index) => ({
    slug: post.slug,
    title: post.title,
    sections: postSections(post).sections.map(({ id }) => id),
    tag: tags.indexOf(post.tag) + 1,
    search: foldTr([post.title, post.excerpt, post.tag, post.slug, post.slug.replaceAll('-', '')].join(' ')),
    card: index === 0 ? <Featured post={post} /> : <Row post={post} />,
  }))

  return (
    <Container as="section" size="wide" aria-labelledby="blog-baslik" className="bl-scope page-top pb-4 pt-10 sm:pb-8 sm:pt-16">
      <header className="bl-intro">
        <h1 id="blog-baslik" className="page-title">
          <span className="sketch-host">
            <span className="display-ink">Yazılar</span>
            <SketchUnderline />
          </span>
        </h1>
        <div>
          <p className="page-lead">
            Bir oyuncu zıplama tuşuna geç basarsa ne kadar süre tanımalı? Borsada “bugün” hangi saatte başlar? Projelerimde karşıma çıkan soruları ve denediğim çözümleri yazıyorum.
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 text-sm text-muted">
            <span>{posts.length} Yazı</span>
            <a
              href="/rss.xml"
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-primary-ink transition-colors hover:text-strong pointer-fine:min-h-8"
            >
              <Rss className="size-4" aria-hidden="true" />
              RSS ile Takip Et
            </a>
          </p>
        </div>
      </header>

      {/* Betik yokken de radyo grubu bütün listeyi ve kapağı süzer. */}
      <noscript>
        <style>{'.bl-search{display:none}' + tags.map((_, i) => {
          const n = i + 1
          const scope = `.bl-scope:has(#bl-f-${n}:checked)`
          return [
            `${scope} [data-tag]:not([data-tag="${n}"]){display:none}`,
            `${scope} .bl-archive:not(:has([data-tag="${n}"])){display:none}`,
          ].join('')
        }).join('')}</style>
      </noscript>
      <BlogArchive tags={tags} entries={entries} />
    </Container>
  )
}

function Featured({ post }: { post: BlogPost }) {
  const id = `yazi-${post.slug}`
  return (
    <ArticleLink
      slug={post.slug}
      aria-labelledby={id}
      aria-describedby={`${id}-ozet`}
      className="group bl-featured edge-lit"
    >
      <PostCover post={post} variant="feature" priority />
      <div className="bl-featured-text">
        <KunyeLine
          items={[
            <span key="new" className="bl-new">En Yeni</span>,
            <time key="date" dateTime={post.date}>{formatPostDate(post.date)}</time>,
            readingTime(post),
          ]}
        />
        <h2 id={id} className="bl-featured-title ink-hover mt-3">
          <Inline text={post.title} />
        </h2>
        <p id={`${id}-ozet`} className="mt-3 text-base leading-relaxed text-body sm:text-read">
          <Inline text={post.excerpt} />
        </p>
        <span className="bl-read">
          Yazıyı Oku
          <ArrowRight aria-hidden="true" />
        </span>
      </div>
    </ArticleLink>
  )
}

function Row({ post }: { post: BlogPost }) {
  const id = `yazi-${post.slug}`
  return (
    <ArticleLink
      slug={post.slug}
      aria-labelledby={id}
      aria-describedby={`${id}-meta ${id}-ozet`}
      className="group bl-row-link row-sweep"
    >
      <PostCover post={post} variant="thumb" />
      <div id={`${id}-meta`} className="bl-row-meta">
        <span className="font-semibold text-primary-ink">{post.tag}</span>
        <span><time dateTime={post.date}>{formatPostDate(post.date)}</time> · {readingTime(post)}</span>
      </div>
      <div className="bl-row-main row-sweep-shift">
        <h3 id={id} className="ink ink-hover bl-row-title">
          <Inline text={post.title} />
        </h3>
        <p id={`${id}-ozet`} className="mt-2 text-sm leading-relaxed text-body sm:text-base">
          <Inline text={splitLead(post.excerpt).lead} />
        </p>
      </div>
      <span className="bl-row-arrow" aria-hidden="true"><ArrowUpRight /></span>
    </ArticleLink>
  )
}
