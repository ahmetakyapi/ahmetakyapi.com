import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'spoiler-vermeyen-wiki',
  tag: 'Ürün',
  title: 'One Piece Hub’da Kartlar Neden Gizlenmiyordu?',
  excerpt:
    'Kaldığım yeri seçince düğme güncelleniyor, ilerideki bölümlerin görselleri ise ancak sayfayı yenileyince gizleniyordu. Aynı React kodunu kullanan 36 kartın birbirinden haberi yokmuş.',
  date: '2026-09-01',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'One Piece Hub’da nerede kaldığımı seçtim. Köşedeki düğme korumanın açık olduğunu gösteriyordu. Biraz aşağı kaydırınca henüz izlemediğim kısımların adları, görselleri, hatta özetleri karşıma çıktı. Sayfayı yeniledim. Bu kez hepsi gizlendi.',
    },
    {
      type: 'p',
      text: 'One Piece izlerken bazen tek merak ettiğim, bir karakterin ilk kez hangi bölümde göründüğü. Adını aratıp da ileride kiminle karşılaşacağını öğrenmek istemiyorum. Türkçe bir rehber hazırlamaya tam da bu yüzden başlamıştım.',
    },

    { type: 'h2', text: 'Sitede neler var?' },
    {
      type: 'p',
      text: 'One Piece’te aynı hikâyeyi anlatan bölümler bir araya gelince bir “ark” oluşturuyor. Birkaç arkın bir araya geldiği daha uzun hikâyeye de “saga” deniyor. Rehberde ana hikâyeyi takip eden bölümleri bu sırayla dizdim. Bir arkı bitirince o kısım için hazırladığım soruları çözebiliyorsun.',
    },
    {
      type: 'p',
      text: 'Bir karakterin sayfasında tayfasını, ödülünün zamanla nasıl değiştiğini ve hikâyeye ne zaman katıldığını görebiliyorsun. Şeytan meyveleri, mekânlar ve büyük karşılaşmalar için de ayrı sayfalar var. Hepsine tek arama kutusundan ulaşmak için Mac’te ⌘K, Windows ve Linux’ta Ctrl+K kısayolunu ekledim.',
    },

    { type: 'h2', text: 'Nasıl kurdum?' },
    {
      type: 'p',
      text: 'Arayüzü Next.js 14 ve TypeScript ile yazdım. Arkları, karakterleri ve soruları TypeScript dosyalarında tutuyorum. Bir bölümün özetini değiştirince Git’te eski hâlini görebiliyor, bir karaktere zorunlu bir alan eklemeyi unutmuşsam bunu derleme sırasında fark edebiliyorum.',
    },
    {
      type: 'p',
      text: 'İzlediğin bölümleri işaretlediğinde, giriş yapmadıysan kayıtlar tarayıcında kalıyor. Hesabına girdiğinde izleme geçmişini ve en iyi yarışma puanlarını Neon’daki PostgreSQL veritabanında saklıyorum. Spoiler tercihiyse ayrı bir kayıt. Son izlediğin bölümü işaretlemen, sonraki kartları kendiliğinden gizlemiyor.',
    },

    { type: 'h2', text: 'Spoiler nedir (kod açısından)?' },
    {
      type: 'p',
      text: 'Kuralı bir örnekle anlatayım. Alabasta’yı seçtiğimde, Alabasta ve öncesindeki kartlar açık kalıyor. Sonrakiler gizleniyor. Alabasta’nın ortasındaysam aynı arkın sonuyla ilgili bir ayrıntıyı hâlâ görebilirim. Çünkü kod yalnızca iki arkın listedeki sırasını karşılaştırıyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'hooks/useSpoilerGate.tsx',
      text: `const isSpoiler = useCallback((arcSlug: string | undefined) => {
  if (!active || !arcSlug) return false
  const targetIndex = ARCS.findIndex(a => a.slug === arcSlug)
  if (targetIndex === -1) return false
  return targetIndex > currentArcIndex
}, [active, currentArcIndex])`,
    },
    {
      type: 'p',
      text: 'Son satırdaki `>` işareti, seçtiğin arkı açık bırakıyor. Ondan önceki iki `return false` da birer tercih. Korumayı kapattıysan ya da kartın hangi arka ait olduğunu bulamıyorsam içeriği gösteriyorum. Bu yüzden bir kaydın ark bilgisini eksik bırakmak, o kartın erken görünmesine yol açabilir.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: 'Başlıklar ve görseller tarayıcıya geliyor. Listeyi gezerken üzerlerini örtüyorum. Sayfanın kaynak kodunu açarsan aynı bilgileri orada görebilirsin.',
    },

    { type: 'h2', text: 'Okuyucuya “Neredesin?” diye sormak' },
    {
      type: 'p',
      text: 'Bana nerede kaldığımı sorarsan “Alabasta’yı bitirdim” diyebilirim. Son izlediğim bölümün numarasını söylemek içinse dönüp bakmam gerekir. Bu yüzden köşedeki düğmeye bastığında arkları saga başlıkları altında sıralıyorum. İçlerinden birini seçmen yeterli.',
    },

    { type: 'h2', text: 'Perde aylarca hiçbir şeyi örtmemiş' },
    {
      type: 'p',
      text: 'Hatayı ararken önce düğmeyi kontrol ettim. Seçtiğim ark doğruydu. Tarayıcının `localStorage` kaydında da aynı değer vardı. Öyleyse kartlar hangi değeri okuyordu?',
    },
    {
      type: 'p',
      text: 'Düğmede de her kartta da `useSpoilerGate()` çağırıyordum. Bu fonksiyonun içinde bir `useState` vardı. Her çağrıda React ayrı bir kayıt tutuyordu. O sırada listede 36 kart vardı. Düğmeyi de sayarsak aynı tercih için 37 ayrı değer tutmuşum. Düğmedeki değer değişince kartların hepsi eski seçimi göstermeye devam ediyordu.',
    },
    {
      type: 'p',
      text: 'Sayfayı yenilediğimde bütün kartlar baştan kuruluyor, her biri son seçimi `localStorage` üzerinden okuyordu. Hatayı aylarca gözden kaçırmamın sebebi de buydu. Her yenilemede kendi elimle düzeltiyordum.',
    },
    {
      type: 'compare',
      label: 'Alabasta’yı seçtiğim anda',
      before: { label: 'Her kart kendi seçimini okuyor', value: 'Sonraki kartlar açık' },
      after: { label: 'Hepsi aynı seçimi okuyor', value: 'Sonraki kartlar gizli' },
      note: 'Sayfayı yenileyince iki sürümde de aynı sonuç görünüyordu.',
    },
    {
      type: 'p',
      text: 'Seçimi bir kez, `SpoilerGateProvider` içinde tutmaya başladım. Düğme ve kartlar artık bu değeri React Context üzerinden okuyor. Ark seçtiğinde koruma da açılıyor. Düğmede kaç arkın gizlendiğini görebiliyor, kaldığın yeri kaybetmeden korumayı duraklatabiliyorsun.',
    },

    { type: 'h2', text: 'Gizlenen şey nasıl görünmeli?' },
    {
      type: 'p',
      text: 'Sonraki kartları listeden çıkarsam rehber Alabasta’da bitiyor sanabilirsin. Bu yüzden kartları yerinde bıraktım. Adı, özeti ve görseli bulanıklaştırıp bölüm sayısını kaldırıyorum. Üstte “Spoiler” yazıyor. Merak edip tıklarsan yalnızca o kart açılıyor.',
    },
    {
      type: 'p',
      text: 'Hâlâ açıkta kalan bir ayrıntı var. Kartta saga adını gizliyorum ama bağlantının `aria-label` metninde aynı isim duruyor. Ekran okuyucu, bağlantıyı seslendirirken bu ipucunu da veriyor. “Gizli kartı göster” gibi daha sade bir etiket burada daha iyi iş görürdü.',
    },

    { type: 'h2', text: 'Karakter ilişkileri — Neden çember?' },
    {
      type: 'p',
      text: 'Karakterlerin dostluklarını, akrabalıklarını ve rekabetlerini gösteren şemada da yerlerin sabit kalmasını istedim. İlk aklıma gelen, birbirine bağlı karakterleri yan yana çeken bir yerleşimdi. O zaman her filtre değişiminde Luffy’yi yeniden aramam gerekecekti.',
    },
    {
      type: 'p',
      text: 'Masaüstünde karakterleri bir çemberin üzerine eşit aralıklarla dizdim. Aile bağlarından rekabete geçince Luffy yerinde kalıyor, değişen çizgileri takip edebiliyorum. Telefonda ise çemberi küçültmek yerine seçtiğin karakterin ilişkilerini alt alta gösteriyorum.',
    },

    { type: 'h2', text: 'Ne öğrendim?' },
    {
      type: 'p',
      text: 'Bugün bu özelliği denerken arkı seçtiğim anda kartların gizlenip gizlenmediğine bakarım. Ancak ondan sonra sayfayı yeniler, seçimin saklanıp saklanmadığını kontrol ederim. Aylarca yalnızca seçimin saklandığını doğrulamışım.',
    },
    {
      type: 'p',
      text: 'Şimdilik koruma ark listesini kapsıyor. Doğrudan karakter sayfasına gittiğimde hâlâ dikkatli okumam gerekiyor. Bir karakterin hangi bölümde ortaya çıktığını biliyorum. Peki o karakterin bir başkasıyla akraba olduğunu biz hangi bölümde öğrendik? Bir gün ilişki şemasına da aynı perdeyi çekeceksem önce bu bilgiyi kaydetmem gerekecek.',
    },
  ],
}

export default post
