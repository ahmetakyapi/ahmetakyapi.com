'use client'

import { useSyncExternalStore } from 'react'

/**
 * Seçili şehirde şimdiki saat ("15:42"), dakikada bir yenilenir.
 *
 * Sayfa statik: sunucu saati bilemez, ilk boyamada yer tutucu (`--:--`)
 * basılır ve istemci kendi saatini koyar. Hidrasyon farkı yok:
 * `useSyncExternalStore` sunucu anlık görüntüsünü (`null`) ilk karede
 * kullanır, sonra istemcininkine geçer. Zamanlayıcı dakikanın başına
 * hizalanır; saniyede bir değil, dakikada bir çalışır.
 */
const clocks = new Map<string, Intl.DateTimeFormat>()

export function localTime(zone = 'Europe/Istanbul') {
  let clock = clocks.get(zone)
  if (!clock) {
    clock = new Intl.DateTimeFormat('tr-TR', {
      timeZone: zone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
    clocks.set(zone, clock)
  }
  return clock.format(Date.now())
}

function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>
  const tick = () => {
    onChange()
    timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  }
  timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  return () => clearTimeout(timer)
}

const serverSnapshot = () => null

export function LocalTime({ zone, id }: { zone?: string; id?: string }) {
  const time = useSyncExternalStore(subscribe, () => localTime(zone), serverSnapshot)
  return (
    <time id={id}>
      {time ?? '--:--'}
    </time>
  )
}

/** Kadranın merkezi (0, 0). Sunucuda saat bilinmediği için ibreler
 * yalnızca yerel saat hazır olduğunda çizilir. Saniye döngüsü gerekmez. */
export function ClockHands() {
  const time = useSyncExternalStore(subscribe, localTime, serverSnapshot)
  if (!time) return null
  const [hours, minutes] = time.split(':').map(Number)
  return (
    <g strokeLinecap="round">
      <path d="M0 8V-35" transform={`rotate(${30 * (hours % 12) + minutes / 2})`} stroke="var(--globe-label-ink)" strokeWidth="5" />
      <path d="M0 11V-54" transform={`rotate(${minutes * 6})`} stroke="var(--globe-c1)" strokeWidth="3" />
      <circle r="4.5" fill="var(--accent-warm)" stroke="var(--globe-label-ink)" strokeWidth="1.5" />
    </g>
  )
}
