import type { Project, ProjectGroup } from '@/lib/content/types'
import { foldTr, matchesTokens, queryTokens } from '@/lib/search'

/**
 * Proje ekranlarının saf metin yardımcıları. `"use client"` DEĞİL: süzgeç
 * adası (istemci) ve sayfalar (sunucu) aynı etiketleri okur.
 */

/** Süzgeç çiplerinin etiketleri, `PROJECT_GROUPS` sırasıyla. */
export const GROUP_LABELS = {
  platform: 'Platformlar',
  oyun: 'Oyunlar',
  arac: 'Araçlar',
} as const satisfies Record<ProjectGroup, string>

/** Adres parametresinin adı: `/projeler?kategori=oyun`. */
export const FILTER_PARAM = 'kategori'
export const SEARCH_PARAM = 'ara'

export function projectSearchUrl(query: string, group: ProjectGroup | null = null) {
  const params = new URLSearchParams()
  if (query) params.set(SEARCH_PARAM, query)
  if (group) params.set(FILTER_PARAM, group)
  return params.size ? `/projeler?${params}` : '/projeler'
}

/** Arşiv ve komut paleti aynı kategori ve teknoloji adlarını tanısın. */
export function projectKeywords(project: Project) {
  const fields = [project.slug, GROUP_LABELS[project.group], ...project.tags]
  if (project.tags.includes('Drizzle')) fields.push('Drizzle ORM')
  if (project.tags.some((tag) => tag.startsWith('Tailwind'))) fields.push('Tailwind CSS')
  if (project.tags.includes('Neon')) fields.push('PostgreSQL')
  if (project.link.includes('.vercel.app')) fields.push('Vercel')
  return fields
}

/** Nokta ve tire isteğe bağlıdır (Socket.io, socketio, next-auth, NextAuth). */
export function projectSearchText(project: Project) {
  return foldTr([project.title, project.category, ...projectKeywords(project)].join(' ')).replace(/[.-]/g, '')
}

export function projectMatcher(query: string) {
  const tokens = queryTokens(query).map((word) => word.replace(/[.-]/g, ''))
  return (text: string) => matchesTokens(text, tokens)
}

/** Süzgeç ve imleci izleyen önizleme aynı listeyi kullanır. */
export const LIST_ID = 'proje-listesi'

export function liveLabel(project: Project) {
  return project.group === 'oyun' ? 'Oyunu Oyna' : 'Siteyi Aç'
}

/**
 * Bir cümleden kısa ilk parça bir künyeye benziyor ("Bu site."): kartın tek
 * cümlesi en az bu uzunlukta olsun, değilse ikinci cümle de eklenir.
 */
const MIN_LEAD_LENGTH = 24

/** Cümle sonu: nokta/ünlem/soru, boşluk, büyük harf ya da tırnakla başlayan yeni cümle. */
const SENTENCE_BREAK = /(?<=[.!?])\s+(?=["'“A-ZÇĞİÖŞÜ0-9])/u

/**
 * Açıklamayı "tek cümle" ve "kalanı" diye böler: kart ve detay başlığı
 * birinciyi, detayın gövdesi ikinciyi gösterir. Metin değişmez, yalnız
 * bölünür.
 */
export function splitLead(text: string): { lead: string; rest: string } {
  const sentences = text.split(SENTENCE_BREAK)
  let count = 1
  while (count < sentences.length && sentences.slice(0, count).join(' ').length < MIN_LEAD_LENGTH) count++
  return { lead: sentences.slice(0, count).join(' '), rest: sentences.slice(count).join(' ') }
}

/** Türkçe Title Case'te küçük kalan bağlaç, edat ve soru ekleri (başta değilse). */
const SMALL_WORDS = new Set(['ve', 'ile', 'için', 'de', 'da', 'mi', 'mı', 'mu', 'mü', 'ya', 'veya'])

/**
 * Veri içindeki küçük harfli künyeyi ("veri sağlayıcı") Title Case'e
 * çevirir. `text-transform: capitalize` KULLANILMAZ: `i → I` üretir, `İ`
 * değil. Büyük harf `tr-TR` yerel ayarıyla.
 *
 * Proje istatistiklerinin etiketleri hem ana sayfa kartında hem proje
 * sayfasında buradan geçer. Ana sayfanın ayrı bir kopyası vardı ve kelime
 * listesi ayrışmıştı: "veri ya da API" iki sayfada farklı yazılacaktı
 * (21 Ekim 2026'da tek yardımcıya indi).
 */
export function titleCaseTr(text: string): string {
  return text
    .split(' ')
    .map((word, i) =>
      i > 0 && SMALL_WORDS.has(word) ? word : word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1),
    )
    .join(' ')
}

/**
 * Durum rozetinin metni. Veride `badge: 'GitHub'` canlı adresi olmayan
 * proje demek; ekranda bir platform adı değil durum yazılır.
 */
const BADGE_LABELS = { Canlı: 'Canlı', GitHub: 'Açık Kaynak' } as const satisfies Record<Project['badge'], string>

export function badgeLabel(badge: Project['badge']): string {
  return BADGE_LABELS[badge]
}

/** Canlı sitenin adresi; yoksa (yalnız kaynak kodu olan proje) null. */
export function liveUrl(project: Project): string | null {
  return project.badge === 'Canlı' && project.link && project.link !== project.github ? project.link : null
}
