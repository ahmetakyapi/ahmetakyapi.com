import type { BlogPost } from '../types'

/*
 * 9 Ekim 2026'da baştan yazıldı. Önceki hali doğrudan şemaya ve hata avına
 * giriyordu; sahibinin isteği: yazı önce sitenin ne olduğunu, kimin için
 * yapıldığını ve nasıl kurulduğunu anlatsın, teknik kararlar ondan sonra
 * gelsin. Dil günlük konuşma dili.
 */
export const post: BlogPost = {
  slug: 'acilis-zili-nasil-yapildi',
  tag: 'Ürün',
  title: 'Açılış Zili’nde Fiyatları Nasıl Kontrol Ediyorum?',
  excerpt:
    'ABD borsasını Türkçe izlemek için Açılış Zili’ni yazdım. Fiyatlar gecikince ne gösteriyorum, F/K oranını nasıl hesaplıyorum, Brent kartını neden sildim?',
  date: '2026-08-12',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Açılış Zili’ni sabahları açtığım sekmeleri kapatabilmek için yazdım. ABD borsası açılmadan önce hangi şirketler bilanço açıklayacak, günün önemli verisi saat kaçta gelecek, endeksler ne durumda? Bunları tek ekranda, Türkçe ve Türkiye saatiyle görmek istiyordum.',
    },
    {
      type: 'p',
      text: 'Siteye adını veren geri sayım hâlâ ana sayfada. Altında da o günün takvimi, haberler ve bülten var. Kaynak kodunu da açtım.',
    },

    { type: 'h2', text: 'Neden Böyle Bir Şey Yaptım' },
    {
      type: 'p',
      text: 'Bir şirketin sonuçlarını “kapanıştan sonra” açıklayacağını okumak bana yetmiyordu. O akşam bilgisayarın başına saat kaçta dönmeliyim? New York ile İstanbul arasındaki fark yıl içinde değişiyor. Üstelik bilanço takvimini tutan siteyle fiyatı gösteren uygulamanın saatleri de birbirini tutmayabiliyor.',
    },
    {
      type: 'p',
      text: 'İlk işim takvimi açılış ve kapanış saatlerinin yanına yerleştirmek oldu. Şirket adına tıklayınca beklentileri, bilanço gelince de açıklanan sonuçları görebileceğim bir sayfa ekledim.',
    },

    { type: 'h2', text: 'Sitede Neler Var' },
    {
      type: 'p',
      text: 'Bir şirketi seçip takvime ekleyene kadar bu bölümler arasında gidip geliyorum.',
    },
    {
      type: 'steps',
      items: [
        {
          title: 'Bugün',
          text: 'Açılışa ne kadar kaldığına, endekslere ve günün takvimine bakıyorum. Seans başlayınca en çok yükselen ve düşen hisseleri de burada görüyorum.',
        },
        {
          title: 'Şirketler',
          text: 'Şirket sayfasında fiyat grafiğiyle birlikte değerleme oranları, analist beklentileri, temettüler ve haberler var. İstersem birkaç hisseyi aynı ölçekte karşılaştırabiliyorum.',
        },
        {
          title: 'Bilançolar',
          text: 'Şirketin sonuçları açılıştan önce mi, kapanıştan sonra mı açıklayacağını takvimden kontrol ediyorum. Sonuçlar gelince beklentiyle gerçekleşen değeri yan yana okuyorum.',
        },
        {
          title: 'Piyasa ve Makro',
          text: 'Tahvil faizlerini, VIX’i ve sektörleri burada izliyorum. Fed kararlarıyla enflasyon ve istihdam verilerinin açıklanacağı saatler de takvimde.',
        },
        {
          title: 'Yazılar',
          text: 'Günlük bülten o günün gündemini topluyor. Mercek yazılarında tek bir olaya daha yakından bakabiliyorum. Rehber ve sözlük de buradan erişebildiğim başvuru kaynakları.',
        },
        {
          title: 'Takip Listesi ve Portföy',
          text: 'Listeye eklediğim şirketlerin bilanço takvimini ayrıca görebiliyorum. Portföyde alış gününün kurunu kullanarak maliyetimi TL cinsinden de izliyorum.',
        },
      ],
    },

    { type: 'h2', text: 'Nasıl Kurdum' },
    {
      type: 'p',
      text: 'Ana sayfanın büyük bölümünü sunucuda hazırlıyorum. Bu sayede fiyatı alan, kontrol eden ve önbelleğe yazan kod aynı yerde duruyor.',
    },
    {
      type: 'table',
      head: ['Parça', 'Ne Kullandım', 'Neden'],
      rows: [
        ['Arayüz', 'Next.js 16, React 19, TypeScript', 'Sayfanın ilk hâlini sunucuda hazırlıyorum. Etkileşim gerektiren bölümler tarayıcıda çalışıyor.'],
        ['Stil', 'Tailwind CSS v4', 'İki temada da aynı renk ve boşluk değişkenlerini kullanıyorum.'],
        ['Veritabanı', 'Neon PostgreSQL ve Drizzle', 'Sorguların dönüş tiplerini tablo tanımlarından çıkarıyorum.'],
        ['Grafikler', 'lightweight-charts', 'Hisse grafikleri için kütüphaneyi kullandım. Küçük grafikleri SVG ile çizdim.'],
        ['Giriş', 'next-auth v5', 'Takip listesi ve portföy için hesap.'],
        ['Veri', 'Alpaca, Finnhub, FRED, TCMB', 'Fiyat ve grafikler, şirket profili ve haberler, makro seriler, dolar kuru.'],
      ],
    },
    {
      type: 'p',
      text: 'Her ziyaretçi aynı hisseye baktığında sağlayıcıdan tekrar fiyat istesem kotayı kısa sürede tüketirdim. Önbelleği sunucuda paylaşıyorum. Aşağıdaki fonksiyon normal seansta fiyatı 15 saniye, açılış öncesinde ve kapanış sonrasında bir dakika, piyasa kapalıyken de 15 dakika saklıyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/market-hours.ts',
      text: `export function quoteTtlSeconds(status: MarketStatus): number {
  switch (status.session) {
    case "regular":     return 15   // seans içinde taze olsun
    case "pre-market":
    case "after-hours": return 60   // hareket az
    default:            return 900  // kapalı: fiyat durgun, kotayı harcama
  }
}`,
    },

    { type: 'h2', text: 'Ekranda Uydurma Sayı Yok' },
    {
      type: 'p',
      text: 'Önbelleği 15 saniyede bir yenileyebilirim. Sağlayıcı gecikmeli veri gönderiyorsa o 15 saniye fiyatın yaşını söylemez. Kartları tasarlarken bu ayrımı görünür kılmaya çalıştım.',
    },
    {
      type: 'ul',
      items: [
        'Fiyatın yanına kaynağını ve saatini yazıyorum. Saat yaklaşık ise bunu belirtiyorum.',
        'Gecikmeli fiyatları işaretliyorum.',
        'Bir endeksin hareketini borsa yatırım fonu (ETF) üzerinden izlediğimde kartta fonun sembolünü gösteriyorum.',
        'Kaynaklardan veri gelmediyse kartı boş bırakıyorum.',
      ],
    },
    {
      type: 'p',
      text: 'Sağlayıcılardan biri kotanın dolduğunu söylerken diğeri hiç yanıt vermeyebiliyor. Bağlantı kodunda bu farklılıkları tek bir sonuç tipinde topladım. Böylece bir kart “veri alınamadı” derken sayfanın geri kalanı çalışmaya devam edebiliyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/providers/types.ts',
      text: `type ProviderResult<T> =
  | { ok: true;  data: T; source: string; fetchedAt: Date }
  | { ok: false; source: string; reason: FailReason; message: string }

type FailReason = "missing-key" | "rate-limited" | "not-found" | "upstream-error"`,
    },
    {
      type: 'p',
      text: 'Ana kaynaktan yanıt alamazsam varsa yedek kaynağı deniyorum. Veritabanında önceki bir fiyat bulursam tarihini ve güncellik uyarısını da gönderiyorum. İlgili API anahtarını tanımlamadan projeyi çalıştırdığımda da aynı hata yolunu kullanabiliyorum.',
    },

    { type: 'h3', text: 'Bir Kartı Kaldırmak da Bir Karar' },
    {
      type: 'p',
      text: 'Brent petrol fiyatı için bulduğum ilk kaynak birkaç gün geriden geliyordu. Daha sık güncellenen bir Brent fonunu denedim. Bu kez “Brent” başlığının altında bir fon payının fiyatı duruyordu. Kartı açan biri haklı olarak varil fiyatı okuduğunu sanacaktı. İhtiyacıma uyan ücretsiz bir kaynak bulamayınca kartı kaldırdım.',
    },
    {
      type: 'quote',
      text: 'Kartın başlığında verdiğim yanlış fikri altına küçük bir açıklama yazarak düzeltemedim.',
    },

    { type: 'h2', text: 'Oranı Değil, Girdisini Saklamak' },
    {
      type: 'p',
      text: 'Aynı sorun bilanço ekranında daha zor fark ediliyor. Analizi yazdığım gün sağlayıcının verdiği fiyat/kazanç (F/K) oranını kaydettim diyelim. Ertesi gün sayfanın tepesindeki fiyat değişiyor. Alttaki F/K ise hâlâ dünkü fiyata göre hesaplanmış.',
    },
    {
      type: 'p',
      text: 'Veritabanına son dört çeyreğin toplam hisse başına kârını yazıp ekrandaki fiyatı bu değere bölüyorum. Büyüme verisi için bir de dönem bilgisi ekledim. Aynı şirketin PEG oranını iki kaynaktan karşılaştırırken birinin gelecek döneme ilişkin tahmini, diğerinin geçmiş on iki ayı kullandığını gördüm.',
    },
    {
      type: 'callout',
      variant: 'tip',
      text: 'Geçmiş bir analize o günün oranını yazacaksam tarihini de ekliyorum. Güncel fiyatla yan yana göstereceğim oranıysa o fiyatla yeniden hesaplıyorum.',
    },

    { type: 'h2', text: 'Yazıları Kim Yazıyor' },
    {
      type: 'p',
      text: 'Günlük bülteni, Mercek yazılarını ve bilanço analizlerini bir dil modeli hazırlıyor. claude.ai üzerinde zamanladığım görevler sitedeki bir API’den o günün verilerini alıyor, metni hazırlıyor ve sonucu başka bir API üzerinden kaydediyor. İki istek de kimlik doğrulaması gerektiriyor. Sen sayfayı açtığında sunucu veritabanında hazır duran yazıyı getiriyor.',
    },
    {
      type: 'table',
      head: ['Görev', 'Ne Zaman', 'Nereye'],
      rows: [
        ['Bilanço analizi', 'Sonuçlar açıklandıkça, gün içinde birkaç kez', 'Bilançolar'],
        ['Günlük bülten', 'Seans öncesi', 'Ana sayfa'],
        ['Mercek', 'Açılıştan önce ve kapanıştan sonra', 'Mercek'],
        ['Haftalık bülten', 'Pazartesi sabahı', 'Bülten'],
      ],
    },
    {
      type: 'p',
      text: 'Göstergeleri sitede hesaplıyorum. Modelin görevi bunları yorumlamak. Gönderdiği metin beklenen yapıya uymazsa yanıta veri şemasını da ekliyorum ki görev hatayı düzelterek yeniden deneyebilsin. Bu kontrol yazının biçimini denetliyor. Yorumun doğruluğu ayrı bir konu.',
    },
    {
      type: 'p',
      text: 'Yazılardaki grafikleri de site çiziyor. Modele bir çubuk grafiğin satırlarını ya da karşılaştırılacak iki değeri yazdırmak yetiyor. Renkler ve boyutlar sayfanın temasına uyuyor.',
    },

    { type: 'h2', text: 'Bir de Saatler Vardı' },
    {
      type: 'p',
      text: 'New York’ta normal seans 09.30’da başlıyor. İstanbul’da bu saat, ABD yaz saatindeyken 16.30’a, kışın 17.30’a denk geliyor.',
    },
    {
      type: 'callout',
      variant: 'warning',
      text: 'Takvimde gelecek ayın bilançosunu gösterirken bugünkü saat farkını kullanırsan yaz saati geçişine denk gelen haftalarda bir saat yanılabilirsin.',
    },
    {
      type: 'p',
      text: 'Saatleri olayın gerçekleşeceği tarihe göre dönüştürüyorum. Erken kapanışları da aynı dosyada tutuyorum. Türkçe arayüzde İstanbul, İngilizcede New York saati öne çıkıyor.',
    },

    { type: 'h2', text: 'Sayılarla' },
    {
      type: 'stats',
      label: 'Fiyatın önbellekte kalma süresi',
      items: [
        { value: '15 sn', note: 'Normal seans' },
        { value: '1 dk', note: 'Açılış öncesi ve kapanış sonrası' },
        { value: '15 dk', note: 'Piyasa kapalıyken' },
      ],
    },
    {
      type: 'p',
      text: 'Bu süreleri yukarıdaki fonksiyonda değiştirince doğrudan iki yerde etkisini görüyorum. Sağlayıcıya kaç istek gönderiyorum ve yeni bir fiyat ekrana ne kadar sonra yansıyor?',
    },

    { type: 'h2', text: 'Geriye Dönüp Bakınca' },
    {
      type: 'p',
      text: 'Brent kartında etiketin, F/K oranında ise iki sayıyı yan yana koymanın ne kadar önemli olduğunu öğrendim. İkisinde de API isteği başarılıydı. Birinin yanlış anlaşılacağını, ötekinin ertesi gün eskiyeceğini görmek için kartı okuyan kişinin yerine geçmem gerekti.',
    },
    {
      type: 'p',
      text: 'Daha sonra aynı soruna yükselen hisseler listesinde rastladım. O kez hata, “bugün” kelimesinin gece yarısı hangi günü anlattığında saklıydı.',
    },
  ],
}

export default post
