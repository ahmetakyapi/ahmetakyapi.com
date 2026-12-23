/**
 * /projeler süzgecinin kümeleri. `category` on bir farklı değer taşıyor
 * ("Klinik SaaS", "Günlük Oyun"…); süzgeçte on bir çip okunmaz, üç küme
 * okunur. Adres parametresi (`?kategori=oyun`) bu değerlerle aynı.
 */
export const PROJECT_GROUPS = ['platform', 'oyun', 'arac'] as const
export type ProjectGroup = (typeof PROJECT_GROUPS)[number]

export interface Project {
  category: string
  group: ProjectGroup
  /**
   * Ürünün kendisi yalnız koyu temada çalışıyor (karalama, dungeon-mates):
   * ekran görüntüsü tema ile değişmez, detayda künye notu çıkar.
   */
  onlyDark?: boolean
  title: string
  /**
   * Adres kimliği: `/projeler/[slug]` ve ekran görüntüsü klasörü
   * (`public/projects/<slug>/`). Hangi görünümlerin olduğu
   * lib/content/project-shots.ts envanterinde; eski `shot` alanı kalktı. Değişirse eski
   * adres kırılır; next.config.ts'e kalıcı yönlendirme eklenmeli.
   */
  slug: string
  description: string
  /** Kartın altına düşen tek satırlık teknik detay. */
  detail?: string
  tags: string[]
  link: string
  /** Canlı üründeki herkese açık sayfalar veya bölümler. */
  explore?: { title: string; path: string }[]
  github?: string
  accent: string
  /**
   * Ana sayfa ve dizin kartının zemin tonu (3 Ekim 2026, "projenin kendi
   * rengi"). Ekran görüntüsünden alındı: Derinay'ın verideki `accent`i
   * gök mavisi ama arayüzü yeşil-turkuaz, One Piece Hub'ınki kırmızı ama
   * arayüzü altın. Yoksa `accent` kullanılır.
   */
  tint?: string
  badge: 'Canlı' | 'GitHub'
  featured: boolean
  /** Bu projeyi anlatan blog yazısının slug'ı. */
  postSlug?: string
  /** Kart üzerinde gösterilen kısa öne çıkan rakamlar. */
  stats?: { value: string; label: string }[]
}

export type ArtName = 'ziplama' | 'zindan' | 'spoiler' | 'gunes'

export type GlyphName =
  | 'sira'
  | 'kart'
  | 'hedef'
  | 'rota'
  | 'fark'
  | 'tarama'
  | 'dizi'
  | 'saat'
  | 'grafik'
  | 'takvim'
  | 'pasta'
  | 'mum'
  | 'yazi'
  | 'ekran'
  | 'sunucu'
  | 'ortak'

export type Block =
  /** Giriş paragrafı: yazının ilk cümlesi, gövdeden bir punto büyük. */
  | { type: 'lead'; text: string }
  | { type: 'p'; text: string }
  /** Videolu örneklerde aynı boyuttaki sabit görsel yükleme öncesi kapaktır. */
  | { type: 'figure'; src: string; video?: string; width: number; height: number; alt: string; caption: string }
  /** Başlık düzenlendiğinde daha önce paylaşılmış bölüm adresini korur. */
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'code'; lang: string; text: string; file?: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; variant: 'tip' | 'info' | 'warning'; text: string }
  /** Vurgulu tek cümle: bölümü kapatan ya da açan cümle. */
  | { type: 'quote'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  /** Sıfırdan başlayan çubuklar. Birden çok çubukta sonuncusu vurgulu; `legend` aynı sırada. */
  | {
      type: 'bars'
      label: string
      legend?: string[]
      rows: { title: string; bars: { value: number; text: string }[]; detail?: string }[]
      note?: string
    }
  /** Yüzde ekseninde önce → sonra. `from` yoksa tek nokta (başlangıç). */
  | {
      type: 'range'
      label: string
      min: number
      max: number
      rows: { title: string; from?: number; to: number; detail?: string }[]
      note?: string
    }
  /** Saat saat akış. `live`: seansın açık olduğu satırlar, `mark`: açılış ve kapanış. */
  | {
      type: 'timeline'
      label: string
      rows: { time: string; text: string; detail: string; live?: boolean; mark?: boolean }[]
      note?: string
    }
  /** Sırası olmayan maddeler: küçük çizim ya da harfle, numarasız. */
  | { type: 'features'; items: { title: string; text: string; tools?: string; glyph?: GlyphName; letter?: string }[] }
  /** Tek yazıya özel çizim (components/blog/PostViz.tsx → ART). */
  | { type: 'art'; name: ArtName; label: string; note?: string }
  /** İki halin karşılaştırması: öncesi / sonrası. */
  | {
      type: 'compare'
      label?: string
      before: { label: string; value: string }
      after: { label: string; value: string }
      note?: string
    }
  /** Numaralı akış: her adımın kendi başlığı ve açıklaması var. */
  | { type: 'steps'; items: { title: string; text: string }[] }

export interface BlogPost {
  slug: string
  tag: string
  title: string
  excerpt: string
  date: string
  /** Son editöryel güncelleme. Yayın tarihi ve kronolojik sıra sabit kalır. */
  updated?: string
  /**
   * Yazının anlattığı proje (projects.ts `slug`). Kapak görseli ve "ilgili
   * proje" bağlantısı buradan çözülür. Boşsa eski eşleşme geçerli: projenin
   * `postSlug` alanı. Bir projenin birden çok yazısı olabildiği için gerekli;
   * `postSlug` tek yazı taşıyor ve vaka sayfasının ilgili yazısı o kalıyor.
   */
  project?: string
  content: Block[]
}
