import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'typescript-ile-daha-iyi-react-bilesenleri',
  tag: 'TypeScript',
  title: '287 Kelimelik Yazının Başında “11 dk” Yazıyordu',
  excerpt:
    'Bu blogda Markdown kullanmıyorum, her yazı bir TypeScript dosyası. Derleyici bazı hatalarımı hemen yakalıyor, bazılarını ise hiç görmüyor. İkisinden de örnekler var.',
  date: '2026-08-14',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'Bu blogdaki bir yazının üstünde uzun süre “11 dk” yazdı. Yazı 287 kelimeydi, iki dakikada bitiyordu. Metni kısaltmış, süreyi değiştirmeyi unutmuşum. Böyle unutkanlıkları yakalasın diye TypeScript kullanıyordum ama bu konuda bana bir faydası olmadı.',
    },

    { type: 'h2', text: 'Markdown Yerine Bir Dizi', id: 'bir-yazi-nasil-duruyor' },
    {
      type: 'p',
      text: 'Şu an okuduğun yazı bir TypeScript dosyası. İçinde paragraf, başlık, kod, tablo gibi bloklar sırayla duruyor. Tema yazısındaki bir karşılaştırma dosyada şöyle görünüyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `const card: Block = {
  type: 'compare',
  label: 'Kartın Zemin Rengi',
  before: { label: 'Önce', value: 'bg-white dark:bg-[#0c0e17]' },
  after: { label: 'Sonra', value: 'bg-surface' },
}`,
    },
    {
      type: 'p',
      text: 'Düz metin için bu biraz fazla uğraş, Markdown’da iki yıldızla halledeceğim yerler oluyor. Ama yazılarıma sık sık karşılaştırma kutusu ya da adım listesi koyuyorum ve Markdown’da bunların karşılığı yok. Ya kendime özel bir yazım uyduracaktım ya da metnin içine HTML gömecektim. Blokta yalnızca ne olduğunu yazıyorum, telefonda alt alta mı yan yana mı duracağına site karar veriyor.',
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
      text: 'Son satırda ne sütunu ne satırı olan bir tablo var ve TypeScript bunu kabul ediyor. Her alan isteğe bağlı olduğu için hiçbirinin eksikliğini hata saymıyor.',
    },
    {
      type: 'p',
      text: 'Bunun yerine her türe kendi alanlarını verdim, TypeScript hangisi olduğunu `type` alanından anlıyor. Bu yapının adı “discriminated union”. Sitedeki tanımın üç türle kısaltılmış hali şöyle.',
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
      text: 'Sitede uzun süre altı blok türü vardı ve onları çizen `switch`, tanımadığı bir tür gelirse hiçbir şey çizmiyordu. Sonra tek seferde yedi tür daha ekledim. O satır öyle kalsaydı, birini çizmeyi unuttuğumda derleme geçer ama yazının bir parçası sayfada görünmezdi.',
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
      text: '`default` dalına düşebilecek bir tür kalmadığında `block` değerinin tipi `never` oluyor ve kod derleniyor. Bir `case` eksikse `assertNever(block)` satırı hata veriyor. Örnekten `case \'table\'` satırını silersen kendin de görebilirsin.',
    },

    { type: 'h2', text: 'Menüyü Tipe Çevirmek', id: 'veriyi-tipe-cevirmek' },
    {
      type: 'p',
      text: 'Benzer bir şeyi üst menüde de kullanıyorum.',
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
      text: '`as const` olmasa adreslerin tipi düz `string` olurdu, onunla birlikte yalnızca bu üç adres geçerli. Komut paletindeki simgeleri bu adreslerle eşliyorum. Menüye dördüncü bir sayfa eklersem ona da simge koyana kadar site derlenmiyor.',
    },

    { type: 'h2', text: 'Derleyicinin Göremediği', id: 'tip-sisteminin-yakalayamadigi-sey' },
    {
      type: 'p',
      text: '“11 dk” yazısına dönersem, o alanın tipi `string` idi ve “11 dk” da geçerli bir `string`. TypeScript değerin biçimine bakıyor, yazının gerçekten kaç dakika sürdüğünü bilemez.',
    },
    {
      type: 'p',
      text: 'Benzer bir şey bir kez daha başıma geldi. Proje kartlarındaki önizleme çizimlerini kaldırıp yerlerine gerçek ekran görüntülerini koydum ama çizimi seçen alan tipte kaldı. On üç projenin hepsinde doluydu ve artık hiçbir bileşen onu okumuyordu. Derleyici eksik alanı söylüyor, kimsenin kullanmadığı alan için bir şey demiyor.',
    },

    { type: 'h2', text: 'Elle Yazılmayan Süre', id: 'nerede-duruyorum' },
    {
      type: 'p',
      text: 'Sonunda okuma süresi alanını sildim, süreyi artık yazının kendisinden hesaplıyorum. Her 180 kelimeye ve her 22 satır koda birer dakika veriyorum, toplamı en yakın dakikaya yuvarlıyorum. 360 kelime ve 22 satır kod üç dakika ediyor, kodu çıkarırsam iki.',
    },
  ],
}

export default post
