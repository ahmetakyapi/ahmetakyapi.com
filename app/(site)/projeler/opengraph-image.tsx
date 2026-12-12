import { projects } from '@/lib/content/projects'
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/lib/og'

export const alt = 'Projeler · Ahmet Akyapı'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image() {
  return renderOgCard({
    eyebrow: 'Projeler',
    title: 'Uygulamalarım, oyunlarım ve araçlarım',
    subtitle: 'Açılış Zili, Sek-Sek, DigyNotes ve Nimbstia’yı nasıl geliştirdim? Her projenin kendi sayfasında görselleri ve teknik ayrıntıları bulabilirsin.',
    badges: [`${projects.length} Proje`, 'Next.js', 'TypeScript'],
  })
}
