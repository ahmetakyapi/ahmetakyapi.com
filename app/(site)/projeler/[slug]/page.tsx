import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Monitor, Search, Smartphone } from 'lucide-react'
import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArmedMorph } from '@/components/projects/ArmedMorph'
import { BrowserFrame } from '@/components/projects/BrowserFrame'
import { CityRoutes } from '@/components/projects/CityRoutes'
import { ProjectCover } from '@/components/projects/ProjectCover'
import { ShotViewer, type ViewerShot } from '@/components/projects/ShotViewer'
import { badgeLabel, liveLabel, liveUrl, projectSearchUrl, splitLead, titleCaseTr } from '@/components/projects/project-text'
import { BrandIcon } from '@/components/site/BrandIcon'
import { PageTransition } from '@/components/site/PageTransition'
import { buttonClass } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { KunyeLine } from '@/components/ui/Kunye'
import { ThemedImage } from '@/components/ui/ThemedImage'
import { blogPosts } from '@/lib/content/posts'
import { shotSources, type ShotSources } from '@/lib/content/project-shots'
import { getProjectBySlug, projects } from '@/lib/content/projects'
import type { Project } from '@/lib/content/types'
import { getOrderedProjects } from '@/lib/project-order'
import { SHOT_VIEWS, type ShotView } from '@/lib/project-shot'
import { formatPostDate, readingTime } from '@/lib/reading-time'
import {
  ALTERNATES_BASE,
  OPEN_GRAPH_BASE,
  TWITTER_BASE,
  breadcrumbJsonLd,
  jsonLdHtml,
  projectDetailJsonLd,
} from '@/lib/seo'
import '../projects.css'

/*
 * Proje detayı. Sıra her projede aynı; envanteri eksik projede bölüm
 * DÜŞER, boş kutu kalmaz:
 *   kahraman görsel (morf hedefi, LCP) → ad + tek cümle → bilgi satırı
 *   (kategori, tech stack, bağlantılar) → proje hakkında (sayılar varsa
 *   metnin altında) → ekran görüntüleri (desktop-2, telefon; yoksa bölüm
 *   yok) → ilgili yazı (varsa) → sıradaki proje.
 *
 * Başlıklar düz Türkçe: "Vaka Çalışması", "Teknik Not", "Rakamlarla",
 * "Ekranlar" gibi çeviri kokan etiketler kalktı (3 Ekim 2026, sahibinin
 * isteği). Teknik not ayrı bir kutu değil, "Proje Hakkında"nın ikinci
 * paragrafı: kutu içinde kutu, okunacak tek bir metni ikiye bölüyordu.
 *
 * Bu segmentte `loading.tsx` YOK: varsa sayfa akışla gider ve `notFound()`
 * gerçek 404 üretemez (blog/[slug] ile aynı gerekçe).
 */

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps<'/projeler/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: 'Proje Bulunamadı' }

  const { lead } = splitLead(project.description)
  const url = `/projeler/${project.slug}`

  return {
    title: project.title,
    description: lead,
    alternates: { ...ALTERNATES_BASE, canonical: url },
    keywords: [project.category, ...project.tags, 'Ahmet Akyapı'],
    openGraph: {
      ...OPEN_GRAPH_BASE,
      title: `${project.title} · Ahmet Akyapı`,
      description: lead,
      url,
    },
    twitter: {
      ...TWITTER_BASE,
      title: `${project.title} · Ahmet Akyapı`,
      description: lead,
    },
  }
}

const SECOND_SCREENS: Record<string, string> = {
  'acilis-zili': 'Sektörler ve Temalar',
  'sek-sek': 'İstanbul · Boğaz Kıyısı',
  digynotes: 'Tanıtım Sayfası',
  'ehliyet-kampi': 'Deneme Sınavları',
  'ahmetakyapi-com': 'Proje Arşivi',
  nimbstia: 'Pastia · Pano Geçmişi',
  derinay: 'Klinik Paneli',
  mimio: 'Günlük Seans Programı',
  'onepiece-hub': 'Grand Line Rotası',
  elevenforge: 'Canlı Maç Anlatımı',
  keskealsaydim: 'Günün Piyasa Özeti',
  harfiyen: 'Günlük Sıralama',
  karalama: 'Oyunun Hikâyesi',
  'ramazan-vakitleri': 'Günün Tüm Vakitleri',
  'dungeon-mates': 'Minotor Karşılaşması',
  'dev-starter': 'Pusula · Pano',
}

