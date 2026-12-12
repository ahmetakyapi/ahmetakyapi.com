import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { liveLabel, liveUrl, splitLead } from '@/components/projects/project-text'
import { CoverArt } from '@/components/ui/CoverArt'
import { ThemedImage } from '@/components/ui/ThemedImage'
import { shotSources } from '@/lib/content/project-shots'
import type { BlogPost, Project } from '@/lib/content/types'
import { formatPostDate, readingTime } from '@/lib/reading-time'
import { ArchiveBackLink } from './ArchiveLinks'
import { Inline } from './Inline'
import { PostCover } from './PostCover'

/**
 * Yazının bitişi: anlattığı projenin kartı (varsa) ve diğer yazılar.
 * Kart değil liste: diğer yazılar dizindeki satırla aynı dili konuşur
 * (tarih, başlık). Proje kartı tek, gerçek ekran görüntüsüyle.
 * Kapak morfu (`post-*`) burada YOK: bir sayfada bir ad tek öğede.
 *
 * Ekran görüntüsü olmayan proje (ahmetakyapi.com) dizindeki gibi
 * tipografik kapak alır (CoverArt). 14 Ekim 2026'ya kadar burada stili
 * çoktan silinmiş `post-cover-type` sınıfı duruyordu: en yeni yazının
 * sonunda kartın tepesinde 24 piksellik mavi bir şerit, altında boş bir
 * kutu görünüyordu (ölçüldü, 390 ve 1440).
 */
export function RelatedProject({ project }: { project: Project }) {
  const shot = shotSources(project.slug, 'desktop')
  const url = liveUrl(project)
  return (
    <section aria-labelledby="ilgili-proje" className="post-related">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 id="ilgili-proje" className="post-end-title">
          İlgili Proje
        </h2>
        {url && project.slug !== 'ahmetakyapi-com' && (
          <a
            href={url}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-ink hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} · ${liveLabel(project)} (yeni sekme)`}
          >
            {liveLabel(project)}<ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>
      <Link href={`/projeler/${project.slug}`} className="group post-project edge-lit" aria-label={`${project.title} projesini incele`}>
        <div className="post-project-shot">
          {shot ? (
            <ThemedImage {...shot} alt="" sizes="(min-width: 640px) 15rem, 100vw" className="size-full object-cover object-top" />
          ) : (
            /* Künyesiz: kategori hemen yandaki metinde zaten yazılı
               ("Portfolyo" aynı kartta iki kez okunuyordu). */
            <CoverArt word={project.title} />
          )}
        </div>
        <div className="post-project-text">
          <p className="text-small font-medium text-muted">{project.category}</p>
          <p className="mt-1.5 font-display text-title font-semibold tracking-[-0.02em] text-strong">{project.title}</p>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-body">{splitLead(project.description).lead}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink">
            Projeyi İncele
            <ArrowRight className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </section>
  )
}

export function MorePosts({ posts, slug }: { posts: BlogPost[]; slug: string }) {
  if (posts.length === 0) return null
  return (
    <section aria-labelledby="diger-yazilar" className="post-more">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="diger-yazilar" className="post-end-title">
          Diğer Yazılar
        </h2>
        <ArchiveBackLink slug={slug} compact />
      </div>
      <ol className="post-more-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group row-sweep" transitionTypes={['nav-forward']} aria-label={post.title}>
              <PostCover post={post} variant="thumb" morph={false} />
              <span>
                <span className="block text-base font-semibold leading-snug tracking-[-0.01em] text-strong transition-colors group-hover:text-primary-ink sm:text-[1.0625rem]">
                  <Inline text={post.title} />
                </span>
                <span className="mt-1 block text-small font-medium tabular-nums text-muted">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {readingTime(post)}
                </span>
              </span>
              <ArrowUpRight className="hidden size-5 text-muted transition-colors group-hover:text-primary-ink sm:block" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
