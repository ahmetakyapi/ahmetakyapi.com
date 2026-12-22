import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'typescript-ile-daha-iyi-react-bilesenleri',
  tag: 'TypeScript',
  title: '287 Kelimelik Yazının Başında “11 Dakika” Yazıyordu',
  excerpt:
    'Bu blogda Markdown yok, her yazı bir TypeScript dosyası. Derleyicinin hangi hatamı yakaladığını, hangisine hiç ses çıkarmadığını anlattım.',
  date: '2026-08-14',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: 'Bu blogdaki bir yazının üstünde uzun süre “11 dakika” yazdı. Yazı 287 kelimeydi, iki dakikada bitiyordu. Metni kısaltmış, süreyi unutmuşum. Kullandığım dil tam da böyle unutkanlıkları yakalasın diye seçtiğim TypeScript’ti ve hiç itiraz etmedi.',
    },

    { type: 'h2', text: 'Markdown Yerine Bir Dizi', id: 'bir-yazi-nasil-duruyor' },
    {
      type: 'p',
      text: 'Şu an okuduğun yazı bir TypeScript dosyası. İçinde sırayla dizilmiş bloklar var: paragraf, başlık, kod, tablo, karşılaştırma. Tema yazısındaki bir karşılaştırma dosyada şöyle duruyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `const card: Block = {
  type: 'compare',
  label: 'Kartın zemin rengi',
  before: { label: 'Önce', value: 'bg-white dark:bg-[#0c0e17]' },
  after: { label: 'Sonra', value: 'bg-surface' },
}`,
    },
    {
      type: 'p',
      text: 'Düz metin için bu fazla uğraş. Markdown’da iki yıldızla halledeceğim yerler oluyor. Ama yazılarıma sık sık karşılaştırma kutusu ya da adım listesi koyuyorum ve Markdown’da bunların karşılığı yok. Ya kendime özel bir yazım uyduracaktım ya da metnin içine HTML gömecektim. Blokta yalnızca ne olduğunu söylüyorum, telefonda alt alta mı yan yana mı duracağına site karar veriyor.',
    },

    { type: 'h2', text: 'Satırsız Tablo', id: 'tipi-ortak-alan-soyluyor' },
    {
      type: 'p',
      text: 'Blokları tarif etmenin kolay yolu, her alanı isteğe bağlı yapmak.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `interface Block {
  type: string
  text?: string
  items?: string[]
  head?: string[]
  rows?: string[][]
}

const table: Block = { type: 'table' }`,
    },
    {
      type: 'p',
      text: 'Son satıra bak. Ne sütunu ne satırı olan bir tablo ve TypeScript bunu kabul ediyor. Her alan isteğe bağlı olunca hiçbirinin eksikliği hata sayılmıyor.',
    },
    {
      type: 'p',
      text: 'Bunun yerine her türe kendi şeklini verdim. Hangisi olduğunu `type` alanı söylüyor. TypeScript’te bunun adı “discriminated union”.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/content/types.ts',
      text: `export type Block =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }`,
    },
    {
      type: 'p',
      text: 'Artık `type: \'table\'` yazdığım anda editör `head` ve `rows` istiyor. Tabloyu çizen kodda `block.text` yazarsam da tablonun böyle bir alanı olmadığını söylüyor.',
    },
    { type: 'h3', text: 'Sessizce Kaybolan Bloklar' },
    {
      type: 'p',
      text: 'Sitede uzun süre altı blok türü vardı ve onları çizen `switch`, tanımadığı tür gelirse hiçbir şey çizmiyordu. Sonra tek seferde yedi tür ekledim. O satır dursaydı, birini çizmeyi unuttuğumda yazının bir parçası ekrandan yok olurdu. Derleme de geçerdi.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `function assertNever(value: never): never {
  throw new Error(\`Bilinmeyen blok tipi: \${JSON.stringify(value)}\`)
}

function summary(block: Block): string {
  switch (block.type) {
    case 'p':     return block.text
    case 'ul':    return block.items.join(', ')
    case 'table': return block.head.join(' | ')
    default:      return assertNever(block)
  }
}`,
    },
    {
      type: 'p',
      text: '`default` dalına düşebilecek bir tür kalmadığında `block` değerinin tipi `never` oluyor ve her şey yolunda. Bir `case` eksikse `never` olmuyor, `assertNever(block)` satırı kızarıyor. Dene: örnekten `case \'table\'` satırını sil.',
    },

    { type: 'h2', text: 'Menüyü Tipe Çevirmek', id: 'veriyi-tipe-cevirmek' },
    {
      type: 'p',
      text: 'Aynı numarayı üst menüde de kullanıyorum.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/nav.ts',
      text: `export const NAV_ITEMS = [
  { href: '/', label: 'Ana Sayfa', shortcut: 'G H' },
  { href: '/projeler', label: 'Projeler', shortcut: 'G P' },
  { href: '/blog', label: 'Blog', shortcut: 'G B' },
] as const`,
    },
    {
      type: 'code',
      lang: 'ts',
      text: `type Address = (typeof NAV_ITEMS)[number]['href']
// '/' | '/projeler' | '/blog'`,
    },
    {
      type: 'p',
      text: '`as const` olmasa adreslerin tipi düz `string` olurdu. Onunla birlikte yalnızca bu üç adres geçerli. Komut paletindeki simgeleri bu adreslerle eşliyorum. Menüye dördüncü sayfayı eklediğim gün palet, simgesini koyana kadar derlenmiyor.',
    },

    { type: 'h2', text: 'Derleyicinin Göremediği', id: 'tip-sisteminin-yakalayamadigi-sey' },
    {
      type: 'p',
      text: 'Şimdi o 11 dakikaya dönelim. Alanın tipi `string` idi. “11 dakika” da kusursuz bir `string`. Tip, değerin şekline bakıyor. Doğru olup olmadığını bilemez.',
    },
    {
      type: 'p',
      text: 'Aynı yerden bir kez daha yandım. Proje kartlarındaki önizleme çizimlerini kaldırıp yerlerine gerçek ekran görüntülerini koydum. Çizimi seçen alan ise tipte kaldı. Her projede özenle doldurmaya devam ettim, hiçbir bileşen okumuyordu. Derleyici eksik olanı söylüyor, fazla olanı söylemiyor.',
    },

    { type: 'h2', text: 'Elle Yazılmayan Süre', id: 'nerede-duruyorum' },
    {
      type: 'p',
      text: 'Okuma süresi alanını sildim. Süreyi artık yazının kendisinden hesaplıyorum: her 180 kelimeye ve her 22 satır koda birer dakika, toplamı en yakın dakikaya yuvarlıyorum. 360 kelime ve 22 satır kod üç dakika ediyor. Kodu çıkarırsam iki.',
    },
    {
      type: 'p',
      text: 'Yanlış yazabileceğim bir değeri kontrol etmenin en iyi yolu, onu hiç yazmamakmış.',
    },
  ],
}

export default post
