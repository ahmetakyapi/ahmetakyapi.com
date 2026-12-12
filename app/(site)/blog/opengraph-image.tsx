import { blogPosts } from '@/lib/content/posts'
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/lib/og'

export const alt = 'Blog · Ahmet Akyapı'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image() {
  return renderOgCard({
    eyebrow: 'Blog',
    title: 'Bir projeyi geliştirirken tuttuğum notlar',
    subtitle:
      'Bir oyunda zıplama tuşuna erken basarsan ne olur? Borsada bir gün ne zaman biter? Kod yazarken karşıma çıkan sorular ve bulduğum cevaplar.',
    badges: [`${blogPosts.length} Yazı`, 'Türkçe', 'RSS'],
  })
}
