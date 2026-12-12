import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'typescript-ile-daha-iyi-react-bilesenleri',
  tag: 'TypeScript',
  title: 'Blog Yazılarımı TypeScript ile Nasıl Düzenliyorum?',
  excerpt:
    'Bloga bir tablo eklerken satırları yazmayı unutursam editör beni uyarıyor. Aynı tip tanımını React bileşeninde, tabloyu ekrana yerleştirirken de kullanıyorum.',
  date: '2026-08-14',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Bu blogda bir yazı hazırlarken en çok kullandığım öğeler paragraf, ara başlık ve kod örneği. Bazen iki sürümü karşılaştırmak, bazen de birkaç satırlık bir tablo göstermek istiyorum. Her yazıda aynı HTML’i tekrar yazmamak için bu öğeleri ayrı birer içerik türü olarak tanımladım.',
    },

    { type: 'h2', text: 'Bir yazının dosya yapısı', id: 'bir-yazi-nasil-duruyor' },
    {
      type: 'p',
      text: 'Her yazının ayrı bir TypeScript dosyası var. Başlığını, özetini ve tarihini dosyanın başına giriyorum. Yazının gövdesini oluşturan `content` dizisine de öğeleri okuma sırasıyla ekliyorum. Örneğin tema yazısında bir kartın eski ve yeni renk tanımlarını karşılaştırdığım bölüm dosyada şu şekilde duruyor.',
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
      text: 'React bileşeni diziyi sırayla okuyor ve her öğeyi `type` alanına göre ekrana yerleştiriyor. Karşılaştırma bileşeni geniş ekranda iki değeri yan yana, telefonda alt alta gösteriyor. Böylece yazıları tek tek açıp değiştirmem gerekmiyor.',
    },

    { type: 'h2', text: 'Her içerik türü için gerekli alanlar', id: 'tipi-ortak-alan-soyluyor' },
    {
      type: 'p',
      text: 'Bir paragrafın yalnızca metne ihtiyacı var. Tabloda ise sütun adlarını ve satırları da belirtmem gerekiyor. Bu farkı tek bir arayüzde isteğe bağlı alanlarla ifade edersem aşağıdaki tablo da geçerli sayılıyor.',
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
      text: 'Son satırda tablonun sütunları da satırları da eksik. `head` ve `rows` alanlarını isteğe bağlı tanımladığım için TypeScript bu nesneyi kabul ediyor.',
    },
    {
      type: 'p',
      text: 'Bunun yerine her türün alanlarını ayrı ayrı tanımlayıp `type` üzerinden ayırt ediyorum. TypeScript’te bu yapıya “discriminated union” deniyor. Sitedeki tanımın üç türle sınırlı hâli şöyle.',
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
      text: 'Artık `type` alanına `table` yazınca editör `head` ve `rows` alanlarını da istiyor. Tabloyu ekrana yerleştiren kodda `case "table"` içinde `block.rows` değerini doğrudan okuyabiliyorum. Burada `block.text` yazarsam TypeScript tablonun böyle bir alanı olmadığını söylüyor.',
    },

    { type: 'h3', text: 'Yeni bir tür eklediğimde' },
    {
      type: 'p',
      text: 'Yeni bir içerik türü tanımlarken yazı gövdesini oluşturan `PostBody` bileşenine de o türü nasıl göstereceğini eklemem gerekiyor. Eksik bir `case` yüzünden yazının bir bölümü sessizce kaybolmasın diye `assertNever` kullanıyorum.',
    },
    {
      type: 'p',
      text: 'Aşağıdaki örnekte aynı kontrolü üç içerik türünü de kısa bir metne dönüştüren `summary` fonksiyonuna uyguladım.',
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
      type: 'callout',
      variant: 'tip',
      text: 'Bu üç ihtimali de ele aldığım için `default` dalına ulaşabilecek bir değer kalmıyor. TypeScript o noktada `block` için `never` tipini çıkarıyor. Örnekteki `case "table"` satırını silersen tablo da o dala ulaşabiliyor. Derleyici bu kez `assertNever(block)` satırında hata veriyor.',
    },

    { type: 'h2', text: 'Veriden tip türetmek', id: 'veriyi-tipe-cevirmek' },
    {
      type: 'p',
      text: 'Benzer bir kontrolü komut paletinde kullanıyorum. Üst menüye eklediğim her sayfa için palette de bir simge ve bir komut kimliği olmalı. Bu yüzden geçerli adresleri doğrudan menü listesinden alıyorum.',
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
      type: 'p',
      text: '`as const` sayesinde TypeScript her adresi yazıldığı hâliyle koruyor. `(typeof NAV_ITEMS)[number]` dizideki öğelerin tipini veriyor. Bu tipin `href` alanını aldığımda menüdeki üç adresi elde ediyorum.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `type Address = (typeof NAV_ITEMS)[number]['href']
// '/' | '/projeler' | '/blog'`,
    },
    {
      type: 'p',
      text: 'Komut paletindeki simgeleri ve komut kimliklerini `Record` içinde tutup anahtar olarak bu adresleri kullanıyorum. Menüye yeni bir sayfa eklediğimde TypeScript palette hangi kaydın eksik olduğunu gösteriyor.',
    },

    { type: 'h2', text: 'Tiplerin sınırı', id: 'tip-sisteminin-yakalayamadigi-sey' },
    {
      type: 'p',
      text: 'Yazılar için ilk başta okuma süresini de elle giriyordum. Süreyi `string` olarak tanımladığım için birkaç paragrafa indirdiğim bir yazının başında “11 dakika” kalması tip açısından geçerliydi. Metni düzenlediğimde süreyi de güncellemem gerektiğini derleyici bilemezdi.',
    },

    { type: 'h2', text: 'Okuma süresini içerikten hesaplamak', id: 'nerede-duruyorum' },
    {
      type: 'p',
      text: 'Okuma süresini artık `content` dizisinden hesaplıyorum. Paragraflardaki, tablo hücrelerindeki ve görsel açıklamalarındaki kelimeleri sayıyorum. Kod örneklerinde satır sayısını kullanıyorum. Her 180 kelimeye ve her 22 satır koda birer dakika ayırıyorum. İki süreyi toplayıp en yakın dakikaya yuvarlıyor, kısa yazılarda en az bir dakika gösteriyorum.',
    },
    {
      type: 'p',
      text: 'Örneğin 360 kelimelik bir yazıda 22 satır da kod varsa tahmin üç dakika oluyor. Kod örneğini çıkarırsam süre iki dakikaya iniyor. Blog listesiyle yazı sayfası aynı fonksiyonu kullandığı için bu süreyi iki yerde de ayrıca güncellemem gerekmiyor.',
    },
  ],
}

export default post
