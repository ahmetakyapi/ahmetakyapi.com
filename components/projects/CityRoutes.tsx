import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ThemedImage } from '@/components/ui/ThemedImage'

// Her defterin ilk şehri yeni bir oyuncuya da açık. Oyunun kendi şehir resimleri.
const STARTS = [
  { id: 'istanbul', name: 'İstanbul', region: 'Türkiye', cities: 81 },
  { id: 'atina', name: 'Atina', region: 'Avrupa', cities: 12 },
  { id: 'newyork', name: 'New York', region: 'Amerika', cities: 6 },
  { id: 'tokyo', name: 'Tokyo', region: 'Asya', cities: 6 },
] as const

export function CityRoutes({ url }: { url: string }) {
  return (
    <Container as="section" aria-labelledby="ilk-durak" className="mt-16 sm:mt-24">
      <h2 id="ilk-durak" className="project-subhead ink">İlk Durağını Seç</h2>
      <p className="mt-3 text-body">Hangi şehirden başlamak istersin? Bir rota seçip ilk bölümünü oynayabilirsin.</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {STARTS.map(({ id, name, region, cities }) => (
          <li key={id} className="min-w-0">
            <a
              className="city-route group block overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-colors hover:border-primary-soft"
              href={`${url}/?sehir=${id}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name}, ${region} rotasını oyna · ${cities} şehir (yeni sekme)`}
            >
              <div className="overflow-hidden">
                <ThemedImage
                  light={`/projects/sek-sek/${id}.webp`}
                  width={800}
                  height={420}
                  alt=""
                  className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="p-3 sm:p-4">
                <span className="flex items-center justify-between gap-1 text-base font-semibold text-strong sm:text-lg">
                  {name}<ArrowUpRight aria-hidden="true" className="size-4 text-primary-ink" />
                </span>
                <span className="mt-1 block text-small text-muted">{region} · {cities} şehir</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Container>
  )
}
