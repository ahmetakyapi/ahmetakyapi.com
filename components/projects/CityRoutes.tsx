import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ThemedImage } from '@/components/ui/ThemedImage'

// Tanıtım sayfaları, oyuncunun ilerleme durumundan bağımsız olarak açılır.
const STOPS = [
  { id: 'istanbul', name: 'İstanbul', place: 'Boğaz Kıyısı' },
  { id: 'gaziantep', name: 'Gaziantep', place: 'Bakırcılar Çarşısı' },
  { id: 'nevsehir', name: 'Nevşehir', place: 'Kapadokya' },
  { id: 'mardin', name: 'Mardin', place: 'Taş Teraslar' },
] as const

export function CityRoutes({ url }: { url: string }) {
  return (
    <Container as="section" aria-labelledby="sehirler" className="mt-16 sm:mt-24">
      <h2 id="sehirler" className="project-subhead ink">Yolculuktan Dört Durak</h2>
      <p className="mt-3 text-body">Her şehrin sayfasında parkuru, yol boyunca toplayacağın hatıraları ve meydanda seni bekleyen rakibi inceleyebilirsin.</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {STOPS.map(({ id, name, place }) => (
          <li key={id} className="min-w-0">
            <a
              className="city-route group block overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-colors hover:border-primary-soft"
              href={`${url}/sehir/${id}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name}, ${place} bölümünü incele (yeni sekmede açılır)`}
            >
              <div className="overflow-hidden">
                <ThemedImage
                  light={`/projects/sek-sek/${id}.webp`}
                  width={800}
                  height={450}
                  alt=""
                  className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="p-3 sm:p-4">
                <span className="flex items-center justify-between gap-1 text-base font-semibold text-strong sm:text-lg">
                  {name}<ArrowUpRight aria-hidden="true" className="size-4 text-primary-ink" />
                </span>
                <span className="mt-1 block text-small text-muted">{place}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Container>
  )
}
