import { ViewTransition, type ReactNode } from 'react'
import { ArmedName } from '@/components/projects/ArmedMorph'
import { CoverArt } from '@/components/ui/CoverArt'
import { ThemedImage } from '@/components/ui/ThemedImage'
import { isDarkInk, shotSources } from '@/lib/content/project-shots'
import type { Project } from '@/lib/content/types'
import { DEFAULT_THEME } from '@/lib/theme'
import { cx } from '@/lib/utils'

/**
 * Projenin kapak görseli: dizin kartında, detayın kahramanında, "Sonraki
 * Proje"de ve ana sayfanın proje şeridinde AYNI bileşen. Aynı bileşen
 * olması morfun şartı: iki uçtaki kutu aynı oranda ve aynı köşede.
 *
 *   <ProjectCover project={p} morph="armed" />             // dizin satırı, Sıradaki Proje
 *   <ProjectCover project={p} morph priority />            // detay kahramanı (LCP)
 *
 * `morph`: kutu `project-${slug}` adlı paylaşılan öğe olur
 * (`share="morph" default="none"`). Bir sayfada bir ad YALNIZ BİR öğede;
 * aynı projeyi iki kez gösteren sayfa yalnız birine `morph` verir.
 * `"armed"`: ad yalnız çevreleyen ArmedMorph tıklanınca takılır.
 *
 * İki durum, envantere göre (lib/content/project-shots.ts):
 *  · ekran görüntüsü var: masaüstü görünümü, çekim oranında, temaya göre
 *  · görsel yok (ahmetakyapi.com): adın kendisinden tipografik kapak.
 *    Uydurma bir ekran çizilmez.
 */
type ProjectCoverProps = {
  project: Pick<Project, 'slug' | 'title'>
  morph?: boolean | 'armed'
  /** LCP adayı: yalnız varsayılan temanın görseli öncelik alır. */
  priority?: boolean
  className?: string
  /** Görselin alt metni; verilmezse projenin adından kurulur. */
  alt?: string
  /** Yuvanın genişliği (srcset seçimi); küçük önizlemeler için. */
  sizes?: string
}

/* Öne çıkanlar ve Sıradaki Proje, kahramanla aynı kopyayı önbelleğe alır.
   Küçük satırlar ise kendi ölçülerini verir. Onlarca önizleme için bütün
   tam boy görüntüleri indirmek yerine yalnız açılan detayda büyütülür. */
const HERO_SIZES = '(min-width: 72rem) 72rem, 100vw'

const FRAME = 'relative overflow-hidden rounded-card border border-line bg-surface-sunken'

function Morph({ name, on, children }: { name: string; on: boolean | 'armed'; children: ReactNode }) {
  if (!on) return <>{children}</>
  if (on === 'armed') return <ArmedName>{children}</ArmedName>
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  )
}

export function ProjectCover({
  project,
  morph = false,
  priority = false,
  className,
  alt,
  sizes = HERO_SIZES,
}: ProjectCoverProps) {
  const name = `project-${project.slug}`
  const shot = shotSources(project.slug, 'desktop')
  const theme = priority ? DEFAULT_THEME : undefined

  if (shot) {
    return (
      <Morph name={name} on={morph}>
        <div
          className={cx(FRAME, className)}
          style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
          data-dark-ink={isDarkInk(project.slug) || undefined}
        >
          <ThemedImage
            {...shot}
            alt={alt ?? `${project.title} ana ekranı`}
            sizes={sizes}
            priority={priority}
            theme={theme}
            className="pcover-img size-full object-cover object-top"
          />
        </div>
      </Morph>
    )
  }

  /* Görsel yok: hareketli tipografik sahne (CoverArt). */
  return (
    <Morph name={name} on={morph}>
      <div
        role="img"
        aria-label={alt ?? `${project.title} kapağı`}
        className={cx(FRAME, 'aspect-[16/10]', className)}
      >
        <CoverArt word={project.title} kicker="Portfolyo ve Blog" />
      </div>
    </Morph>
  )
}
