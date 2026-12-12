import type { Metadata } from 'next'
import { BlogIndex } from '@/components/blog/BlogIndex'
import { postsByDate } from '@/components/blog/posts'
import { PageTransition } from '@/components/site/PageTransition'
import { ALTERNATES_BASE, OPEN_GRAPH_BASE, blogListJsonLd, breadcrumbJsonLd, jsonLdHtml } from '@/lib/seo'
import './blog.css'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Bir platform oyununda zıplama süresinden bir borsa takviminin doğru saati göstermesine kadar, geliştirdiğim ürünlerin tasarım ve yazılım hikâyeleri.',
  alternates: { ...ALTERNATES_BASE, canonical: '/blog' },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    title: 'Blog · Ahmet Akyapı',
    description: 'Web uygulamaları ve oyunlar geliştirirken aldığım kararlar, denemelerim ve öğrendiklerim.',
    url: '/blog',
  },
}

export default function BlogIndexPage() {
  const posts = [...postsByDate]

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml([
          breadcrumbJsonLd([
            { name: 'Ana Sayfa', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
          blogListJsonLd(posts),
        ])}
      />
      <BlogIndex posts={posts} />
    </PageTransition>
  )
}
