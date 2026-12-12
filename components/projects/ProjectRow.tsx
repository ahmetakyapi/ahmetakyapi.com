import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { ArmedMorph } from '@/components/projects/ArmedMorph'
import { BrowserFrame } from '@/components/projects/BrowserFrame'
import { ProjectCover } from '@/components/projects/ProjectCover'
import { badgeLabel, liveUrl, splitLead } from '@/components/projects/project-text'
import { PointerLight } from '@/components/site/PointerLight'
import type { Project } from '@/lib/content/types'

/**
 * /projeler dizininin iki satır biçimi. Görünüm projects.css'te
 * (`.pfeat*`, `.prow*`); burada yalnızca yapı.
 *
 * Satırın tamamı tıklanır ama bağlantı YALNIZ adda: erişilebilir adı proje
 * adı olsun, açıklamanın tamamı değil. Bağlantının `::after` katmanı satırı
 * örter, odak halkası da o katmanda.
 *
 * Morf (`project-${slug}`) satırın görselinden detayın kahramanına; ad
 * yalnız TIKLANINCA takılır (ArmedMorph'taki gerekçe: dizinde aynı anda
 * görünen başka bir satır yanlış çift kurmasın).
 */
const LINK =
  'after:absolute after:inset-0 after:z-10 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-line-focus focus-visible:after:outline-solid'

/** Öne çıkan kartta halka İÇERİDE: `.tint-card` taşanı kırpıyor, dışarı
    çizilen halka hiç görünmüyordu. */
const FEATURED_LINK = LINK.replace('focus-visible:after:outline-offset-2', 'focus-visible:after:-outline-offset-2')

/** Satırda gösterilen teknoloji sayısı; tamamı proje sayfasında. */
const STACK_PREVIEW = 2

/** Canlı site bağlantısı satırın `::after` katmanının ÜSTÜNDE (z-20): satırın
    geri kalanı detaya, bu bağlantı doğrudan siteye götürür. İç içe bağlantı yok. */
const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const

/** Öne çıkan proje: büyük ad, tek cümle, yanında görünür ekran görüntüsü. */
export function FeaturedRow({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { lead } = splitLead(project.description)
  const site = liveUrl(project)
  return (
    <li className="pfeat" data-group={project.group} style={{ '--card-tint': project.tint ?? project.accent } as CSSProperties}>
      <ArmedMorph
        name={`project-${project.slug}`}
        className="pfeat-in tint-card edge-lit reveal group relative"
        coverClassName="pfeat-cover"
        coverHidden
        content={
          <>
            <span aria-hidden="true" className="tint-card-glow" />
            <PointerLight />
            <div className="pfeat-text">
              <p className="tint-card-kicker">
                {project.category}
                {project.badge !== 'Canlı' ? <span> · {badgeLabel(project.badge)}</span> : null}
              </p>
              <h3 className="pfeat-title tint-card-title mt-4">
                <Link href={`/projeler/${project.slug}`} transitionTypes={['nav-forward']} className={FEATURED_LINK}>
                  {project.title}
                </Link>
              </h3>
              <p className="pfeat-lead">{lead}</p>
              <div className="pfeat-more flex flex-wrap gap-2">
                <span className="tint-card-btn" aria-hidden="true">
                  Projeyi İncele
                  <ArrowRight className="size-4" />
                </span>
                {site ? (
                  <a href={site} {...EXTERNAL} className="tint-card-link relative z-20">
                    Siteyi Aç
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only"> ({project.title}, yeni sekmede açılır)</span>
                  </a>
                ) : null}
              </div>
            </div>
          </>
        }
        cover={
          <BrowserFrame url={site ?? project.github}>
            <ProjectCover project={project} morph="armed" priority={priority} alt="" className="rounded-none! border-0!" />
          </BrowserFrame>
        }
      />
    </li>
  )
}

/**
 * Listenin geri kalanı: ad, tek cümle ve kategori. Masaüstünde (ince
 * imleç) görsel gizli ve satırın üstünde durulunca imleci izleyen önizleme
 * olarak belirir (PreviewFollow); dokunmatikte satırın başında küçük görsel.
 *
 * Sağdaki ok bir DÜĞME GİBİ çizilir ama bağlantı değildir: satırın tamamı
 * bağlantının `::after` katmanıyla tıklanır, ok da o katmanın altında.
 * 9 Ekim 2026: üzerine gelince ada verilen `translate` adı taşıyan h3'ü
 * katmanın kapsayıcısı yapıyor, katman adın kutusuna büzülüyor ve ok
 * tıklanmıyordu. Satırda artık hiçbir ata dönüşüm taşımıyor; hareket
 * yalnız okta (bağlantının atası değil, kardeşi).
 */
export function ProjectRow({ project }: { project: Project }) {
  const { lead } = splitLead(project.description)
  const site = liveUrl(project)
  return (
    <li className="prow" data-group={project.group} style={{ '--card-tint': project.tint ?? project.accent } as CSSProperties}>
      <ArmedMorph
        name={`project-${project.slug}`}
        className="prow-in row-sweep group relative"
        coverClassName="pprev"
        coverHidden
        content={
          <>
            <h3 className="prow-title">
              <Link href={`/projeler/${project.slug}`} transitionTypes={['nav-forward']} className={LINK}>
                {project.title}
              </Link>
            </h3>
            <p className="prow-lead">{lead}</p>
            <p className="prow-meta">
              <span className="prow-cat">
                {project.category}
                {project.badge !== 'Canlı' ? <span className="prow-badge">{badgeLabel(project.badge)}</span> : null}
              </span>
              <span className="prow-stack">{project.tags.slice(0, STACK_PREVIEW).join(', ')}</span>
              {site ? (
                <a href={site} {...EXTERNAL} className="prow-live relative z-20">
                  Siteyi Aç
                  <ArrowUpRight aria-hidden="true" />
                  <span className="sr-only"> ({project.title}, yeni sekmede açılır)</span>
                </a>
              ) : null}
            </p>
            <span className="prow-arrow" aria-hidden="true">
              <span>Projeyi İncele</span>
              <ArrowRight />
            </span>
          </>
        }
        cover={
          <ProjectCover
            project={project}
            morph="armed"
            alt=""
            sizes="(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) 22rem, 9rem"
          />
        }
      />
    </li>
  )
}
