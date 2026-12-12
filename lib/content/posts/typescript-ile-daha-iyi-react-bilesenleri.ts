import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'typescript-ile-daha-iyi-react-bilesenleri',
  tag: 'TypeScript',
  title: 'Blog Yazılarım Neden TypeScript’te?',
  excerpt:
    '287 kelimelik bir yazının başında “11 dakika” yazıyordu. TypeScript, tablodaki tek bir eksik alanı bile bulurken bu hatayı nasıl atladı?',
  date: '2026-08-14',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Bu paragrafı bir TypeScript dosyasına yazıyorum. Sonuna nokta koyunca işim bitmiyor. Tırnağı kapatıp virgülü koyacağım, ardından bir sonraki paragraf için yeni bir nesne açacağım.',
    },
    {
      type: 'p',
      text: 'Birkaç cümle yazacaksam Markdown’ın rahatlığını özlüyorum. Ama bir kartın eski ve yeni görünümünü anlatırken iki paragrafın arasına bir karşılaştırma koymak, biraz aşağıya da bir tablo eklemek istiyorum. İşte o zaman bu zahmete değiyor.',
    },

    { type: 'h2', text: 'Bir yazı nasıl duruyor?' },
    {
      type: 'p',
      text: 'Dosyaya önce yazının adını, özetini ve yayın tarihini giriyorum. Altındaki `content` dizisinde paragraflar, ara başlıklar ve örnekler sırayla yer alıyor. Mesela sitenin koyu temasını anlattığım yazıda bir kartın renk tanımını nasıl kısalttığımı şöyle gösterdim.',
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
      text: 'İki satırın yan yana mı, alt alta mı görüneceğine tek bir React bileşeninde karar veriyorum. Böylece Sek-Sek’te zıplamak için oyuncuya ne kadar zaman tanıdığımı anlatırken de aynı düzeni kullanabiliyorum. Yalnızca etiketleri ve sayıları değiştiriyorum.',
    },

    { type: 'h2', text: 'Tipi ortak alan söylüyor' },
    {
      type: 'p',
      text: 'Bir paragraf için bana metin yeter. Tabloda ise sütun adlarına ve satırlara ihtiyacım var. Bütün alanları tek bir yerde topladığımı düşünelim.',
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
      text: 'Son satırda sütun adları da satırlar da eksik. Yine de TypeScript’in bu koda itirazı yok. İki alanın yanına da soru işareti koyup “Bunları yazmasam da olur” diyen benim.',
    },
    {
      type: 'p',
      text: 'Gerçek dosyada her bloğu ayrı ayrı tanımladım. Hepsinde ortak bir alan var. Hangi tanımın geçerli olduğunu `type` değerinden anlıyorum. TypeScript’te buna “discriminated union” deniyor. Örneği kısa tutmak için burada üç türü bıraktım.',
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
      text: 'Şimdi `type` alanına `table` yazdığım anda editör `head` ve `rows` alanlarını da istiyor. Tabloyu sayfaya yerleştiren kodda da işim kolaylaşıyor. `case "table"` içinde `block.rows` değerini doğrudan okuyabiliyorum. Yanlışlıkla `block.text` yazarsam editör o satırı işaretliyor.',
    },

    { type: 'h3', text: 'Unuttuğunu derleyici söylesin' },
    {
      type: 'p',
      text: 'Başlangıçta `switch` içinde tanımadığım bir blokla karşılaşınca `null` döndürüyordum. Diyelim ki yeni bir video bloğu ekledim ama sayfada göstermeyi unuttum. O hâliyle kod çalışacak, yazı yayımlanacak, okur da “Aşağıdaki videoya bak” cümlesinin altında bir sonraki paragrafı bulacaktı.',
    },
    {
      type: 'p',
      text: 'Bu yüzden yazı gövdesini oluşturan bileşende `assertNever` kullanıyorum. Aynı kontrolü yukarıdaki üç blokla denemek için her birini kısa bir metne çevirelim.',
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

    { type: 'h2', text: 'Veriyi tipe çevirmek' },
    {
      type: 'p',
      text: 'Sitenin üst menüsünde bir adresi değiştirince komut paletinin de güncel kalmasını istiyorum. Menüdeki adresleri bir kez yazdım. Paletin hangi adreslere simge ataması gerektiğini o listeden çıkarıyorum.',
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
      text: 'Buradaki `as const` sayesinde TypeScript her adresi yazıldığı hâliyle koruyor. `(typeof NAV_ITEMS)[number]` dizideki herhangi bir öğenin tipini veriyor. Sonuna `["href"]` ekleyince elimde yalnızca üç olasılık kalıyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `type Address = (typeof NAV_ITEMS)[number]['href']
// '/' | '/projeler' | '/blog'`,
    },
    {
      type: 'p',
      text: 'Komut paletinde her adresin simgesini ve kimliğini bir `Record` içinde tutuyorum. Anahtar olarak bu üç adresi kullanıyorum. Menüye dördüncü bir adres eklersem TypeScript palette hangi kaydın eksik olduğunu da gösteriyor.',
    },

    { type: 'h2', text: 'Tip sisteminin yakalayamadığı şey' },
    {
      type: 'p',
      text: 'Eskiden proje kartlarında küçük çizimler vardı. İlk kartta bir not listesi, ikincisinde bir çubuk grafik gösteriyordum. Projelerin sırasını değiştirince not listesi ilk kartta kaldı. Hangi çizimin hangi projeye ait olduğunu proje bilgilerinin arasına ekledim.',
    },
    {
      type: 'p',
      text: 'Bir süre sonra çizimlerin yerine ekran görüntüleri koydum. Çizim adını tuttuğum alanı proje tanımından çıkarmayı ise unutmuşum.',
    },
    {
      type: 'quote',
      text: 'Sayfada tek bir çizim kalmamıştı. Proje eklemek için hâlâ bir çizim adı yazmam gerekiyordu.',
    },
    {
      type: 'p',
      text: 'Benzer bir durum yazıların okuma süresinde de başıma geldi. Bir yazıyı kısaltmıştım. Geriye 287 kelime kalmıştı ama başında hâlâ “11 dakika” yazıyordu. Süreyi `string` olarak tanımlamıştım. “11 dakika” da gayet geçerli bir metindi.',
    },

    { type: 'h2', text: 'Nerede duruyorum?' },
    {
      type: 'p',
      text: 'Artık yazının uzunluğunu hesaplarken bir dakika için 180 kelimeyi esas alıyorum. Kod örneklerinde ise her 22 satıra bir dakika ayırıyorum. Sonuç hâlâ bir tahmin ama yazıyı kısalttığımda süre de ona göre değişiyor.',
    },
    {
      type: 'p',
      text: 'Yazı başlığını seçmek, giriş cümlesini beğenmeyip bir daha yazmak bana kalıyor. Girişten üç satır sildiğimde okuma süresini düzeltmeyi artık siteye bırakabiliyorum.',
    },
  ],
}

export default post
