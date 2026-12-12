'use client'

import { useSyncExternalStore } from 'react'

/**
 * İstanbul'da şimdiki saat ("15:42"), dakikada bir yenilenir.
 *
 * Sayfa statik: sunucu saati bilemez, ilk boyamada yer tutucu (`--:--`)
 * basılır ve istemci kendi saatini koyar. Hidrasyon farkı yok:
 * `useSyncExternalStore` sunucu anlık görüntüsünü (`null`) ilk karede
 * kullanır, sonra istemcininkine geçer. Zamanlayıcı dakikanın başına
 * hizalanır; saniyede bir değil, dakikada bir çalışır.
 */
const FORMAT = new Intl.DateTimeFormat('tr-TR', {
  timeZone: 'Europe/Istanbul',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>
  const tick = () => {
    onChange()
    timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  }
  timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  return () => clearTimeout(timer)
}

/* Dakika içinde aynı dizeyi döndürür: React gereksiz çizim yapmaz. */
const snapshot = () => FORMAT.format(Date.now())
const serverSnapshot = () => null

export function LocalTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(subscribe, snapshot, serverSnapshot)
  return (
    <time className={className} suppressHydrationWarning>
      {time ?? '--:--'}
    </time>
  )
}

/** Kadranın merkezi (0, 0). Sunucuda saat bilinmediği için ibreler
 * yalnızca yerel saat hazır olduğunda çizilir. Saniye döngüsü gerekmez. */
export function ClockHands() {
  const time = useSyncExternalStore(subscribe, snapshot, serverSnapshot)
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