function shotText(project: Project, view: ShotView, src: ShotSources) {
  const { title, slug } = project
  if (view === 'mobile') {
    if (slug === 'ehliyet-kampi') return { label: 'Telefonda Sınav', alt: 'Ehliyet Kampı’nda deneme sınavının ilk sorusu ve cevap seçenekleri' }
    if (slug === 'sek-sek') return { label: 'Yatay Telefon', alt: 'İstanbul bölümünde yön, hızlanma ve zıplama düğmeleri' }
    return src.width > src.height
      ? { label: 'Yatay Telefon', alt: `${title} telefonda yatay görünüm` }
      : { label: 'Telefon', alt: `${title} telefonda` }
  }
  if (slug === 'nimbstia' && view === 'desktop-3') {
    return { label: 'Panestia · Pencere Düzenleri', alt: 'Panestia’da uygulama pencerelerini yan yana yerleştirme seçenekleri' }
  }
  if (view === 'desktop-2') {
    if (slug === 'sek-sek') return { label: SECOND_SCREENS[slug], alt: 'Galata Kulesi’nin önünde Uktun ve simit arabası' }
    const label = SECOND_SCREENS[slug] ?? 'Uygulama Detayı'
    return { label, alt: `${title} · ${label}` }
  }
  if (slug === 'sek-sek') return { label: 'Yolculuğa Başla', alt: 'Sek-Sek’in açılışında İstanbul manzarası ve dört yolculuk defteri' }
  if (slug === 'digynotes') return { label: 'Not Defteri', alt: 'DigyNotes’ta Perfect Days filminin ve son notların yer aldığı kişisel arşiv' }
  if (slug === 'nimbstia') return { label: 'macOS Panelleri', alt: 'Nimbstia’nın pano geçmişi ve menü çubuğundaki durum paneli' }
  if (slug === 'ehliyet-kampi') return { label: 'Tanıtım', alt: 'Ehliyet Kampı tanıtımı. Deneme sınavı 50 soru ve 45 dakika.' }
  return { label: 'Ana Ekran', alt: `${title} ana ekranı` }
}

/**
 * Masaüstü, telefon ve uygulama panelleri yan yana aynı yükseklikte bitsin:
 * sütun oranı iki görüntünün en-boy oranlarının oranı.
 * 2160×1350 (0,625) ve 780×1688 (2,164) → 3,46 : 1.
 */
function galleryColumns(desktop: { width: number; height: number }, mobile: { width: number; height: number }) {
  const ratio = mobile.height / mobile.width / (desktop.height / desktop.width)
  return `minmax(0, ${ratio.toFixed(3)}fr) minmax(0, 1fr)`
}

