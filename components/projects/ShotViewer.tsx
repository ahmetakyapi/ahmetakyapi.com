'use client'

import { ChevronLeft, ChevronRight, Moon, Sun, X, ZoomIn, ZoomOut } from 'lucide-react'
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
} from 'react'
import { buttonClass } from '@/components/ui/Button'
import { ThemedImage } from '@/components/ui/ThemedImage'

/** `alt`: ekran okuyucuya giden cümle. `caption`: pencerenin altındaki künye. */
export type ViewerShot = { light: string; dark?: string; width: number; height: number; alt: string; caption: string }

const ICON = buttonClass({ variant: 'ghost', size: 'icon' })
type Drag = { id: number; x: number; y: number; left: number; top: number; moved: boolean }

/**
 * Sunucuda basılan tüm [data-shot] düğmeleri aynı yerel dialog'u açar.
 * Dikey ve yatay çekimlerde araç çubuğu yerinde kalır. Yakınlaştırma
 * açıkken kaydırma görüntü içinde, kapalıyken görüntüler arasında.
 */
export function ShotViewer({ shots }: { shots: ViewerShot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const drag = useRef<Drag | null>(null)
  const anchor = useRef({ x: 0.5, y: 0.5 })
  const captionId = useId()
  const instructionsId = useId()
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-shot]') : null
      if (!target || dialogRef.current?.open) return
      const i = Number(target.dataset.shot)
      if (!Number.isInteger(i) || i < 0 || i >= shots.length) return
      openerRef.current = target
      setIndex(i)
      setDark(document.documentElement.dataset.theme === 'dark')
      setZoomed(false)
      dialogRef.current?.showModal()
      closeRef.current?.focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [shots.length])

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage || !zoomed) return
    stage.scrollLeft = stage.scrollWidth * anchor.current.x - stage.clientWidth / 2
    stage.scrollTop = stage.scrollHeight * anchor.current.y - stage.clientHeight / 2
  }, [zoomed])

  function toggleZoom(event?: ReactMouseEvent<HTMLButtonElement>) {
    if (event && event.detail > 0) {
      // Fareyle sürükleme bittikten sonra üretilen tıklama görüntüyü küçültmesin.
      if (drag.current?.moved) return
      const rect = event.currentTarget.getBoundingClientRect()
      anchor.current = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height }
    } else {
      anchor.current = { x: 0.5, y: 0.5 }
    }
    setZoomed(!zoomed)
  }

  function startDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const stage = stageRef.current
    drag.current = null
    if (!zoomed || !stage || event.pointerType !== 'mouse' || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: stage.scrollLeft, top: stage.scrollTop, moved: false,
    }
  }

  function moveDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const start = drag.current
    const stage = stageRef.current
    if (!start || !stage || start.id !== event.pointerId || !(event.buttons & 1)) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.moved && Math.hypot(dx, dy) < 4) return
    start.moved = true
    stage.scrollLeft = start.left - dx
    stage.scrollTop = start.top - dy
  }

  function step(delta: number) {
    setZoomed(false)
    drag.current = null
    setIndex((i) => (i + delta + shots.length) % shots.length)
  }

  function onClose() {
    openerRef.current?.focus({ preventScroll: true })
    openerRef.current = null
    touch.current = null
    drag.current = null
  }

  function onKeyDown(event: ReactKeyboardEvent<HTMLDialogElement>) {
    if (event.metaKey || event.altKey || event.ctrlKey) return
    if (event.key === '+' || event.key === '-' || event.key === '0') {
      event.preventDefault()
      if (event.key === '+' && !zoomed) toggleZoom()
      else if (event.key !== '+') setZoomed(false)
    } else if (zoomed && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault()
      stageRef.current?.scrollBy({
        left: event.key === 'ArrowLeft' ? -80 : event.key === 'ArrowRight' ? 80 : 0,
        top: event.key === 'ArrowUp' ? -80 : event.key === 'ArrowDown' ? 80 : 0,
      })
    } else if (shots.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault()
      step(event.key === 'ArrowRight' ? 1 : -1)
    } else if (!zoomed && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault()
      setIndex(event.key === 'Home' ? 0 : shots.length - 1)
    }
  }

  function onTouchStart(event: ReactTouchEvent) {
    const point = event.touches[0]
    touch.current = !zoomed && shots.length > 1 && event.touches.length === 1
      ? { x: point.clientX, y: point.clientY }
      : null
  }

  function onTouchEnd(event: ReactTouchEvent) {
    const start = touch.current
    touch.current = null
    if (!start || event.touches.length) return
    const dx = event.changedTouches[0].clientX - start.x
    const dy = event.changedTouches[0].clientY - start.y
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) {
      // Kaydırmanın ardından görüntüye tıklama üretilmesin.
      if (event.cancelable) event.preventDefault()
      step(dx < 0 ? 1 : -1)
    }
  }

  function closeOnBackdrop(event: ReactMouseEvent) {
    if (event.target === event.currentTarget) dialogRef.current?.close()
  }

  const shot = shots[index]
  if (!shot) return null
  const zoomLabel = zoomed ? 'Ekrana sığdır' : 'Yakınlaştır'
  const themeLabel = dark ? 'Görüntüyü açık temada göster' : 'Görüntüyü koyu temada göster'

  return (
    <dialog
      ref={dialogRef}
      className="shot-dialog"
      aria-label="Proje görseli"
      aria-describedby={instructionsId}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={closeOnBackdrop}
    >
      <p id={instructionsId} className="sr-only">
        Artı tuşuyla yakınlaştır, eksi tuşuyla ekrana sığdır.
        {shots.length > 1 && ' Sağ ve sol oklarla görsel değiştir.'}
        {' '}Yakınlaştırdığında oklarla görüntüyü kaydır. Esc ile kapat.
      </p>
      <figure className="shot-figure" aria-labelledby={captionId} onClick={closeOnBackdrop}>
        <div
          ref={stageRef}
          className="shot-stage"
          data-zoomed={zoomed || undefined}
          onClick={closeOnBackdrop}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchCancel={() => { touch.current = null }}
        >
          <button
            type="button"
            className="shot-image"
            aria-label={`${shot.alt}, ${zoomLabel}`}
            style={{ '--shot-ratio': shot.width / shot.height, '--shot-width': `${shot.width}px` } as CSSProperties}
            onClick={toggleZoom}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerCancel={() => { drag.current = null }}
            onDragStart={(event) => event.preventDefault()}
          >
            <ThemedImage
              key={index}
              light={dark && shot.dark ? shot.dark : shot.light}
              width={shot.width}
              height={shot.height}
              alt={shot.alt}
            />
          </button>
        </div>
        <figcaption className="shot-tools">
          <span id={captionId} aria-live="polite" aria-atomic="true" className="shot-caption">
            <span className="shot-count">{index + 1} / {shots.length}</span>
            <span className="truncate">{shot.caption}</span>
            <span className="sr-only">
              {shot.dark && (dark ? 'Koyu tema. ' : 'Açık tema. ')}
              {zoomed ? 'Yakınlaştırıldı.' : 'Ekrana sığdırıldı.'}
            </span>
          </span>
          <span className="shot-controls">
            {shots.length > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Önceki görüntü" title="Önceki görüntü" className={ICON}>
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Sonraki görüntü" title="Sonraki görüntü" className={ICON}>
                  <ChevronRight aria-hidden="true" />
                </button>
              </>
            ) : null}
            {shot.dark ? (
              <button type="button" onClick={() => setDark(!dark)} aria-label={themeLabel} title={themeLabel} className={ICON}>
                {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
              </button>
            ) : null}
            <button type="button" onClick={() => toggleZoom()} aria-label={zoomLabel} title={`${zoomLabel} (${zoomed ? '−' : '+'})`} className={ICON}>
              {zoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Kapat"
              title="Kapat (Esc)"
              ref={closeRef}
              className={buttonClass({ variant: 'secondary', size: 'icon' })}
            >
              <X aria-hidden="true" />
            </button>
          </span>
        </figcaption>
      </figure>
    </dialog>
  )
}
