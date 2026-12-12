import { postDate } from '@/lib/reading-time'
import { postsByDate } from '@/components/blog/posts'
import { FEED_GUID_ORIGIN, SITE_NAME, SITE_URL } from '@/lib/seo'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** İçerik derleme anında belli: istek başına üretmeye gerek yok. */
export const dynamic = 'force-static'

export function GET() {
  /* Yeniden eskiye; sıra dizinle aynı kaynaktan (components/blog/posts.ts). */
  const posts = postsByDate
  // Feed yalnızca bir yazı yayımlandığında veya düzenlendiğinde yenilenir.
  const lastBuild = new Date(Math.max(0, ...posts.map((post) => postDate(post.updated ?? post.date).getTime())))

  const items = posts
    .map(
      (p) => `
    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${SITE_URL}/blog/${p.slug}</link>
      <guid isPermaLink="true">${FEED_GUID_ORIGIN}/blog/${p.slug}</guid>
      <pubDate>${postDate(p.date).toUTCString()}</pubDate>
      <category>${escapeXml(p.tag)}</category>
      <description>${escapeXml(p.excerpt)}</description>
    </item>`,
    )
    .join('')

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`Blog · ${SITE_NAME}`)}</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Geliştirdiğim uygulamaların ve oyunların tasarım hikâyeleri.</description>
    <language>tr-TR</language>
    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>${items}
  </channel>
</rss>`

  return new Response(body, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
