import Link from 'next/link'
import { projectSearchUrl } from '@/components/projects/project-text'
import { MotionToggle } from '@/components/home/GlobeControls'
import { Container } from '@/components/ui/Container'
import { PauseOffscreen } from '@/components/site/PauseOffscreen'
import { techStack } from '@/lib/content/tech-stack'

// İkinci kopya döngü içindir. Klavye odağı ve dokunma tek listeyi kullanır.
function Logos({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="home-marquee-list" aria-hidden={hidden || undefined}>
      {techStack.map((tech) => (
        <li key={tech.name}>
          <Link
            href={projectSearchUrl(tech.name)}
            prefetch={false}
            className="home-stack-tile rounded-2xl"
            tabIndex={hidden ? -1 : undefined}
            aria-label={`${tech.name} ile geliştirilen projeler`}
          >
            <span className="home-stack-logo">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <path d={tech.path} />
              </svg>
            </span>
            <span className="home-stack-name">{tech.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function StackMarquee() {
  return (
    <Container as="section" size="wide" aria-labelledby="tech-stack" className="mt-12 sm:mt-16">
      <div className="home-tech-head">
        <h2 id="tech-stack">Kullandığım Teknolojiler</h2>
        <MotionToggle />
      </div>
      <div className="home-marquee">
        <div className="home-marquee-track">
          <Logos />
          <Logos hidden />
        </div>
      </div>
      <PauseOffscreen />
    </Container>
  )
}
