import { foldTr, queryTokens } from '@/lib/search'

type Searchable = {
  label: string
  category: string
  description?: string
  keywords?: readonly string[]
}

/** Klavye, noktalama ve kelime araları sonuçları gizlemesin.
 * Ör. "nextjs", "next.js" ya da "next js" aynı etikete gider. */
function compact(value: string) {
  return foldTr(value).replace(/[^a-z0-9]/g, '')
}

export function indexCommand<T extends Searchable>(command: T) {
  return {
    command,
    title: compact(command.label),
    category: compact(command.category),
    description: compact(command.description ?? ''),
    tags: command.keywords?.map((name) => ({ name, key: compact(name) })) ?? [],
  }
}

type Entry<T extends Searchable> = ReturnType<typeof indexCommand<T>>
const TAG_MATCH = 3

/** Bütün kelimeler bulunmalı. Eşitlikte sunucudaki proje ve tarih sırası
 * korunur. Tam ad, başlangıç ve başlık içindeki eşleşmeler önceliklidir. */
function rank(entry: Entry<Searchable>, token: string) {
  if (entry.title === token) return 10
  if (entry.title.startsWith(token)) return 8
  if (entry.title.includes(token)) return 6
  if (entry.category === token) return 5
  if (entry.description.includes(token)) return 4
  if (entry.tags.some((tag) => tag.key.includes(token))) return TAG_MATCH
  if (entry.category.includes(token)) return 1
  return -Infinity
}

export function searchCommands<T extends Searchable>(index: Entry<T>[], query: string) {
  const tokens = [...new Set(queryTokens(query).map(compact).filter(Boolean))]
  const phrase = tokens.join('')
  const invalid = query.trim().length > 0 && !tokens.length
  const results = index.flatMap((entry) => {
    if (invalid) return []
    let score = entry.title === phrase ? 12 : 0
    const tagTokens: string[] = []
    for (const token of tokens) {
      const points = rank(entry, token)
      if (points === -Infinity) return []
      if (points === TAG_MATCH) tagTokens.push(token)
      score += points
    }
    // "oyun drizzle" iki ayrı alandan gelebilir. Sadece eşleşen etiketler
    // görünür ve dar ekranda gerekçe kırpılmasın diye önce onlar gelir.
    const tags = entry.tags.filter(({ key }) => tagTokens.some((token) => key.includes(token)))
    const detail = [...tags.map((tag) => tag.name), entry.command.description].filter(Boolean).join(' · ')
    return [{ command: entry.command, score, detail }]
  })

  // En güçlü sonucun grubu önce. Listeyi de grup sırasıyla düzleştir ki
  // ok tuşları ekranda görünen sırayı aynen izlesin.
  const groups = new Map<string, typeof results>()
  for (const row of results.sort((a, b) => b.score - a.score)) {
    const key = row.command.category
    const group = groups.get(key)
    if (group) group.push(row)
    else groups.set(key, [row])
  }
  return { tokens, groups, rows: [...groups.values()].flat() }
}

/** Metnin özgün yazımı korunur. Arama metnindeki konumları ham karakter
 * konumuna çevirerek "acilis" → "Açılış" ve "socketio" → "Socket.io" bulur.
 * Çakışan eşleşmeler tek vurguda birleşir. */
export function matchingRanges(text: string, tokens: string[]) {
  const offsets: number[] = []
  let key = ''
  for (let i = 0; i < text.length; i++) {
    const char = compact(text[i])
    if (char) {
      key += char
      for (let j = 0; j < char.length; j++) offsets.push(i)
    }
  }
  const ranges: { start: number; end: number }[] = []
  for (let i = 0; i < key.length; i++) {
    for (const token of tokens) {
      if (!key.startsWith(token, i)) continue
      const start = offsets[i]
      const end = offsets[i + token.length - 1] + 1
      const last = ranges.at(-1)
      if (last && start <= last.end) last.end = Math.max(last.end, end)
      else ranges.push({ start, end })
    }
  }
  return ranges
}
