import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'spoiler-vermeyen-wiki',
  tag: 'Ürün',
  title: 'One Piece Hub’da Aylarca Açık Kalan Spoiler Perdesi',
  excerpt:
    'Düğme korumanın açık olduğunu söylüyordu ama kartlar her şeyi gösteriyordu. Aynı React hook’unu kullanan bileşenler birbirinden nasıl habersiz kaldı?',
  date: '2026-09-01',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'One Piece Hub’da kaldığım hikâyeyi seçtim. Köşedeki düğme seçimimi gösterdi. Biraz aşağı kaydırınca henüz izlemediğim bölümlerin adları ve görselleri karşıma çıktı. Sayfayı yeniledim, hepsi gizlendi.',
    },
    {
      type: 'p',
      text: 'Bu hatanın can sıkıcı bir yanı vardı. One Piece Hub’ı tam da böyle bir sahneyle karşılaşmamak için yazmıştım. Türkçe bir rehberde karakterleri, bölümleri ve savaşları ararken ileride olacakları yanlışlıkla öğrenmek istemiyordum.',
    },

    { type: 'h2', text: 'Sitede Neler Var' },
    {
      type: 'steps',
      items: [
        {
          title: 'Arklar ve Bölümler',
          text: 'Seriyi aynı hikâyeyi anlatan bölüm gruplarına, yani arklara ayırdım. Ana hikâyenin dışında kalan bölümleri listeden çıkardım. İzlediğin bölümleri işaretleyebiliyorsun. Giriş yaparsan ilerlemen hesabında, yapmazsan tarayıcında saklanıyor.',
        },
        {
          title: 'Karakterler ve Tayfalar',
          text: 'Karakter sayfalarında tayfa, ödül geçmişi ve ilk görünüm bilgileri var. İlişkiler ekranında karakterlerin dostluklarını, akrabalıklarını ve rekabetlerini görebilirsin.',
        },
        {
          title: 'Dünya',
          text: 'Şeytan meyveleri, haki, mekânlar ve serinin büyük karşılaşmaları için ayrı sayfalar hazırladım.',
        },
        {
          title: 'Bilgi yarışması',
          text: 'İzlediğin hikâyeyle ilgili soruları çözebiliyorsun. Hesabında o ana kadarki en iyi sonuç saklanıyor.',
        },
        {
          title: 'Komut Paleti',
          text: '⌘K ile karakter, ark, meyve ya da sayfa adı arayabiliyorsun. Telefonda arama tam ekran açılıyor.',
        },
      ],
    },

    { type: 'h2', text: 'Nasıl Kurdum' },
    {
      type: 'p',
      text: 'Arayüzü Next.js 14 ve TypeScript ile yazdım. Stillerde Tailwind, animasyonlarda Framer Motion kullandım. Arkları, karakterleri ve soruları TypeScript dosyalarında tutuyorum. Böylece içerik değişikliklerini Git’te izleyebiliyor, eksik bir alanı derlemede yakalayabiliyorum.',
    },
    {
      type: 'p',
      text: 'İzleme geçmişi ve yarışma puanları kişiden kişiye değişiyor. Bu kayıtlar için Neon üzerinde PostgreSQL ve Drizzle kullandım.',
    },
    {
      type: 'p',
      text: 'Böylece aynı ark listesini herkese sunabiliyorum. Hangi kartın örtüleceğini ise o sırada sayfaya bakan kişinin tercihi belirliyor.',
    },

    { type: 'h2', text: 'Spoiler Nedir, Kod Açısından' },
    {
      type: 'p',
      text: 'İlk kuralı dar tuttum. Her arkın listedeki sırasını biliyorum. Okurun seçtiği arktan sonra gelenleri gizliyorum. Bu seçimin bir sınırı var. İzlediğin arkın sonuna henüz ulaşmamış olsan bile o arkın içeriği görünür kalıyor.',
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
      text: 'Fonksiyonun ilk iki dönüşü de önemli. Koruma kapalıysa ya da kartın hangi arka ait olduğunu bulamıyorsam kartı gösteriyorum. Bu kararla etiketi eksik bir kaydın erken görünmesi riskini de kabul etmiş oldum.',
    },
    {
      type: 'callout',
      variant: 'warning',
      text: 'İçerik tarayıcıya geliyor. Bu özellik, listeyi gezerken istemeden görebileceğin ayrıntıları örtüyor. Sayfanın kaynak kodunda aynı bilgiler bulunabilir.',
    },

    { type: 'h2', text: 'Okuyucuya "Neredesin" Diye Sormak' },
    {
      type: 'p',
      text: 'Bölüm numarasını sormak yerine son izlediğin arkı seçmeni istiyorum. Benim için “Alabasta’yı bitirdim” demek, bölüm numarasını hatırlamaktan daha kolay. Uzun bir listeyi kaydırmak zorunda kalma diye arkları daha geniş hikâye gruplarının, yani sagaların altına yerleştirdim.',
    },
    {
      type: 'p',
      text: 'Köşedeki düğme seçtiğin arkı ve korumanın durumunu gösteriyor. Hatayı ararken ilk baktığım yer de bu düğmeydi.',
    },

    { type: 'h2', text: 'Perde Aylarca Hiçbir Şeyi Örtmemiş' },
    {
      type: 'p',
      text: 'Aynı özel React hook’unu hem düğmeden hem de her bir karttan çağırıyordum. Her çağrı kendi durumunu oluşturuyordu. Düğmeden ark seçince yalnızca düğmenin durumu değişiyordu. Tercih tarayıcıya kaydedildiği için sayfayı yenilediğimde bütün kartlar aynı değerle başlıyor, hata ortadan kayboluyordu.',
    },
    {
      type: 'compare',
      label: 'Arkı seçtikten hemen sonra, sayfayı yenilemeden',
      before: { label: 'Her kartta ayrı durum', value: 'Kartlar açık' },
      after: { label: 'Ortak durum', value: 'Sonraki arklar gizli' },
      note: 'Sayfayı yenileyerek yaptığım denemelerde her iki sürüm de doğru çalışıyor görünüyordu.',
    },
    {
      type: 'p',
      text: 'Tercihi tek bir React Context sağlayıcısına taşıdım. Artık kartlar ve düğme aynı değeri okuyor. Ark seçildiğinde koruma kendiliğinden açılıyor. Düğmede de kaç arkın gizlendiği veya seçimin duraklatıldığı yazıyor.',
    },
    {
      type: 'quote',
      text: 'Aynı hook’u çağırınca kodu paylaşmıştım. Düğmeyle kartların birbirinden haberi yoktu.',
    },

    { type: 'h2', text: 'Gizlenen Şey Nasıl Görünmeli' },
    {
      type: 'p',
      text: 'Gizlenecek kartları listeden çıkarmayı düşündüm. O durumda seçtiğin ark sitenin son kaydı gibi görünecekti. Listenin devamı olduğunu göstermek için kartların yerini korudum.',
    },
    {
      type: 'p',
      text: 'Kartın görselini, adını ve özetini bulanıklaştırıyor, bölüm sayısını kaldırıyorum. Üzerinde “Spoiler” uyarısı kalıyor. Tıklarsan sadece o kart açılıyor.',
    },
    {
      type: 'p',
      text: 'İlk sürümde bir ayrıntıyı atlamışım. CSS ile bulanıklaştırdığım kartın erişilebilir adında saga bilgisi duruyordu. Görsel olarak sakladığım bir ipucunu ekran okuyucu seslendirebiliyordu. Gizli bir kartı sınarken artık erişilebilir adına da bakmam gerektiğini biliyorum.',
    },

    { type: 'h2', text: 'Karakter İlişkileri: Neden Çember' },
    {
      type: 'p',
      text: 'Karakterler arasındaki aile, arkadaşlık, rekabet ve ittifak ilişkilerini bir şemaya yerleştirmek istedim. Aklıma ilk gelen yöntem, bağlı karakterlerin birbirini çektiği, diğerlerinin birbirini ittiği bir yerleşimdi.',
    },
    {
      type: 'p',
      text: 'Sonra iki filtre arasında geçerken gözümün hep aynı karakteri aradığını düşündüm. İsimleri çemberin üzerine eşit aralıklarla dizdim. Yalnızca düşmanlıkları gösterdiğimde Luffy olduğu yerde kalıyor, sadece ondan çıkan çizgiler değişiyor.',
    },

    { type: 'h2', text: 'Ne Öğrendim' },
    {
      type: 'p',
      text: 'Hatanın tekrarını yakalamak için bugün iki adımı ayrı ayrı denerdim. Seçimi yaptığım anda kartlar değişiyor mu? Sayfayı kapatıp geri döndüğümde aynı kartlar hâlâ gizli mi? İkinci deneme aylarca ilkini atladığımı fark ettirmedi.',
    },
    {
      type: 'p',
      text: 'Yazıyı hazırladığım sürümde bu koruma yalnızca ark listesini kapsıyordu. Karakter sayfasına doğrudan giden biri ileride olacakları hâlâ öğrenebilirdi. Bir karakterin ilk göründüğü arkı biliyorum. Asıl zor soru, aynı karakterin sayfasındaki her bilginin hikâyenin neresinde ortaya çıktığı.',
    },
  ],
}

export default post
