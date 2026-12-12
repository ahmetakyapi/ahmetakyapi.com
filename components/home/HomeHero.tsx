import { ArrowDown, ArrowRight, CodeXml } from 'lucide-react'
import Link from 'next/link'
import { GlobeControls } from '@/components/home/GlobeControls'
import { ContactLink } from '@/components/home/ContactLink'
import { GlobeIsland } from '@/components/home/GlobeIsland'
import { LocalTime } from '@/components/home/LocalTime'
import { PauseOffscreen } from '@/components/site/PauseOffscreen'
import { PointerLight } from '@/components/site/PointerLight'
import { splitLead } from '@/components/projects/project-text'
import { ButtonLink } from '@/components/ui/Button'
import type { HomeContent } from '@/lib/site-content'

/**
 * Hero: "Gece Mavisi" (3 Ekim 2026, sahibinin üç yön taslağından seçtiği).
 *
 * İki kolon, ilk ekranın tamamı: solda kimlik (unvan, isim, tek cümle, iki
 * buton), sağda ilk sürümün etkileşimli küresi. Önceki tipografik hero
 * (kenardan kenara isim, harf harf ağırlık dalgası) "editör sitesi gibi"
 * okunuyordu; sağ yarıya Açılış Zili ekranı da denendi ve reddedildi:
 * hero tek bir projeyi öne çıkarmamalı.
 *
 * Telefonda tek kolon: metin üstte, küre altında kendi alanında. Küre
 * metnin ARKASINA konmaz; bir kez denendi ve harita gibi gürültü yaptı.
 *
 * İsim iki satır, her satır kendi maskesinden yükselir (home.css). Degrade
 * hareket eden öğenin KENDİSİNDE: `.display-ink` içindeki bir çocuğa
 * transform vermek onu boyama alanından çıkarıyor (globals.css → TUZAK).
 */
export function HomeHero({ home }: { home: HomeContent }) {
  const { lead, rest } = splitLead(home.intro)
  return (
    <section aria-labelledby="hero-baslik" className="home-hero">
      {/* İmlecin çevresinde noktalı ızgara aydınlanır (home.css → `.home-hero-spot`). */}
      <span aria-hidden="true" className="home-hero-spot" />
      <PointerLight bare />
      <PauseOffscreen />
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <p className="home-hero-eyebrow home-rise">
            <CodeXml aria-hidden="true" />
            {home.role}
          </p>
          <h1 id="hero-baslik" className="home-name">
            <span className="home-name-line">
              <span className="home-name-in home-name-1">{home.firstName}</span>
            </span>{' '}
            <span className="home-name-line">
              <span className="home-name-in home-name-2">{home.lastName}</span>
            </span>
          </h1>
          <p className="home-hero-lead home-rise">
            <strong>{lead}</strong>{' '}
            {rest}
          </p>
          <div className="home-hero-cta home-rise">
            <ButtonLink href="/projeler" variant="primary" size="lg">
              Projeleri Gör
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
            <ContactLink>İletişime Geç</ContactLink>
          </div>
        </div>

        <div className="home-hero-art">
          {/* Kare sunucuda çiziliyor: küre istemcide inince hiçbir şey kaymaz. */}
          <div className="home-globe-box">
            <svg className="home-globe-placeholder" viewBox="0 0 400 400" fill="none" aria-hidden="true">
              <circle cx="200" cy="200" r="150" fill="var(--globe-core-2)" />
              <g stroke="var(--globe-grid)" opacity=".55" transform="rotate(-20 200 200)">
                <circle cx="200" cy="200" r="150" />
                <ellipse cx="200" cy="200" rx="110" ry="150" />
                <ellipse cx="200" cy="200" rx="54" ry="150" />
                <path d="M50 200Q200 272 350 200M66 132Q200 202 334 132M67 269Q200 328 333 269M101 87Q200 138 299 87" />
                <circle cx="200" cy="200" r="171" strokeDasharray="1 7" />
              </g>
            </svg>
            <GlobeIsland />
          </div>
          <GlobeControls />
        </div>
      </div>

      {/* Sahnenin alt kenarı (yalnız geniş ekranda): solda kürenin ev
          şehri ve oradaki saat, sağda Hakkımda bağlantısı. */}
      <div className="home-hero-foot">
        <p className="home-hero-place">
          <span className="home-hero-dot" />
          İstanbul
          <span className="home-hero-sep">·</span>
          <LocalTime />
        </p>
        <Link href="/#hakkimda" className="home-hero-cue">
          Hakkımda
          <ArrowDown aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
