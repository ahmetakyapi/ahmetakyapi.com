import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'typescript-ile-daha-iyi-react-bilesenleri',
  tag: 'TypeScript',
  title: 'Bu Blogu Neden TypeScript Dosyalarına Yazıyorum?',
  excerpt:
    'Bir tabloda satırları unutursam TypeScript beni uyarıyor. Peki okuma süresi yanlışsa? Blogun içerik yapısını iki gerçek hata üzerinden anlatıyorum.',
  date: '2026-08-14',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Şu an okuduğun paragraf bir TypeScript dosyasında, `type` alanı “lead” olan bir nesnenin içinde duruyor. Bir sonraki paragraf da aynı dizinin ikinci elemanı. Evet, bazen yazı yazarken cümleden çok virgülle ve süslü parantezle uğraşıyorum.',
    },
    {
      type: 'p',
      text: 'Karşılığında editör, yazıya tablo eklediğimde hangi alanları dolduracağımı söylüyor. Yeni bir içerik türü ekleyip onu sayfada gösterecek kodu unutursam da derleme sırasında haberim oluyor.',
    },

    { type: 'h2', text: 'Bir Yazı Nasıl Duruyor' },
    {
      type: 'p',
      text: 'Dosyanın başına adresi, etiketi, başlığı, özeti ve yayın tarihini yazıyorum. Ardından `content` dizisi geliyor. Sayfa o dizideki blokları sırayla çiziyor. İçindekiler listesi de aynı dizideki başlıklardan çıkıyor. Örneğin iki değeri yan yana göstermek için kullandığım blok şöyle görünüyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `{
  type: 'compare',
  label: 'İlk Yükleme',
  before: { label: 'framer-motion ile', value: '181 KB' },
  after: { label: 'CSS ile', value: '104 KB' },
}`,
    },
    {
      type: 'p',
      text: 'Buradaki sayılar eski bir karşılaştırmadan. Yazıya eklerken yalnızca iki etiketi ve değerlerini girmişim. Dar ekranda alt alta mı duracaklar, renkleri nasıl olacak, bunlara tek bir React bileşeninde karar veriyorum. Aynı düzeni Markdown içinde kurmak için her defasında HTML yazmak veya ek bir söz dizimi tanımlamak istemedim.',
    },

    { type: 'h2', text: 'Tipi Ortak Alan Söylüyor' },
    {
      type: 'p',
      text: 'Bütün blokları aynı arayüzle tanımlamayı denesem muhtemelen şöyle bir şey yazardım.',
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
}`,
    },
    {
      type: 'p',
      text: 'Bu tanımla sadece `type` alanını doldurarak boş bir tablo oluşturabiliyorum. Tabloyu çizen bileşen de satırların gerçekten var olup olmadığını kontrol etmek zorunda kalıyor. Her blok türünü ayrı tanımlayıp ortak `type` alanıyla birbirinden ayırdım. TypeScript’te buna “discriminated union” deniyor. Tanımın kısaltılmış hâli şöyle.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/content/types.ts',
      text: `export type Block =
  | { type: 'lead';    text: string }
  | { type: 'p';       text: string }
  | { type: 'h2';      text: string }
  | { type: 'code';    lang: string; text: string; file?: string }
  | { type: 'ul';      items: string[] }
  | { type: 'table';   head: string[]; rows: string[][] }
  | { type: 'stats';   label?: string; items: { value: string; note: string }[] }
  | { type: 'compare'; before: { label: string; value: string }; after: { label: string; value: string } }
  | { type: 'steps';   items: { title: string; text: string }[] }
  // ... callout, quote, ol, h3`,
    },
    {
      type: 'p',
      text: '`switch` içinde `case "table"` dalına geldiğim anda TypeScript artık bir tabloyla uğraştığımı biliyor. `block.rows` ve `block.head` doğrudan kullanılabiliyor. Aynı yerde `block.text` okumaya kalkarsam editör uyarıyor.',
    },

    { type: 'h3', text: 'Unuttuğunu Derleyici Söylesin' },
    {
      type: 'p',
      text: 'Başta `switch` sonunda tanımadığım bir blok gelirse `null` döndürüyordum. Yeni türler eklerken bunun nasıl bir sorun çıkaracağını fark ettim. Örneğin karşılaştırma bloğunun tipini tanımlayıp sayfada göstermeyi unutsam yazımda iki paragrafın arasından koca bir bölüm eksilecekti.',
    },
    {
      type: 'code',
      lang: 'tsx',
      file: 'components/blog/PostBody.tsx',
      text: `function assertNever(value: never): never {
  throw new Error(\`Bilinmeyen blok: \${JSON.stringify(value)}\`)
}

switch (block.type) {
  case 'p':      /* ... */
  case 'table':  /* ... */
  // ... diğer durumlar
  default:
    /* Yeni bir Block türü eklenip burada ele alınmazsa TypeScript
       bu satırda hata verir; blok sessizce kaybolmasın. */
    return assertNever(block)
}`,
    },
    {
      type: 'callout',
      variant: 'tip',
      text: 'Bütün durumlar ele alındıysa `default` dalına ulaşabilecek bir tip kalmıyor. Tek bir dalı eksik bıraktığımda ise `block` hâlâ o tipte olabiliyor. `assertNever` sadece `never` kabul ettiği için derleyici tam bu satırda itiraz ediyor.',
    },

    { type: 'h2', text: 'Veriyi Tipe Çevirmek' },
    {
      type: 'p',
      text: 'Üst menüde de veriden yararlanıyorum. `as const` sayesinde TypeScript, aşağıdaki listedeki adreslerin her birini kendi yazıldığı biçimde hatırlıyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/nav.ts',
      text: `export const NAV_ITEMS = [
  { href: '/', label: 'Ana Sayfa', shortcut: 'G H' },
  { href: '/projeler', label: 'Projeler', shortcut: 'G P' },
  { href: '/blog', label: 'Blog', shortcut: 'G B' },
] as const

export type NavItem = (typeof NAV_ITEMS)[number]`,
    },
    {
      type: 'p',
      text: '`NavItem` dizinin herhangi bir öğesinin tipini veriyor. `NavItem["href"]` ise yalnızca `/`, `/projeler` veya `/blog` olabiliyor. Komut paletindeki simgeleri bu adreslere göre eşleştirdim. Menüye yeni bir adres ekleyip simgesini unutursam TypeScript eksik anahtarı gösteriyor.',
    },

    { type: 'h2', text: 'Tip Sisteminin Yakalayamadığı Şey' },
    {
      type: 'p',
      text: 'Proje kartlarında bir dönem küçük çizimler vardı. İlk kartta bir not listesi, ikincisinde çubuk grafik gösteriyordum. Projelerin sırasını değiştirince çizimler eski yerlerinde kaldı. Her projeye hangi çizimi kullanacağını söyleyen bir alan ekleyerek sorunu çözdüm.',
    },
    {
      type: 'p',
      text: 'Sonra bu çizimlerin yerine gerçek ekran görüntüleri koydum. Çizimin adını tutan alan ise proje tipinde öylece kaldı. Yeni proje eklediğimde hâlâ bu alanı dolduruyordum.',
    },
    {
      type: 'quote',
      text: 'Derleyici eksik bıraktığım her çizim adını buluyordu. O adı artık hiçbir yerde kullanmadığımı fark eden ben oldum.',
    },
    {
      type: 'p',
      text: 'Okuma süresinde de benzer bir hata vardı. Kısa bir yazının üstünde “11 dakika” yazıyordu. Bu değer `string` tipine gayet uygundu. Metni kısalttığımda süreyi güncellemeyi unutmuştum. Sonunda o alanı silip okuma süresini içeriğin kendisinden hesapladım.',
    },

    { type: 'h2', text: 'Nerede Duruyorum' },
    {
      type: 'p',
      text: 'Yalnızca birkaç paragraf yazacağım zaman Markdown’ın rahatlığını özlüyorum. Ama araya bir tablo veya karşılaştırma eklediğim anda bu düzenin bana ne kazandırdığını hatırlıyorum.',
    },
    {
      type: 'p',
      text: 'Bugün yeni bir alan eklemeden önce iki şeye bakıyorum. Bu bilgiyi hangi bileşen okuyacak? Zaten elimdeki veriden hesaplayabilir miyim? Okuma süresini elle yazmaktan ikinci soru sayesinde kurtuldum.',
    },
  ],
}

export default post
