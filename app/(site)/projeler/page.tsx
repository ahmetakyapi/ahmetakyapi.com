import type { Metadata } from 'next'
import { Suspense } from 'react'
import { FilterTabs, ProjectFilter } from '@/components/projects/ProjectFilter'
import { PreviewFollow } from '@/components/projects/PreviewFollow'
import { FeaturedRow, ProjectRow } from '@/components/projects/ProjectRow'
import { FILTER_PARAM, LIST_ID } from '@/components/projects/project-text'
import { PageTransition } from '@/components/site/PageTransition'
import { Container } from '@/components/ui/Container'
import { SketchUnderline } from '@/components/ui/Sketch'
import { projects } from '@/lib/content/projects'
import { PROJECT_GROUPS, type ProjectGroup } from '@/lib/content/types'
import { getOrderedProjects } from '@/lib/project-order'
import { ALTERNATES_BASE, OPEN_GRAPH_BASE, breadcrumbJsonLd, collectionJsonLd, jsonLdHtml } from '@/lib/seo'
import './projects.css'

export const metadata: Metadata = {
  title: 'Projeler',
  description:
    'Açılış Zili, Mimio, One Piece Hub, Harfiyen ve diğerleri: Next.js, TypeScript ve Postgres ile geliştirdiğim canlı projeler.',
  alternates: { ...ALTERNATES_BASE, canonical: '/projeler' },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    title: 'Projeler · Ahmet Akyapı',
    description: 'Next.js, TypeScript ve Postgres ile geliştirdiğim canlı projeler.',
    url: '/projeler',
  },
}

/*
 * Proje dizini: EDİTORYAL LİSTE, kart ızgarası değil.
 *
 * On üç eş ağırlıklı kart (görsel + ad + kategori + açıklama + üç etiket)
 * göz için on üç ayrı karar demekti ve hangisinin önemli olduğu
 * okunmuyordu. Şimdi iki kademe var:
 *   - öne çıkan üç proje: dev ad, tek cümle, yanında görünür ekran görüntüsü;
 *   - geri kalanlar: tek satırlık ad + kategori. Masaüstünde görsel, satırın
 *     üstünde durulunca imleci izleyen bir önizleme olarak belirir;
 *     telefonda satırın başında küçük görsel olarak hep görünür.
 *
 * Süzgeç her iki kademeyi de süzer. Seçili kümede öne çıkan proje yoksa
 * (Oyunlar, Araçlar) üstteki bölüm ve "Diğer Projeler" başlığı kalkar;
 * kurallar burada, veriden üretiliyor (kümeler değişince elle güncellenmez).
 */
