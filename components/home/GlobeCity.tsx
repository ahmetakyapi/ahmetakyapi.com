'use client'

import { ChevronDown } from 'lucide-react'
import { createContext, useContext, useId, useState, type ReactNode } from 'react'
import { CITIES } from './globe-cities'
import { LocalTime } from './LocalTime'

type Target = { index: number }
const CityContext = createContext<{
  target: Target | null
  select: (city: Target) => void
} | null>(null)

/** Aynı şehri yeniden seçmek de sürüklenmiş küreyi o şehre döndürür.
 * Tuval geç yüklense bile saat ve hedef eşleşir. */
export function GlobeCityProvider({ children }: { children: ReactNode }) {
  const [target, select] = useState<Target | null>(null)
  return <CityContext value={{ target, select }}>{children}</CityContext>
}

export function useGlobeCity() {
  const context = useContext(CityContext)
  if (!context) throw new Error('Küre için GlobeCityProvider gerekli.')
  return context
}

export function GlobeCityPicker() {
  const { target, select } = useGlobeCity()
  const timeId = useId()
  const index = target?.index ?? 0
  const city = CITIES[index]
  return (
    <div className="home-hero-place home-city-picker">
      <span className="home-hero-dot" aria-hidden="true" />
      <span className="home-city-name" aria-hidden="true">{city.name}</span>
      <span className="home-hero-sep" aria-hidden="true">·</span>
      <LocalTime id={timeId} zone={city.zone} />
      <ChevronDown aria-hidden="true" />
      <select
        aria-label="Kürede şehir seç"
        aria-describedby={timeId}
        title="Şehir seç ve yerel saati gör"
        value={index}
        onChange={(event) => select({ index: Number(event.target.value) })}
      >
        {CITIES.map((item, i) => (
          <option key={item.zone} value={i}>{item.name}</option>
        ))}
      </select>
    </div>
  )
}
