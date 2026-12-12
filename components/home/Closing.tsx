import { ArrowUpRight } from 'lucide-react'
import { MaskTitle } from '@/components/home/MaskTitle'
import { BrandIcon } from '@/components/site/BrandIcon'
import { PauseOffscreen } from '@/components/site/PauseOffscreen'
import { Container } from '@/components/ui/Container'
import { CopyButton } from '@/components/ui/CopyButton'
import { EMAIL, SOCIAL_LINKS } from '@/lib/nav'
import type { HomeContent } from '@/lib/site-content'

/* Başlıklardaki el çizgisinin devamı. SVG ölçeklense de çizgi kalınlığı
   sabit, hareket kapalıysa uçak ve rotası ilk karede yerinde. */
function PaperPlane() {
  return (
    <svg className="home-plane" viewBox="0 0 500 150" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M3 116C85 55 124 142 200 112C277 81 212 16 185 67C157 119 310 159 404 67"
        pathLength="1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
        strokeDasharray="1"
        vectorEffect="non-scaling-stroke"
      />
      <g strokeLinejoin="round" stroke="currentColor" strokeWidth="3">
        <path d="M382 45L490 9L446 104L420 65Z" fill="var(--surface-solid)" />
        <path d="M420 65L490 9L446 104Z" fill="var(--primary-wash)" />
        <path d="M420 65L415 92L432 81Z" fill="currentColor" />
        <path d="M382 45L490 9L409 59Z" fill="currentColor" />
      </g>
    </svg>
  )
}

export function Closing({ closing }: { closing: HomeContent['closing'] }) {
  return (
    <Container as="section" size="wide" aria-labelledby="iletisim" className="home-close pt-20 sm:pt-32">
      <span aria-hidden="true" className="home-close-aurora">
        <span />
        <span />
      </span>
      <PauseOffscreen />
      <div className="flex items-center justify-between gap-6">
        <h2 id="iletisim" tabIndex={-1} className="home-title home-title-xl home-close-title outline-none">
          <MaskTitle>{closing.title}</MaskTitle>
        </h2>
        <PaperPlane />
      </div>
      <div className="mt-8 grid gap-8 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="min-w-0">
          <p className="max-w-[32rem] text-lead text-body">{closing.text}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${EMAIL}`}
              className="home-close-mail inline-flex min-h-11 items-center gap-2 font-mono text-strong hover:text-primary-ink"
            >
              <span className="break-all">{EMAIL}</span>
              <ArrowUpRight className="size-[1em] shrink-0" aria-hidden="true" />
            </a>
            <CopyButton value={EMAIL} className="min-w-40">Adresi Kopyala</CopyButton>
          </div>
        </div>
        <ul className="flex flex-wrap items-center gap-2" aria-label="Sosyal bağlantılar">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-medium text-body hover:border-primary-soft hover:text-primary-ink"
              >
                <BrandIcon name={link.id} />
                {link.label}<span className="sr-only"> (yeni sekmede açılır)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  )
}