export default function ProjectsPage() {
  const ordered = getOrderedProjects(projects)
  const featured = ordered.filter((p) => p.featured)
  const rest = ordered.filter((p) => !p.featured)
  const jump = featured.length > 0 && rest.length > 0

  const counts = Object.fromEntries([
    ['all', projects.length],
    ...PROJECT_GROUPS.map((g) => [g, projects.filter((p) => p.group === g).length]),
  ]) as Record<ProjectGroup | 'all', number>

  return (
    <PageTransition>
      <div className="scroll-progress" aria-hidden="true" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml([
          breadcrumbJsonLd([
            { name: 'Ana Sayfa', path: '/' },
            { name: 'Projeler', path: '/projeler' },
          ]),
          collectionJsonLd({
            name: 'Projeler',
            path: '/projeler',
            items: ordered.map((p) => ({ name: p.title, url: `/projeler/${p.slug}` })),
          }),
        ])}
      />
      <style>{sectionRules(featured.map((p) => p.group), rest.map((p) => p.group))}</style>

      <Container as="section" size="wide" className="page-top pb-4 pt-10 sm:pb-8 sm:pt-16" aria-labelledby="projeler-baslik">
        <header className="projects-heading">
          <h1 id="projeler-baslik" className="page-title">
            <span className="sketch-host">
              <span className="display-ink">Projeler</span>
              <SketchUnderline />
            </span>
          </h1>
          <p className="page-lead">
            Borsa takibinden klinik panellere, çok oyunculu oyunlardan küçük araçlara kadar kendi geliştirdiğim
            ürünler. Hepsinin kodu açık.
          </p>
        </header>

        <div className="project-tools mt-8 sm:mt-10">
          <Suspense fallback={<FilterTabs active={null} counts={counts} jump={jump} />}>
            <ProjectFilter counts={counts} jump={jump} />
          </Suspense>
        </div>

        {/* Süzülmüş adres (`?kategori=oyun`) doğrudan açılınca süzgeç ilk
            boyamadan ÖNCE uygulanır (THEME_SCRIPT ile aynı yol). Önceden
            liste önce tamamıyla çiziliyor, ada yüklenince öne çıkanlar
            kalkıp liste yukarı zıplıyordu (CLS 0,36–0,49). Sayfa statik
            kalır; istemcide gezinmede bu betik çalışmaz, ProjectFilter yazar. */}
        <div id={LIST_ID} className="pscope mt-5 sm:mt-7" suppressHydrationWarning>
          <script dangerouslySetInnerHTML={{ __html: FILTER_SCRIPT }} />
          <section aria-labelledby="one-cikanlar" className="pfeat-section">
            <h2 id="one-cikanlar" className="sr-only">
              Öne Çıkan Projeler
            </h2>
            <ol className="pfeat-list">
              {featured.map((project, i) => (
                <FeaturedRow key={project.slug} project={project} priority={i === 0} />
              ))}
            </ol>
          </section>

          <section aria-label="Proje listesi" className="prest-section">
            {/* Bölüm başlığı satırlardan AYRI bir sesle: düz mavi, çizgi ve sayıyla.
                9 Ekim 2026: önceden satır adlarıyla aynı mavi degrade ve aynı
                puntodaydı; listenin ilk satırı gibi okunuyor, "Diğer Projeler"
                adlı bir proje varmış gibi duruyordu. Aynı gün: altındaki açıklama
                kalktı, başlık tek başına ve daha büyük puntoda duruyor; mono yazı
                da kalktı, gövde yazısıyla okunuyor. */}
            <header className="prest-head">
              {/* Sayı süzgeçle değişir: her küme için ayrı rozet, görüneni CSS
                  seçer (sectionRules). JavaScript yoksa yalnız toplam. */}
              <h2 id="diger-projeler" tabIndex={-1} className="prest-title">
                Diğer Projeler
                <span className="prest-count" data-for="all">
                  {rest.length}
                </span>
                {PROJECT_GROUPS.map((group) => (
                  <span key={group} className="prest-count" data-for={group}>
                    {rest.filter((p) => p.group === group).length}
                  </span>
                ))}
              </h2>
            </header>
            <ol className="prow-list">
              {rest.map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
            </ol>
          </section>
          <PreviewFollow targetId={LIST_ID} />
        </div>
      </Container>
    </PageTransition>
  )
}

/**
 * Seçili kümede hiç öğesi kalmayan bölümü gizleyen kurallar. Öne çıkanlar
 * bölümü boşsa "Diğer Projeler" başlığı da kalkar: üstünde bir şey yokken
 * "diğer" demek anlamsız. Başlığın sayısı da burada: yalnız seçili kümenin
 * rozeti görünür.
 */
function sectionRules(featuredGroups: readonly ProjectGroup[], restGroups: readonly ProjectGroup[]) {
  return PROJECT_GROUPS.map((group) => {
    const on = `.pscope[data-filter="${group}"]`
    const rules: string[] = [
      `.pscope:not([data-filter="${group}"]) .prest-count[data-for="${group}"]{display:none}`,
      `${on} .prest-count[data-for="all"]{display:none}`,
    ]
    if (!featuredGroups.includes(group)) rules.push(`${on} .pfeat-section{display:none}`, `${on} .prest-head{display:none}`)
    if (!restGroups.includes(group)) rules.push(`${on} .prest-section{display:none}`)
    return rules.join('')
  }).join('')
}

/** Listenin ilk çocuğu olarak çalışır: kabı `currentScript`in ebeveyni. */
const FILTER_SCRIPT = `(function(){try{var v=new URLSearchParams(location.search).get(${JSON.stringify(FILTER_PARAM)});if(${JSON.stringify(PROJECT_GROUPS)}.indexOf(v)>-1)document.currentScript.parentElement.setAttribute("data-filter",v)}catch(e){}})()`