export default async function ProjectPage({ params }: PageProps<'/projeler/[slug]'>) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const ordered = getOrderedProjects(projects)
  const position = ordered.findIndex((p) => p.slug === project.slug)
  const next = ordered[(position + 1) % ordered.length]
  const previous = ordered[(position + ordered.length - 1) % ordered.length]
  const { lead, rest } = splitLead(project.description)
  const post = project.postSlug ? blogPosts.find((p) => p.slug === project.postSlug) : undefined

  const shots = SHOT_VIEWS.flatMap((view) => {
    const src = shotSources(project.slug, view)
    if (!src) return []
    const { alt, label } = shotText(project, view, src)
    return [{ view, src, alt, label, caption: `${project.title} · ${label}` }]
  })
  /* Büyütülen görüntü asıl dosya: küçük kopyalar (srcSet) pencereye gitmez. */
  const viewerShots: ViewerShot[] = shots.map(({ src: { light, dark, width, height }, alt, caption }) => ({ light, dark, width, height, alt, caption }))
  const hasHeroShot = shots[0]?.view === 'desktop'
  const gallery = shots.slice(1)
  const [left, right] = gallery
  const pair = !!right && right.src.width > right.src.height
  const site = liveUrl(project)

  return (
    <PageTransition>
      <div className="scroll-progress" aria-hidden="true" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml([
          projectDetailJsonLd(project),
          breadcrumbJsonLd([
            { name: 'Ana Sayfa', path: '/' },
            { name: 'Projeler', path: '/projeler' },
            { name: project.title, path: `/projeler/${project.slug}` },
          ]),
        ])}
      />
      {viewerShots.length > 0 ? <ShotViewer shots={viewerShots} /> : null}

      {/* `.phero-scope` kahramanın DOĞRUDAN ebeveyni ve sayfanın tamamını
          kaplıyor: geçiş sürerken kahraman burada yapışkan (projects.css). */}
      <div
        className="phero-scope"
        style={{
          '--project-tone': project.tint ?? project.accent,
          '--project-ratio': hasHeroShot ? shots[0].src.width / shots[0].src.height : undefined,
        } as CSSProperties}
      >
        <Container size="default" className="pt-4 sm:pt-5">
          <nav aria-label="Projeler arasında gezin" className="phero-frame project-nav">
            <Link href="/projeler" transitionTypes={['nav-back']} className="project-back">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Tüm Projeler
            </Link>
            {ordered.length > 1 ? (
              <div className="project-neighbors">
                <Link href={`/projeler/${previous.slug}`} transitionTypes={['nav-back']} aria-label={`Önceki proje, ${previous.title}`} title={previous.title}>
                  <ChevronLeft aria-hidden="true" />
                </Link>
                <span className="project-position">
                  {String(position + 1).padStart(2, '0')} <span>/</span> {String(ordered.length).padStart(2, '0')}
                </span>
                <Link href={`/projeler/${next.slug}`} transitionTypes={['nav-forward']} aria-label={`Sonraki proje, ${next.title}`} title={next.title}>
                  <ChevronRight aria-hidden="true" />
                </Link>
              </div>
            ) : null}
          </nav>
        </Container>

        {/* Kahraman: dizinden morf eden görsel, LCP. Genişliği ekran
            yüksekliğine bağlı (projects.css → .phero-frame): ad ilk ekranda. */}
        <Container size="default" className="phero mt-3 sm:mt-4">
          <div className="phero-frame">
            {hasHeroShot ? (
              <BrowserFrame url={site ?? project.link ?? project.github}>
                <button type="button" data-shot={0} className="shot-zoom group relative block w-full" aria-label={`${shots[0].alt}, büyüt`}>
                  <ProjectCover project={project} alt={shots[0].alt} morph priority className="rounded-none! border-0!" />
                  <ZoomHint />
                </button>
              </BrowserFrame>
            ) : (
              <ProjectCover project={project} morph priority />
            )}
          </div>
        </Container>

      <article aria-labelledby="proje-adi">
        <Container size="default">
          {/* İki sütun: solda ad, tek cümle ve eylemler; sağda künye. Eskiden künye
              başlığın ALTINDA iki geniş sütundu, başlığın yanı boş kalıyordu
              (18 Kasım 2026, sahibinin itirazı). Dar ekranda alt alta. */}
          {/* Genişlik kahraman görselle aynı (.phero-frame: ekran yüksekliğine bağlı); künyenin sağ kenarı görselin kenarında biter. */}
          <header className="phero-frame psummary mt-7 grid gap-7 sm:mt-10 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="min-w-0 lg:col-span-7">
              <h1
                id="proje-adi"
                // Boşluksuz uzun ad ("ahmetakyapi.com") yedi sütunluk alana sığmıyor, satıra da kırılamıyor: bir kademe küçük.
                className="display-ink pdetail-title"
                data-long={isLongTitle(project.title) || undefined}
              >
                {project.title}
              </h1>
              <p className="mt-4 max-w-[46ch] text-read text-body sm:text-lead">{lead}</p>
              <ProjectLinks project={project} />
            </div>
            <ProjectFacts project={project} live={Boolean(site)} />
          </header>
        </Container>

        {rest || project.detail || project.stats?.length ? (
          <Container as="section" size="default" aria-labelledby="hakkinda" className="mt-16 sm:mt-24">
            <div className="project-story">
              <h2 id="hakkinda" className="project-subhead ink">
                Proje Hakkında
              </h2>
              <div className="max-w-[68ch] space-y-5 text-read text-body">
                {rest ? <p>{rest}</p> : null}
                {project.detail ? <p>{project.detail}</p> : null}
                {project.explore && (
                  <nav aria-label={`${project.title} bağlantıları`} className="flex flex-wrap gap-x-5 gap-y-1">
                    {project.explore.map(({ title, path }) => (
                      <a
                        key={path}
                        className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-primary-ink underline decoration-primary/35 underline-offset-4 hover:decoration-current"
                        href={new URL(path, project.link).href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {title}<span className="sr-only"> (yeni sekmede açılır)</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    ))}
                  </nav>
                )}
                {project.onlyDark ? (
                  <p className="text-base text-muted">
                    Uygulama yalnızca koyu temada çalışıyor.
                  </p>
                ) : null}
              </div>
              {project.stats?.length ? (
                <dl className="pstats reveal grid grid-cols-3 gap-3">
                  {project.stats.map((stat) => (
                    <div key={stat.label} className="flex min-w-0 flex-col">
                      <dt className="order-2 mt-2 text-sm text-body">{titleCaseTr(stat.label)}</dt>
                      <dd className="order-1 font-mono text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-semibold tracking-[-0.06em] text-primary-ink">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </Container>
        ) : null}

        {slug === 'sek-sek' && <CityRoutes url={project.link} />}

        {gallery.length > 0 ? (
          <Container as="section" size="default" aria-labelledby="ekran-goruntuleri" className="mt-16 sm:mt-24">
            <h2 id="ekran-goruntuleri" className="project-subhead ink">
              Ekran Görüntüleri
            </h2>
            <div
              className="pgallery mt-6 grid items-start gap-4 sm:gap-6"
              style={left && right ? { ['--gallery-cols' as string]: galleryColumns(left.src, right.src) } : undefined}
            >
              {gallery.map((shot, index) => (
                <GalleryShot
                  key={shot.view}
                  index={index + 1}
                  shot={shot}
                  layout={pair ? 'pair' : shot.view === 'mobile' ? 'portrait' : 'desktop'}
                />
              ))}
            </div>
          </Container>
        ) : null}

        {post ? (
          <Container as="section" size="default" aria-labelledby="ilgili-yazi" className="mt-16 sm:mt-24">
            <h2 id="ilgili-yazi" className="project-subhead ink">
              Bu Projeyle İlgili Yazı
            </h2>
            <div className="project-related edge-lit reveal group relative mt-6 grid gap-4 rounded-card border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:p-8">
              <div className="min-w-0">
                <h3 className="ink ink-hover text-title font-semibold tracking-[-0.02em] text-strong sm:text-[1.625rem] sm:leading-[1.2]">
                  <Link
                    href={`/blog/${post.slug}`}
                    transitionTypes={['nav-forward']}
                    className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-line-focus focus-visible:after:outline-solid"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 max-w-[60ch] text-base text-body">{post.excerpt}</p>
                <KunyeLine className="mt-4" items={[formatPostDate(post.date), `${readingTime(post)} Okuma`]} />
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-ink" aria-hidden="true">
                Yazıyı Oku
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Container>
        ) : null}
      </article>

      {next && next.slug !== project.slug ? <NextProject project={next} /> : null}
      </div>
    </PageTransition>
  )
}

function isLongTitle(title: string) {
  return title.length > 13 && !title.includes(' ')
}

/** Etiketler, aynı teknolojiyi kullanan projelerin süzülmüş dizinine gider. */
function ProjectFacts({ project, live }: { project: Project; live: boolean }) {
  return (
    <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-5 border-t border-line pt-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pb-1 lg:pl-8">
      <div className="min-w-0">
        <dt className="text-small font-medium text-muted">Kategori</dt>
        <dd className="mt-1.5 text-base text-strong">{project.category}</dd>
      </div>
      {project.badge ? (
        <div className="min-w-0">
          <dt className="text-small font-medium text-muted">Durum</dt>
          <dd className="mt-1.5 inline-flex items-center gap-2 text-base text-strong">
            {live ? <span aria-hidden="true" className="size-2 rounded-full bg-success" /> : null}
            {badgeLabel(project.badge)}
          </dd>
        </div>
      ) : null}
      <div className="col-span-2 min-w-0 lg:col-span-1">
        <dt className="text-small font-medium text-muted">Teknolojiler</dt>
        <dd className="mt-2.5">
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={projectSearchUrl(tag)}
                  prefetch={false}
                  className="project-tag"
                  aria-label={`${tag} kullanan projeleri göster`}
                >
                  {tag}
                  <Search aria-hidden="true" className="size-3.5 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </dd>
      </div>
    </dl>
  )
}

function ZoomHint() {
  return (
    <span
      aria-hidden="true"
      className="zoom-hint absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface-solid text-strong shadow-raised sm:right-4 sm:bottom-4 sm:size-10"
    >
      <Maximize2 className="size-4" />
    </span>
  )
}

/* Dikey telefonlar dar sütunda kalır. Yatay çekimde her iki görsel de
   satırın yaklaşık yarısını, telefonda ise tamamını kullanır. */
const GALLERY_SIZES = {
  desktop: '(min-width: 72rem) 52rem, (min-width: 640px) 75vw, 100vw',
  portrait: '(min-width: 72rem) 15rem, (min-width: 640px) 21vw, 15rem',
  pair: '(min-width: 72rem) 39rem, (min-width: 640px) 55vw, 100vw',
} as const

function GalleryShot({
  index,
  shot,
  layout,
}: {
  index: number
  shot: { view: ShotView; src: ShotSources; alt: string; label: string }
  layout: keyof typeof GALLERY_SIZES
}) {
  return (
    <button
      type="button"
      data-shot={index}
      aria-label={`${shot.alt}, büyüt`}
      className={layout === 'portrait' ? 'shot-zoom group relative mx-auto max-w-[15rem] sm:not-only:max-w-none' : 'shot-zoom group relative'}
    >
      <span className="shot-reveal relative block overflow-hidden rounded-card border border-line bg-surface-sunken shadow-raised">
        <ThemedImage {...shot.src} alt={shot.alt} sizes={GALLERY_SIZES[layout]} />
        <ZoomHint />
      </span>
      <span aria-hidden="true" className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-body">
        {shot.view === 'mobile' ? (
          <Smartphone className={layout === 'pair' ? 'size-4 rotate-90' : 'size-4'} />
        ) : (
          <Monitor className="size-4" />
        )}
        {shot.label}
      </span>
    </button>
  )
}

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const

/**
 * Başlığın hemen altında, ilk bakışta görünen eylemler: canlı site birincil
 * buton, kaynak kod ikincil. Eskiden künyenin üçüncü sütununda altı çizili
 * küçük bağlantılardı ve gözden kaçıyordu.
 */
function ProjectLinks({ project }: { project: Project }) {
  const site = liveUrl(project)
  if (!site && !project.github) return null
  return (
    <div className="project-actions mt-6 flex flex-wrap gap-3">
      {site ? (
        <a href={site} {...EXTERNAL} className={buttonClass({ variant: 'primary', size: 'lg' })}>
          {liveLabel(project)}
          <ArrowUpRight aria-hidden="true" />
          <span className="sr-only"> (yeni sekmede açılır)</span>
        </a>
      ) : null}
      {project.github ? (
        <a href={project.github} {...EXTERNAL} className={buttonClass({ variant: site ? 'secondary' : 'primary', size: 'lg' })}>
          <BrandIcon name="github" size={16} />
          Kaynak Kod
          <span className="sr-only"> (yeni sekmede açılır)</span>
        </a>
      ) : null}
    </div>
  )
}

/**
 * Sıradaki proje: yönlü geçiş (`nav-forward`, içerik sola kayar) ve küçük
 * resim sonraki sayfanın kahramanına morf eder. Bu sayfada iki ad var:
 * kahraman (`project-<bu>`) ve bu küçük resim (`project-<sonraki>`); ikisi
 * farklı, kural (bir ad bir öğe) korunuyor. Küçük resmin adı yalnız
 * tıklanınca takılır (ArmedMorph'taki gerekçe).
 */
function NextProject({ project }: { project: Project }) {
  const { lead } = splitLead(project.description)
  return (
    <Container
      as="section"
      size="default"
      aria-labelledby="sonraki-proje"
      style={{ '--project-tone': project.tint ?? project.accent } as CSSProperties}
      className="mt-16 pb-16 sm:mt-24 sm:pb-24"
    >
      <ArmedMorph
        name={`project-${project.slug}`}
        className="pcard edge-lit reveal group relative grid gap-6 rounded-card p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
        coverClassName="pcard-cover lg:col-span-5"
        content={
          <div className="min-w-0 lg:col-span-7">
            {/* Etiket başlığın içinde de var (gizli): bölge ve başlık listesinde
                yalnız öteki projenin adı okunuyordu. */}
            <p className="text-sm font-medium text-body" aria-hidden="true">
              Sıradaki Proje
            </p>
            <h2 id="sonraki-proje" className="pdetail-title ink ink-hover mt-2" data-long={isLongTitle(project.title) || undefined}>
              <span className="sr-only">Sıradaki Proje: </span>
              <Link
                href={`/projeler/${project.slug}`}
                transitionTypes={['nav-forward']}
                className="after:absolute after:inset-0 after:z-10 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-line-focus focus-visible:after:outline-solid"
              >
                {project.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-[52ch] text-base text-body">{lead}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-ink" aria-hidden="true">
              Projeyi İncele
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        }
        coverHidden
        cover={<ProjectCover project={project} morph="armed" alt="" />}
      />
    </Container>
  )
}
