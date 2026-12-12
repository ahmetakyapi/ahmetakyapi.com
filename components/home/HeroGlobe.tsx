'use client'

import { useEffect, useRef } from 'react'
import { useGlobeCity } from './GlobeCity'
import { localTime } from './LocalTime'
import { CITIES, cityAt, nearestYaw, type City, type CityPoint } from './globe-cities'
import { camera, flightPath, graticule, landPoints, radians, spherePoint, TAU, type Point } from './globe-geometry'

/**
 * İstanbul'a dönük ilk açı. Küre yalnız kullanıcı müdahalesiyle döner ve
 * sürükleme bittiği yerde durur. Bağlantılar, nabızlar ve yörüngedeki ışık
 * ayrı bir katmanda ilerler. Açı sabitken harita yeniden hesaplanmaz.
 */
const HOME_YAW = -radians(CITIES[0].lng)
const HOME_TILT = 0.55
const TILT_LIMIT = 1.1
const RADIUS_RATIO = 0.375
const FRAME_INTERVAL = 1000 / 60
const MAX_DPR = 2
const MAX_SIZE = 560
const TAP_SLOP = 6
const LOCK_SLOP = 8
const HOLD_MS = 220

type Rgb = readonly [number, number, number]
type Label = NonNullable<CityPoint['label']>
type Marker = CityPoint & { city: City; dot: number; selected: boolean }

const ARCS = [
  { from: 0, to: 3 }, // İstanbul-Londra
  { from: 0, to: 1 }, // İstanbul-New York
  { from: 0, to: 6 }, // İstanbul-Dubai
  { from: 1, to: 3 }, // New York-Londra
  { from: 1, to: 9 }, // New York-São Paulo
  { from: 1, to: 10 }, // New York-Meksiko
  { from: 2, to: 8 }, // Tokyo-Seul
  { from: 2, to: 4 }, // Tokyo-Sidney
  { from: 3, to: 6 }, // Londra-Dubai
  { from: 4, to: 5 }, // Sidney-Singapur
  { from: 5, to: 7 }, // Singapur-Mumbai
  { from: 6, to: 7 }, // Dubai-Mumbai
  { from: 11, to: 12 }, // Johannesburg-Lagos
] as const

const cities = CITIES.map((city) => spherePoint(city.lat, city.lng))
const routes = ARCS.map(({ from, to }) => ({
  ...flightPath(cities[from], cities[to]),
  from, to,
}))

type Palette = {
  tones: Rgb[]
  grid: Rgb
  ring: Rgb
  core: [Rgb, Rgb, Rgb]
  star: Rgb
  labelBg: Rgb
  labelInk: Rgb
  font: string
}

function readPalette(): Palette {
  const probe = document.createElement('span')
  probe.style.display = 'none'
  document.body.appendChild(probe)
  const read = (token: string): Rgb => {
    probe.style.color = `var(${token})`
    const nums = getComputedStyle(probe).color.match(/[\d.]+/g)
    return nums && nums.length >= 3 ? [Number(nums[0]), Number(nums[1]), Number(nums[2])] : [128, 160, 200]
  }
  const palette: Palette = {
    tones: [read('--accent-warm'), read('--globe-c1'), read('--globe-c2'), read('--globe-c3'), read('--globe-c4')],
    grid: read('--globe-grid'),
    ring: read('--globe-ring'),
    core: [read('--globe-core-1'), read('--globe-core-2'), read('--globe-core-3')],
    star: read('--globe-star'),
    labelBg: read('--globe-label-bg'),
    labelInk: read('--globe-label-ink'),
    font: getComputedStyle(document.body).fontFamily,
  }
  probe.remove()
  return palette
}

