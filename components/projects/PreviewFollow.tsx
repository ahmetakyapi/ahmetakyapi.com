'use client'

import { useEffect } from 'react'

const FOLLOW = '(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)'
const GAP = 32
const EDGE = 24
const HEADER = 64

/**
 * Hareketli önizleme sadece üzerinde durulan satırda çalışır. İlk girişte
 * görsel yüklenir ve boyutu ölçülür. Sonraki karelerde DOM okuması yok.
 * Diğer ekranlarda aynı görsel CSS ile satırın başında küçük durur.
 */
export function PreviewFollow({ targetId }: { targetId: string }) {
  useEffect(() => {
    const list = document.getElementById(targetId)
    if (!list) return

    const fine = window.matchMedia(FOLLOW)
    const rows = list.querySelectorAll<HTMLElement>('.prow-in')
    const previews = list.querySelectorAll<HTMLElement>('.pprev')
    let preview: HTMLElement | null = null
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    let maxX = 0
    let minY = 0
    let maxY = 0
    let frame = 0
    let lastFrame = 0

    function paint() {
      if (!preview) return
      const tilt = Math.max(-5, Math.min(5, (tx - x) * 0.09))
      preview.style.translate = `${x.toFixed(1)}px calc(${y.toFixed(1)}px - 50%)`
      preview.style.rotate = `${tilt.toFixed(2)}deg`
    }

    function tick(time: number) {
      // 60 ve 120 Hz ekranlarda aynı sürede yerleşsin.
      const t = 1 - Math.exp(-Math.max(1, time - lastFrame) / 82)
      lastFrame = time
      x += (tx - x) * t
      y += (ty - y) * t
      const settled = Math.abs(tx - x) < 0.4 && Math.abs(ty - y) < 0.4
      if (settled) {
        x = tx
        y = ty
      }
      paint()
      frame = settled ? 0 : requestAnimationFrame(tick)
    }

    function measure() {
      if (!preview) return
      maxX = window.innerWidth - preview.offsetWidth - EDGE
      const half = preview.offsetHeight / 2
      minY = HEADER + half + EDGE
      maxY = window.innerHeight - half - EDGE
    }

    function aim(event: PointerEvent) {
      tx = Math.min(maxX, event.clientX + GAP)
      ty = Math.max(minY, Math.min(maxY, event.clientY))
    }

    function enter(event: PointerEvent) {
      if (!fine.matches || event.pointerType === 'touch') return
      const row = event.currentTarget as HTMLElement
      preview = row.querySelector<HTMLElement>('.pprev')
      if (!preview) return
      preview.dataset.armed = ''
      measure()
      aim(event)
      x = tx
      y = ty
      paint()
    }

    function move(event: PointerEvent) {
      if (!preview || event.pointerType === 'touch') return
      aim(event)
      if (!frame) {
        lastFrame = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    function leave() {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      preview = null
    }

    function reset() {
      leave()
      for (const el of previews) {
        delete el.dataset.armed
        el.style.translate = ''
        el.style.rotate = ''
      }
    }

    for (const row of rows) {
      row.addEventListener('pointerenter', enter)
      row.addEventListener('pointermove', move, { passive: true })
      row.addEventListener('pointerleave', leave)
      row.addEventListener('pointercancel', leave)
    }
    window.addEventListener('resize', measure)
    fine.addEventListener('change', reset)

    return () => {
      reset()
      for (const row of rows) {
        row.removeEventListener('pointerenter', enter)
        row.removeEventListener('pointermove', move)
        row.removeEventListener('pointerleave', leave)
        row.removeEventListener('pointercancel', leave)
      }
      window.removeEventListener('resize', measure)
      fine.removeEventListener('change', reset)
    }
  }, [targetId])

  return null
}
