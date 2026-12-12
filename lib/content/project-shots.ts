import { projectShot, shotRendition, type ShotView } from '@/lib/project-shot'
import HASHES from '../../scripts/shot-renditions.lock.json'
import RENDITIONS from './shot-renditions.json'

/**
 * Ölçüler asıl WebP dosyasına aittir. Küçük kopyaları ve sürüm anahtarlarını
 * npm run shots üretir. Tek temalı çekimlerde dosya adı "-light" ile biter.
 */
type Size = { width: number; height: number }

export type ShotSet = {
  views: readonly ShotView[]
  /** false: tek görsel (açık dosyası okunur), tema ile değişmez. */
  themed: boolean
  size: Readonly<Partial<Record<ShotView, Size>>>
  /**
   * Görsel her temada koyu (tek temalı koyu uygulama ya da eski koyu
   * çekim). Açık temada kapak çerçevesi bir ton güçlenir: koyu görselin
   * kenarı açık zeminde çerçevesiz bir delik gibi duruyordu. Ölçüldü:
   * açık dosyaların ortalama parlaklığı koyu temalı çekimlerde 24-36 / 255.
   */
  darkInk?: boolean
  /** İki temada da koyu görsel gösterilir (açık görsel okunmuyorsa). */
  alwaysDark?: boolean
}

const FULL = { desktop: { width: 2160, height: 1350 }, 'desktop-2': { width: 2160, height: 1350 }, mobile: { width: 780, height: 1688 } } as const
const ALL_VIEWS = ['desktop', 'desktop-2', 'mobile'] as const

export const PROJECT_SHOTS = {
  'acilis-zili': { views: ALL_VIEWS, themed: true, size: FULL },
  // İstanbul'da oyun içi görünüm ve yatay telefon kontrolleri.
  'sek-sek': {
    views: ALL_VIEWS,
    themed: false,
    size: {
      desktop: { width: 2560, height: 1440 },
      'desktop-2': { width: 2560, height: 1440 },
      mobile: { width: 1688, height: 780 },
    },
  },
  digynotes: { views: ALL_VIEWS, themed: true, size: FULL },
  nimbstia: {
    views: ['desktop', 'desktop-2', 'desktop-3'],
    themed: true,
    size: {
      desktop: { width: 2400, height: 1470 },
      'desktop-2': { width: 2120, height: 1320 },
      'desktop-3': { width: 1960, height: 1360 },
    },
  },
  'ehliyet-kampi': {
    views: ALL_VIEWS,
    themed: true,
    size: { ...FULL, desktop: { width: 1600, height: 1000 } },
  },
  derinay: { views: ALL_VIEWS, themed: true, size: FULL },
  mimio: { views: ALL_VIEWS, themed: true, size: FULL },
  /* Açık temanın görselinde başlık altın rengi ve parlak bir resmin üstünde
     okunmuyordu (3 Ekim 2026); iki temada da koyu görsel. */
  'onepiece-hub': { views: ALL_VIEWS, themed: true, size: FULL, alwaysDark: true, darkInk: true },
  elevenforge: { views: ALL_VIEWS, themed: true, size: FULL },
  keskealsaydim: { views: ALL_VIEWS, themed: true, size: FULL },
  harfiyen: { views: ALL_VIEWS, themed: true, size: FULL },
  karalama: { views: ALL_VIEWS, themed: false, size: FULL, darkInk: true },
  'dungeon-mates': { views: ALL_VIEWS, themed: false, size: FULL, darkInk: true },
  'ramazan-vakitleri': { views: ALL_VIEWS, themed: false, size: FULL, darkInk: true },
  'dev-starter': { views: ALL_VIEWS, themed: true, size: FULL },
  'ahmetakyapi-com': { views: ALL_VIEWS, themed: true, size: FULL },
} as const satisfies Record<string, ShotSet>

export type ShotSlug = keyof typeof PROJECT_SHOTS

export type ShotSources = {
  light: string
  dark?: string
  width: number
  height: number
  /** Temaya göre srcset (küçük kopyalar + asıl dosya); ThemedImage'a `sizes` ile. */
  srcSet?: { light: string; dark?: string }
}

const WIDTHS: Readonly<Partial<Record<ShotView, readonly number[]>>> = RENDITIONS

// Aynı dosya adıyla güncellenen bir görselin eski sürümü tarayıcıda kalmasın.
// Küçük kopyalar da aynı asıl dosyanın özetiyle sürümlenir.
function versioned(src: string, width?: number) {
  const hash = (HASHES as Record<string, string>)[`public${src}`]
  const path = width ? shotRendition(src, width) : src
  return hash ? `${path}?v=${hash.slice(0, 10)}` : path
}

/** Asıl dosya ve küçük kopyaları: `… 640w, … 1280w, <asıl> 2160w`. Yalnız küçültülür. */
function srcSetOf(src: string, view: ShotView, width: number): string | undefined {
  const smaller = (WIDTHS[view] ?? []).filter((w) => w < width)
  if (smaller.length === 0) return undefined
  return [...smaller.map((w) => `${versioned(src, w)} ${w}w`), `${versioned(src)} ${width}w`].join(', ')
}

/**
 * ThemedImage'a doğrudan verilecek kaynaklar; görünüm yoksa `null`.
 *
 *   const shot = shotSources('mimio', 'desktop')
 *   shot && <ThemedImage {...shot} alt="…" />
 */
export function shotSources(slug: string, view: ShotView): ShotSources | null {
  if (!(slug in PROJECT_SHOTS)) return null
  const set: ShotSet = PROJECT_SHOTS[slug as ShotSlug]
  const size = set.size[view]
  if (!set.views.includes(view) || !size) return null
  const light = projectShot(slug, view, set.alwaysDark ? 'dark' : 'light')
  const dark = set.themed && !set.alwaysDark ? projectShot(slug, view, 'dark') : undefined
  const lightSet = srcSetOf(light, view, size.width)
  return {
    light: versioned(light),
    dark: dark && versioned(dark),
    width: size.width,
    height: size.height,
    srcSet: lightSet ? { light: lightSet, dark: dark && srcSetOf(dark, view, size.width) } : undefined,
  }
}

/** Görsel her temada koyu mu (bkz. `ShotSet.darkInk`). */
export function isDarkInk(slug: string): boolean {
  if (!(slug in PROJECT_SHOTS)) return false
  const set: ShotSet = PROJECT_SHOTS[slug as ShotSlug]
  return set.darkInk === true
}
