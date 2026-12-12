import { SiteSearch } from '@/components/site/SiteSearch'
import type { Metadata } from 'next'
import { Logo } from '@/components/site/Logo'
import { NotFoundSearch, NotFoundSuggest, type SuggestTarget } from '@/components/site/NotFoundSuggest'
import { ButtonLink } from '@/components/ui/Button'
import { blogPosts } from '@/lib/content/posts'
import { projects } from '@/lib/content/projects'

export const metadata: Metadata = { title: 'Sayfa Bulunamadı' }

/**
 * 404: ana sayfa, projeler ve blog bağlantıları. Eski sürümdeki "glitch" animasyonu
 * istemci bileşeniydi ve yalnızca süs için JavaScript yüklüyordu.
 *
 * Bu sayfa (site) kabuğunun DIŞINDA çizilir (kök not-found), o yüzden
 * atlama bağlantısının hedefi burada kendi `<main>`i.
 *
 * Altta "Bunu mu arıyordun?" (NotFoundSuggest): adrese en çok benzeyen
 * proje ya da yazı. İstemciye yalnız başlık, adres ve slug gider. Blok
 * `relative`: öneri altına asılır, ortalanmış blok yerinden oynamaz.
 */
const SUGGEST_TARGETS: SuggestTarget[] = [
  ...projects.map((p) => ({ title: p.title, href: `/projeler/${p.slug}`, slug: p.slug, kind: 'Proje' as const })),
  ...blogPosts.map((p) => ({ title: p.title, href: `/blog/${p.slug}`, slug: p.slug, kind: 'Yazı' as const })),
]

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="site-status mx-auto grid min-h-dvh max-w-2xl place-items-center px-4 py-16 text-center">
      <SiteSearch />
      <div className="relative w-full min-w-0">
        <div className="missed-route" aria-hidden="true">
          <span>4</span>
          <span className="missed-orbit"><Logo size={48} /></span>
          <span>4</span>
        </div>
        <h1 className="mt-6 text-display font-semibold tracking-[-0.04em]">
          <span className="sr-only">404 </span>Sayfa Bulunamadı
        </h1>
        <p className="mt-4 text-base text-body">Bağlantı değişmiş olabilir. Aradığın projeyi veya yazıyı adıyla bulabilirsin.</p>
        <NotFoundSearch />
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <ButtonLink href="/" variant="primary">Ana Sayfa</ButtonLink>
          <ButtonLink href="/projeler">Projeler</ButtonLink>
          <ButtonLink href="/blog" variant="ghost">Blog</ButtonLink>
        </div>
        <NotFoundSuggest targets={SUGGEST_TARGETS} />
      </div>
    </main>
  )
}
