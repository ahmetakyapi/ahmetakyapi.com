import { Clock3, Rss } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArchiveBackLink } from '@/components/blog/ArchiveLinks'
import { Comments } from '@/components/blog/Comments'
import { HeadingAnchors } from '@/components/blog/HeadingAnchors'
import { Inline } from '@/components/blog/Inline'
import { PostBody } from '@/components/blog/PostBody'
import { PostCover } from '@/components/blog/PostCover'
import { MorePosts, RelatedProject } from '@/components/blog/PostFooterLinks'
import { PostTocAside, PostTocInline } from '@/components/blog/PostToc'
import { TocSpy } from '@/components/blog/TocSpy'
import { findPost, morePosts, postSections, postsByDate, projectForPost } from '@/components/blog/posts'
import { PageTransition } from '@/components/site/PageTransition'
import { Container } from '@/components/ui/Container'
import { CopyButton } from '@/components/ui/CopyButton'
import { KunyeLine } from '@/components/ui/Kunye'
import {
  ALTERNATES_BASE,
  AUTHOR,
  OPEN_GRAPH_BASE,
  SITE_URL,
  TWITTER_BASE,
  blogPostingJsonLd,
  breadcrumbJsonLd,
  jsonLdHtml,
} from '@/lib/seo'
import { formatPostDate, postDate, readingTime } from '@/lib/reading-time'
import '../blog.css'

/*
 * Yazı sayfası, SUNUCU bileşeni. Düzen tek sütun: başlık, kapak (başlığın
 * ALTINDA, ekranın en çok %45'i), gövde ve yazı sonu aynı okuma sütununda;
 * masaüstünde sağda yapışkan içindekiler. Ayrıntı blog.css başındaki notta.
 * İstemciye inen adacıklar: kod kopyala (CopyCode), içindekilerin etkin
 * bölüm işareti (TocSpy), bölüm bağlantısını kopyalama (HeadingAnchors),
 * yazının sonundaki "Bağlantıyı Kopyala" ve kimlikleri tanımlıysa Giscus.
 * TocSpy okuma ilerlemesini yalnızca yazı gövdesi boyunca ölçer.
 *
 * Bu segmentte `loading.tsx` YOK ve olmamalı: varsa sayfa bir Suspense
 * sınırında akış olarak gönderilir, başlıklar ilk baytla 200 gider ve
 * `notFound()` artık gerçek 404 üretemez (soft 404; dev-starter guides/06 §9).
 */

/** Yazılar derleme anında üretilir; listede olmayan slug doğrudan 404. */
export function generateStaticParams() {
  return postsByDate.map((post) => ({ slug: post.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const post = findPost(slug)
  if (!post) return { title: 'Yazı Bulunamadı' }

  const published = postDate(post.date).toISOString()
  const url = `/blog/${post.slug}`

  return {
    /* Şablon zaten " · Ahmet Akyapı" ekliyor; başlıkta tekrar yazmıyoruz. */
    title: post.title,
    description: post.excerpt,
    alternates: { ...ALTERNATES_BASE, canonical: url },
    authors: [{ name: AUTHOR, url: SITE_URL }],
    keywords: [post.tag, 'Ahmet Akyapı', 'Türkçe teknik blog'],
    openGraph: {
      ...OPEN_GRAPH_BASE,
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url,
      publishedTime: published,
      modifiedTime: post.updated ? postDate(post.updated).toISOString() : published,
      authors: [AUTHOR],
      tags: [post.tag],
    },
    twitter: {
      ...TWITTER_BASE,
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function BlogPostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params
  const post = findPost(slug)
  if (!post) notFound()

  const { sections, byIndex } = postSections(post)
  const project = projectForPost(post.slug)
  const more = morePosts(post, 3)

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml([
          blogPostingJsonLd(post),
          breadcrumbJsonLd([
            { name: 'Ana Sayfa', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ])}
      />
      <article className="post">
        <TocSpy slug={post.slug} />
        <Container className="pt-6 sm:pt-10">
          <div className="post-grid">
            <div className="post-main">
              <header>
                <ArchiveBackLink slug={post.slug} />
                <KunyeLine
                  className="mt-4 sm:mt-6"
                  items={[
                    <span key="tag" className="font-semibold text-primary-ink">{post.tag}</span>,
                    <time key="date" dateTime={post.date}>{formatPostDate(post.date)}</time>,
                    <span key="read" className="inline-flex items-center gap-1.5 align-middle">
                      <Clock3 className="size-3.5" aria-hidden="true" />
                      {readingTime(post)} Okuma
                    </span>,
                  ]}
                />
                <h1 className="post-title">
                  <Inline text={post.title} />
                </h1>
                <p className="post-excerpt">
                  <Inline text={post.excerpt} />
                </p>
              </header>

              <PostCover post={post} variant="hero" priority />
              <PostTocInline sections={sections} />
              <PostBody blocks={post.content} sections={byIndex} />
              {sections.length > 0 ? <HeadingAnchors /> : null}
            </div>
            {/* İçindekiler yalnızca yazı boyunca yapışkan kalsın. */}
            <aside className="hidden lg:block">
              <PostTocAside sections={sections} />
            </aside>

            <div className="post-main">
              {/* Yazı bitince paylaşmak için tek tık: kanonik adres panoya.
                  Paylaşım menüsü (Web Share) bilerek yok: tarayıcının kendi
                  penceresi açılmasın, okur adresi istediği yere yapıştırsın. */}
              <footer className="post-end">
                <KunyeLine
                  items={[
                    AUTHOR,
                    post.updated ? (
                      <time key="updated" dateTime={post.updated}>{formatPostDate(post.updated)} tarihinde güncellendi</time>
                    ) : formatPostDate(post.date),
                  ]}
                />
                <div className="post-end-actions">
                  <CopyButton value={`${SITE_URL}/blog/${post.slug}`} variant="ghost" size="sm" copiedLabel="Bağlantı Kopyalandı">
                    Bağlantıyı Kopyala
                  </CopyButton>
                  <a href="/rss.xml" className="inline-flex min-h-11 items-center gap-1.5 text-small font-medium text-muted transition-colors hover:text-strong">
                    <Rss className="size-4" aria-hidden="true" />
                    RSS ile Takip Et
                  </a>
                </div>
              </footer>
              {project ? <RelatedProject project={project} /> : null}
              <Comments />

              <div className="post-after">
                <MorePosts posts={more} slug={post.slug} />
              </div>
            </div>
          </div>
        </Container>
      </article>
    </PageTransition>
  )
}
