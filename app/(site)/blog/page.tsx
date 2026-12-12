import type { Metadata } from 'next'
import { BlogIndex } from '@/components/blog/BlogIndex'
import { BLOG_DESCRIPTION, postsByDate } from '@/components/blog/posts'
import { PageTransition } from '@/components/site/PageTransition'
import { ALTERNATES_BASE, OPEN_GRAPH_BASE, blogListJsonLd, breadcrumbJsonLd, jsonLdHtml } from '@/lib/seo'
import './blog.css'

export const metadata: Metadata = {
  title: 'Blog',
  description: BLOG_DESCRIPTION,
  alternates: { ...ALTERNATES_BASE, canonical: '/blog' },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    title: 'Blog · Ahmet Akyapı',
    description: BLOG_DESCRIPTION,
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
