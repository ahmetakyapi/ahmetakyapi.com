import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/lib/og'

export const alt = 'Ahmet Akyapı, Full-Stack & AI Developer'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image() {
  return renderOgCard({
    eyebrow: 'Portfolyo',
    title: 'Web uygulamaları ve oyunlar geliştiriyorum.',
    subtitle: 'Açılış Zili’nin piyasa takviminden Sek-Sek’in sokaklarına, projelerimi nasıl tasarladığımı ve geliştirdiğimi anlatıyorum.',
    badges: ['Next.js', 'TypeScript', 'PostgreSQL', 'Claude API'],
  })
}
