import { BLOG_DESCRIPTION, postsByDate } from '@/components/blog/posts'
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/lib/og'

export const alt = 'Blog · Ahmet Akyapı'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image() {
  return renderOgCard({
    eyebrow: 'Blog',
    title: 'Yazılım ve oyun geliştirme notlarım',
    subtitle: BLOG_DESCRIPTION,
    badges: [`${postsByDate.length} Yazı`, 'Türkçe', 'RSS'],
  })
}