const rgba = (c: Rgb, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`
const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value))
const point = (): Point => ({ x: 0, y: 0, z: 0 })

function circle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, TAU)
}

/** Ufka yakın etiketler şehir işaretlerini ya da öncelikli adları örtemez. */
function placeLabels(markers: Marker[], ctx: CanvasRenderingContext2D, size: number, fontSize: number) {
  const occupied: Label[] = []
  for (const { x, y, z, dot } of markers) {
    if (z <= 0.08) continue
    const r = dot + 2
    occupied.push({ x: x - r, y: y - r, w: 2 * r, h: 2 * r })
  }
  for (const marker of markers) {
    const { x, y, city, z, dot, selected } = marker
    marker.label = undefined
    if (z <= 0.28 || (size < 220 && !selected)) continue
    const w = Math.ceil(ctx.measureText(city.name).width) + 14
    const h = fontSize + 9
    const gap = dot * 1.7 + (selected ? 6 : 4)
    // Dar ekranda Londra noktası İstanbul adının sol kenarına denk
    // gelebilir. Etiketi, şehir hâlâ altında kalacak kadar yana al.
    const offsets = selected ? [0, w / 4, -w / 4, w / 2, -w / 2] : [0]
    for (const offset of offsets) {
      const left = x - w / 2 + offset
      for (const below of [city.labelDir === 'below', city.labelDir !== 'below']) {
        const top = below ? y + gap : y - gap - h
        if (left < 2 || top < 2 || left + w > size - 2 || top + h > size - 2) continue
        const blocked = occupied.some(
          (b) => left < b.x + b.w + 2 && left + w + 2 > b.x && top < b.y + b.h + 2 && top + h + 2 > b.y,
        )
        if (blocked) continue
        marker.label = { x: left, y: top, w, h }
        occupied.push(marker.label)
        break
      }
      if (marker.label) break
    }
  }
}

/** Dış ölçek, atmosfer ve yüzey ışığı tek bir merkezden türetilir. */
function drawSphere(ctx: CanvasRenderingContext2D, center: number, radius: number, palette: Palette) {
  const { ring, core, tones } = palette
  const halo = ctx.createRadialGradient(center, center, radius, center, center, radius * 1.25)
  halo.addColorStop(0, rgba(tones[1], 0.34))
  halo.addColorStop(0.22, rgba(ring, 0.17))
  halo.addColorStop(1, rgba(ring, 0))
  circle(ctx, center, center, radius * 1.25)
  ctx.fillStyle = halo
  ctx.fill()

  const outer = radius * 1.23
  circle(ctx, center, center, outer)
  ctx.strokeStyle = rgba(ring, 0.27)
  ctx.lineWidth = 0.8
  ctx.stroke()
  ctx.beginPath()
  for (let i = 0; i < 120; i++) {
    const angle = (TAU * i) / 120
    const dx = Math.cos(angle)
    const dy = Math.sin(angle)
    const length = i % 10 === 0 ? 0.056 : i % 5 === 0 ? 0.032 : 0.016
    ctx.moveTo(center + dx * (outer + 3), center + dy * (outer + 3))
    ctx.lineTo(center + dx * (outer + 3 + radius * length), center + dy * (outer + 3 + radius * length))
  }
  ctx.strokeStyle = rgba(ring, 0.48)
  ctx.stroke()

  const ocean = ctx.createRadialGradient(center - radius * 0.45, center - radius * 0.55, 0, center, center, radius)
  ocean.addColorStop(0, rgba(core[0], 1))
  ocean.addColorStop(0.67, rgba(core[1], 1))
  ocean.addColorStop(1, rgba(core[2], 1))
  circle(ctx, center, center, radius)
  ctx.fillStyle = ocean
  ctx.fill()

  const edge = ctx.createRadialGradient(center, center, radius * 0.75, center, center, radius)
  edge.addColorStop(0, rgba(ring, 0))
  edge.addColorStop(0.72, rgba(ring, 0.12))
  edge.addColorStop(0.96, rgba(tones[1], 0.37))
  edge.addColorStop(1, rgba(tones[2], 0.68))
  ctx.fillStyle = edge
  ctx.fill()
  ctx.strokeStyle = rgba(tones[2], 0.83)
  ctx.lineWidth = 1.3
  ctx.stroke()
}

function drawMap(
  ctx: CanvasRenderingContext2D,
  project: ReturnType<typeof camera>,
  land: Point[],
  size: number,
  palette: Palette,
) {
  const p = point()
  for (const { points, equator } of graticule) {
    let started = false
    ctx.beginPath()
    for (const sample of points) {
      project(sample, p)
      if (p.z > 0) {
        if (started) ctx.lineTo(p.x, p.y)
        else ctx.moveTo(p.x, p.y)
      }
      started = p.z > 0
    }
    ctx.strokeStyle = rgba(palette.grid, equator ? 0.36 : 0.19)
    ctx.lineWidth = equator ? 1 : 0.65
    ctx.stroke()
  }

  // Noktalar tek bir yol, parlaklık sol üstten sağ alta düşer.
  const ink = ctx.createLinearGradient(0, 0, size, size)
  ink.addColorStop(0, rgba(palette.tones[2], 0.88))
  ink.addColorStop(0.47, rgba(palette.tones[1], 0.62))
  ink.addColorStop(1, rgba(palette.grid, 0.22))
  const dot = clamp(size * 0.00265, 0.82, 1.34)
  ctx.beginPath()
  for (const sample of land) {
    project(sample, p)
    if (p.z < 0.055) continue
    const r = dot * Math.sqrt(p.z)
    ctx.moveTo(p.x + r, p.y)
    ctx.arc(p.x, p.y, r, 0, TAU)
  }
  ctx.fillStyle = ink
  ctx.fill()
}

/** Kare hızından bağımsız konum. Kesirli adımları komşu örnekler arasında
 * hesaplarız. Önceden bir paket saniyede yalnız altı konuma uğruyordu. */
function along(points: Point[], t: number, out: Point) {
  const index = clamp(t) * (points.length - 1)
  const i = Math.min(points.length - 2, Math.floor(index))
  const a = points[i]
  const b = points[i + 1]
  const u = index - i
  out.x = a.x + (b.x - a.x) * u
  out.y = a.y + (b.y - a.y) * u
  out.z = a.z + (b.z - a.z) * u
}

function drawPacket(ctx: CanvasRenderingContext2D, points: Point[], phase: number, color: Rgb) {
  const head = point()
  along(points, phase, head)
  if (head.z <= 0) return
  const tail = point()
  along(points, phase - 0.19, tail)
  ctx.globalAlpha = clamp(head.z * 5) * clamp(Math.min(phase, 1 - phase) * 12)
  const streak = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y)
  streak.addColorStop(0, rgba(color, 0))
  streak.addColorStop(1, rgba(color, 0.95))
  ctx.strokeStyle = streak
  ctx.lineWidth = 1.9
  ctx.beginPath()
  ctx.moveTo(head.x, head.y)
  for (let j = 1; j <= 9; j++) {
    along(points, phase - (0.19 * j) / 9, tail)
    if (tail.z <= 0) break
    ctx.lineTo(tail.x, tail.y)
  }
  ctx.stroke()
  circle(ctx, head.x, head.y, 2)
  ctx.fillStyle = rgba(color, 1)
  ctx.fill()
  ctx.globalAlpha = 1
}

function drawMarkers(ctx: CanvasRenderingContext2D, markers: Marker[], palette: Palette, time: number, hover: number) {
  for (const { city, dot, x, y, z, selected } of markers) {
    if (z <= 0) continue
    const color = palette.tones[selected ? 0 : city.tone]
    ctx.globalAlpha = clamp(z * 3)
    if (markers[hover]?.city === city) {
      circle(ctx, x, y, dot + 4)
      ctx.strokeStyle = rgba(palette.star, 0.9)
      ctx.lineWidth = 1.2
      ctx.stroke()
    }
    const pulse = (time / 3.1 + city.lat / 180 + 1) % 1
    circle(ctx, x, y, dot * (1.6 + pulse * (selected ? 3 : 2)))
    ctx.strokeStyle = rgba(color, (1 - pulse) * (selected ? 0.95 : 0.66))
    ctx.lineWidth = selected ? 1.3 : 0.9
    ctx.stroke()
    circle(ctx, x, y, dot)
    ctx.fillStyle = rgba(color, 1)
    ctx.fill()
    ctx.strokeStyle = rgba(palette.star, selected ? 0.86 : 0.55)
    ctx.stroke()
    circle(ctx, x, y, dot * 0.36)
    ctx.fillStyle = rgba(palette.star, 1)
    ctx.fill()
  }
  for (const { label, city, z, selected } of markers) {
    if (!label) continue
    const { x, y, w, h } = label
    const highlighted = selected || markers[hover]?.city === city
    ctx.globalAlpha = clamp((z - 0.28) * 5)
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, 7)
    ctx.fillStyle = rgba(palette.labelBg, selected ? 0.98 : 0.87)
    ctx.fill()
    ctx.strokeStyle = rgba(palette.tones[selected ? 0 : city.tone], highlighted ? 0.95 : 0.4)
    ctx.lineWidth = highlighted ? 1.3 : 0.8
    ctx.stroke()
    ctx.fillStyle = rgba(palette.labelInk, 1)
    ctx.fillText(city.name, x + w / 2, y + h / 2)
  }
  ctx.globalAlpha = 1
}

export default function HeroGlobe() {
  const { target, select } = useGlobeCity()
  const focusCity = useRef<((index: number) => void) | null>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const statusRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    const base = document.createElement('canvas')
    const bg = base.getContext('2d')
    if (!box || !canvas || !ctx || !bg) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduced = () => motionQuery.matches || document.documentElement.dataset.motion === 'paused'
    let still = reduced()
    let palette = readPalette()
    let size = 0
    let dpr = 1
    let visible = false
    let raf = 0
    let lastFrame = 0
    let time = 0
    let announce = false
    let active = 0
    let hover = -1
    let yaw = HOME_YAW
    let tilt = HOME_TILT
    let dirty = true
    let rows = 0
    let land: Point[] = []
    let tween: { startY: number; startX: number; endY: number; endX: number; start: number; duration: number } | null = null
    let tap: { x: number; y: number; start: number } | null = null
    const markers: Marker[] = CITIES.map((city, i) => ({ city, dot: 0, selected: i === 0, ...point() }))
    const paths = routes.map(({ samples }) => samples.map(point))

    // Harita, ışık, siluet, yaylar, şehir konumları ve etiket kutuları
    // yalnızca açı, tema, yazı tipi ya da tuval boyutu değiştiğinde yenilenir.
    const buildBase = () => {
      const center = size / 2
      const radius = size * RADIUS_RATIO
      const project = camera(yaw, tilt, radius, center)
      bg.setTransform(dpr, 0, 0, dpr, 0, 0)
      bg.clearRect(0, 0, size, size)
      drawSphere(bg, center, radius, palette)
      drawMap(bg, project, land, size, palette)

      for (const [index, { samples, from, to }] of routes.entries()) {
        const tone = from === active || to === active ? 0 : CITIES[from].tone
        let started = false
        bg.beginPath()
        for (let i = 0; i < samples.length; i++) {
          const p = project(samples[i], paths[index][i])
          // Ufkun gerisine geçen yüksek yay, küre diskinin dışındayken
          // hâlâ görünür. Paketin kuyruğu da aynı derinliği kullanır.
          if (p.z < 0) {
            const rim = Math.hypot(p.x - center, p.y - center) / radius
            p.z = Math.max(p.z, (rim - 1) * 5)
          }
          if (p.z > 0) {
            if (started) bg.lineTo(p.x, p.y)
            else bg.moveTo(p.x, p.y)
          }
          started = p.z > 0
        }
        bg.lineWidth = tone === 0 ? 1.5 : 1
        bg.strokeStyle = rgba(palette.tones[tone], tone === 0 ? 0.84 : 0.56)
        bg.stroke()
      }

      for (const [index, marker] of markers.entries()) {
        project(cities[index], marker)
        if (marker.z <= 0) continue
        marker.dot = (marker.selected ? 6 : marker.city.size ?? 3) * Math.max(0.76, size / 480)
        const { dot, x, y, city } = marker
        const color = palette.tones[marker.selected ? 0 : city.tone]
        const halo = bg.createRadialGradient(x, y, 0, x, y, dot * 5)
        halo.addColorStop(0, rgba(color, 0.48 * clamp(marker.z * 3)))
        halo.addColorStop(1, rgba(color, 0))
        circle(bg, x, y, dot * 5)
        bg.fillStyle = halo
        bg.fill()
      }
      const labelSize = Math.max(12, size * 0.025)
      ctx.font = `600 ${labelSize}px ${palette.font}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      placeLabels([markers[active], ...markers.filter((m) => !m.selected)], ctx, size, labelSize)
      if (announce && !tween && statusRef.current) {
        const names = markers.filter((marker) => marker.z > 0.08).map(({ city }) => city.name)
        statusRef.current.textContent = names.length
          ? `Görünen şehirler arasında ${names.join(', ')} var.`
          : 'Bu açıda şehir görünmüyor.'
        announce = false
      }
      dirty = false
    }

    const draw = () => {
      if (!size) return
      if (dirty) buildBase()
      const center = size / 2
      const outer = size * RADIUS_RATIO * 1.23
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      ctx.drawImage(base, 0, 0, size, size)

      // Tek bir yörünge ışığı. Çemberin sabit çentikleri dönüşü gösterir.
      const angle = time * 0.19 - 0.76
      ctx.beginPath()
      ctx.arc(center, center, outer, angle - 0.32, angle)
      ctx.strokeStyle = rgba(palette.ring, 0.91)
      ctx.lineWidth = 1.8
      ctx.stroke()
      circle(ctx, center + outer * Math.cos(angle), center + outer * Math.sin(angle), 3)
      ctx.fillStyle = rgba(palette.tones[1], 1)
      ctx.fill()
      ctx.strokeStyle = rgba(palette.ring, 1)
      ctx.lineWidth = 1
      ctx.stroke()

      for (let i = 0; i < routes.length; i++) {
        const { from, to, duration } = routes[i]
        const tone = from === active || to === active ? 0 : CITIES[from].tone
        const phase = (time / duration + i * 0.618 + 0.32) % 1
        drawPacket(ctx, paths[i], phase, palette.tones[tone])
      }

      // Dokunuş karşılığı iki kısa dalga. Bir öncekini yenisi devralır.
      if (tap) {
        const t = (time - tap.start) / 0.65
        for (const progress of [t, t - 0.2]) {
          if (progress < 0 || progress >= 1) continue
          circle(ctx, tap.x, tap.y, 2 + size * 0.12 * (1 - (1 - progress) ** 2))
          ctx.strokeStyle = rgba(palette.tones[2], 0.9 * (1 - progress))
          ctx.lineWidth = 1.4
          ctx.stroke()
        }
        if (t > 1.2) tap = null
      }
      drawMarkers(ctx, markers, palette, time, hover)
    }

    // 60 Hz'de zaman damgası yuvarlaması yüzünden kare düşmesin.
    const loop = (now: number) => {
      raf = 0
      if (!visible || document.hidden) return
      if (!still) raf = requestAnimationFrame(loop)
      const elapsed = now - lastFrame
      if (!still && elapsed < FRAME_INTERVAL - 2) return
      lastFrame = now
      if (!still) time += Math.min(elapsed, 64) / 1000
      if (tween) {
        const f = clamp((time - tween.start) / tween.duration)
        const eased = 1 - (1 - f) ** 3
        yaw = tween.startY + (tween.endY - tween.startY) * eased
        tilt = tween.startX + (tween.endX - tween.startX) * eased
        if (f === 1) tween = null
        dirty = true
      }
      draw()
    }

    const run = () => {
      if (!visible || document.hidden || raf || (still && !dirty)) return
      lastFrame = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const pause = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }
    const invalidate = () => {
      dirty = true
      run()
    }

    const resize = () => {
      const next = Math.min(MAX_SIZE, box.clientWidth)
      const nextDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      if (!next || (next === size && dpr === nextDpr)) return
      size = next
      dpr = nextDpr
      canvas.width = base.width = Math.round(size * dpr)
      canvas.height = base.height = Math.round(size * dpr)
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      const nextRows = size >= 430 ? 136 : 96
      if (nextRows !== rows) {
        rows = nextRows
        land = landPoints(rows)
      }
      dirty = true
      draw()
      canvas.dataset.ready = ''
    }

    const ro = new ResizeObserver(resize)
    ro.observe(box)
    resize()
    const onVisibility = () => {
      if (visible && !document.hidden) run()
      else pause()
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      onVisibility()
    })
    io.observe(box)
    document.addEventListener('visibilitychange', onVisibility)
    document.fonts?.addEventListener('loadingdone', invalidate)

    const onMotionChange = () => {
      still = reduced()
      if (still) {
        pause()
        if (tween) {
          yaw = tween.endY
          tilt = tween.endX
          tween = null
        }
        tap = null
      }
      invalidate()
    }
    motionQuery.addEventListener('change', onMotionChange)
    const themeWatch = new MutationObserver((records) => {
      if (records.some((entry) => entry.attributeName === 'data-theme')) {
        palette = readPalette()
        invalidate()
      }
      if (reduced() !== still) onMotionChange()
    })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-motion'] })

    const setHover = (index: number) => {
      if (index === hover) return
      hover = index
      canvas.toggleAttribute('data-city', index !== -1)
      if (still && visible) draw()
    }
    const clearHover = () => setHover(-1)
    const moveTo = (endY: number, endX: number, duration: number) => {
      clearHover()
      if (still) {
        yaw = endY
        tilt = endX
        invalidate()
      } else {
        tween = { startY: yaw, startX: tilt, endY, endX, start: time, duration }
        run()
      }
    }
    focusCity.current = (index) => {
      const city = CITIES[index]
      if (!city) return
      announce = false
      markers[active].selected = false
      active = index
      markers[active].selected = true
      const nextYaw = nearestYaw(yaw, city.lng)
      // İstanbul'a dönerken ilk kompozisyonun açısını koru.
      const nextTilt = index === 0 ? HOME_TILT : radians(city.lat)
      const distance = Math.hypot(nextYaw - yaw, nextTilt - tilt)
      if (statusRef.current) statusRef.current.textContent = `${city.name}, yerel saat ${localTime(city.zone)}.`
      if (distance < 0.001 && !still && !tween) {
        tap = { x: markers[index].x, y: markers[index].y, start: time }
        invalidate()
        return
      }
      tap = null
      moveTo(nextYaw, nextTilt, 0.28 + 0.15 * distance)
    }
    const reset = () => select({ index: 0 })
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'PageUp' || event.key === 'PageDown') {
        event.preventDefault()
        const step = event.key === 'PageDown' ? 1 : -1
        select({ index: (active + step + CITIES.length) % CITIES.length })
        return
      }
      const dx = Number(event.key === 'ArrowRight') - Number(event.key === 'ArrowLeft')
      const dy = Number(event.key === 'ArrowDown') - Number(event.key === 'ArrowUp')
      if (!dx && !dy && event.key !== 'Home') return
      event.preventDefault()
      if (event.key === 'Home') return reset()
      const nextX = (tween?.endX ?? tilt) + dy * radians(10)
      announce = true
      moveTo((tween?.endY ?? yaw) + dx * radians(15), clamp(nextX, -TILT_LIMIT, TILT_LIMIT), 0.23)
    }

    // Tuvalin kendi çözünürlüğü 560'ta sınırlı. CSS boyutu değişse de
    // dokunma alanı ekranda aynı kalır.
    const position = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const scale = size / rect.width
      return { x: (event.clientX - rect.left) * scale, y: (event.clientY - rect.top) * scale, scale }
    }

    const s = {
      dragging: false,
      lock: 'none' as 'none' | 'globe' | 'page',
      holdTimer: 0,
      touch: false,
      pressed: false,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      moved: false,
    }

    // Sürükle-döndür. Fareyle iki eksen. Dokunmatikte önce yön kararı:
    //  · yatay başlayan hareket küreyi tutar;
    //  · küre diskinin üstünde HOLD_MS basılı tutan parmak da küreyi tutar
    //  · hızlı dikey kaydırma sayfanındır, küre kıpırdamaz (`touch-action:
    //    pan-y`, home.css).
    // Küre tutulduktan sonra İKİ eksen döner. 4 Ekim 2026'ya kadar
    // dokunmatikte dikey eksen kapalıydı ve küre telefonda yalnız yana
    // dönüyordu ("üst tarafa da kaydırabilelim"). Tutulmuş bir sürüklemede
    // tarayıcının kaydırmaya geçmesini touchmove'daki preventDefault
    // engelliyor; `pan-y` tek başına yatay başlayıp yukarı kıvrılan
    // parmağı sayfaya bırakıyordu.
    // Yalnız birincil işaretçi: ikinci parmak başlangıç noktasının üstüne
    // yazıyor ve her harekette küre iki parmak arası kadar sıçrıyordu.
    const onDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return
      s.pressed = true
      s.touch = event.pointerType !== 'mouse'
      s.lock = s.touch ? 'none' : 'globe'
      s.startX = s.lastX = event.clientX
      s.startY = s.lastY = event.clientY
      s.moved = false
      if (!s.touch) {
        startDrag(event.pointerId)
        return
      }
      const { x, y } = position(event)
      const onDisc = Math.hypot(x - size / 2, y - size / 2) <= size * RADIUS_RATIO
      if (!onDisc) return
      const id = event.pointerId
      s.holdTimer = window.setTimeout(() => {
        s.holdTimer = 0
        if (!s.pressed || s.lock !== 'none') return
        s.lock = 'globe'
        startDrag(id)
      }, HOLD_MS)
    }
    const clearHold = () => {
      if (s.holdTimer) window.clearTimeout(s.holdTimer)
      s.holdTimer = 0
    }
    const startDrag = (pointerId: number) => {
      clearHover()
      tween = null
      announce = false
      s.dragging = true
      try {
        canvas.setPointerCapture(pointerId)
      } catch {
        // İşaretçi bu arada bırakıldıysa yakalanacak bir şey yok.
      }
      canvas.dataset.dragging = ''
    }
    const onTouchMove = (event: TouchEvent) => {
      if (s.dragging && event.touches.length === 1 && event.cancelable) event.preventDefault()
    }
    const onMove = (event: PointerEvent) => {
      if (!event.isPrimary) return
      if (!s.pressed) {
        if (event.pointerType === 'mouse' && !tween) {
          const { x, y, scale } = position(event)
          setHover(cityAt(markers, x, y, 12 * scale))
        }
        return
      }
      const totalX = event.clientX - s.startX
      const totalY = event.clientY - s.startY
      if (Math.hypot(totalX, totalY) > TAP_SLOP) s.moved = true
      if (s.lock === 'none') {
        if (Math.hypot(totalX, totalY) < LOCK_SLOP) return
        clearHold()
        s.lock = Math.abs(totalX) > Math.abs(totalY) ? 'globe' : 'page'
        if (s.lock === 'page') return
        startDrag(event.pointerId)
      }
      if (!s.dragging || !s.moved) return
      const dx = event.clientX - s.lastX
      const dy = event.clientY - s.lastY
      // Merkezdeki yüzey, ekranın boyutundan bağımsız olarak parmağı izler.
      const radius = size * RADIUS_RATIO
      yaw += dx / (radius * Math.max(0.7, Math.cos(tilt)))
      tilt = clamp(tilt + dy / radius, -TILT_LIMIT, TILT_LIMIT)
      s.lastX = event.clientX
      s.lastY = event.clientY
      invalidate()
    }
    const onUp = (event: PointerEvent) => {
      if (!event.isPrimary) return
      clearHold()
      s.pressed = false
      s.lock = 'none'
      if (!s.dragging) return
      s.dragging = false
      delete canvas.dataset.dragging
    }
    const onClick = (event: MouseEvent) => {
      if (s.moved) return
      const { x, y, scale } = position(event)
      const index = cityAt(markers, x, y, (s.touch ? 22 : 12) * scale)
      if (index >= 0) return select({ index })
      if (still || Math.hypot(x - size / 2, y - size / 2) > size * RADIUS_RATIO) return
      tap = { x, y, start: time }
    }

    canvas.addEventListener('keydown', onKey)
    canvas.addEventListener('globe:reset', reset)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', clearHover)
    canvas.addEventListener('pointerup', onUp)
    // Kürenin dışında bırakılan parmak/fare da basılı durumu bitirir.
    window.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('lostpointercapture', onUp)
    canvas.addEventListener('click', onClick)
    canvas.addEventListener('touchmove', onTouchMove, { passive: false })

    return () => {
      focusCity.current = null
      pause()
      motionQuery.removeEventListener('change', onMotionChange)
      document.fonts?.removeEventListener('loadingdone', invalidate)
      document.removeEventListener('visibilitychange', onVisibility)
      ro.disconnect()
      io.disconnect()
      themeWatch.disconnect()
      canvas.removeEventListener('keydown', onKey)
      canvas.removeEventListener('globe:reset', reset)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', clearHover)
      canvas.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('lostpointercapture', onUp)
      canvas.removeEventListener('click', onClick)
      canvas.removeEventListener('touchmove', onTouchMove)
      clearHold()
    }
  }, [select])

  useEffect(() => {
    if (target) focusCity.current?.(target.index)
  }, [target])

  return (
    <div ref={boxRef} className="size-full">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="application"
        aria-label="Dünya küresi. Ok tuşlarıyla döndür, Page Up ve Page Down ile şehir seç, Home ile İstanbul’a dön."
        aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Home"
        className="home-globe-canvas"
      />
      <span ref={statusRef} role="status" className="sr-only" />
    </div>
  )
}
