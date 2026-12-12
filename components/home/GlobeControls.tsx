'use client'

import { LocateFixed, Pause, Play } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { SketchArrow } from '@/components/ui/Sketch'
import { GlobeCityPicker, useGlobeCity } from './GlobeCity'

/* Kontrol hem kürede hem kayan şeritlerde var. Tercih bu sekmedeki
   dolaşım boyunca korunur. İşletim sisteminin tercihi her zaman öncelikli. */
function isPaused() {
  return document.documentElement.dataset.motion === 'paused'
}

function subscribe(callback: () => void) {
  window.addEventListener('motion:change', callback)
  return () => window.removeEventListener('motion:change', callback)
}

function toggleMotion() {
  const root = document.documentElement
  if (isPaused()) delete root.dataset.motion
  else root.dataset.motion = 'paused'
  window.dispatchEvent(new Event('motion:change'))
  try {
    if (isPaused()) sessionStorage.setItem('pause-loops', '1')
    else sessionStorage.removeItem('pause-loops')
  } catch {
    // Depolama kapalı olsa da sayfadaki hareket değişir.
  }
}

export function MotionToggle() {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false)
  const label = paused ? 'Otomatik hareketleri sürdür' : 'Otomatik hareketleri duraklat'
  const Icon = paused ? Play : Pause
  return (
    <button type="button" className="home-motion-toggle" onClick={toggleMotion} aria-label={label} title={label}>
      <Icon aria-hidden="true" />
    </button>
  )
}

export function GlobeControls() {
  const { select } = useGlobeCity()
  return (
    <div className="home-globe-controls">
      <GlobeCityPicker />
      <span className="home-globe-hint" aria-hidden="true">
        <SketchArrow />
        <span>Sürükleyerek döndür</span>
      </span>
      <button
        type="button"
        className="home-locate"
        aria-label="Küreyi İstanbul’a döndür"
        title="İstanbul’a dön"
        onClick={() => select({ index: 0 })}
      >
        <LocateFixed aria-hidden="true" />
      </button>
      <MotionToggle />
    </div>
  )
}
