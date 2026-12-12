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
  title: 'Açılış Zili’nin Altyapısı ve Veri Kaynakları',
  excerpt:
    'Farklı kaynaklardan aldığım piyasa verilerini sunucuda nasıl işlediğimi ve günlük bülteni hazırlarken Claude’u nasıl kullandığımı anlattım.',
  date: '2026-08-12',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Açılış Zili, ABD borsalarını Türkçe takip etmek isteyenler için geliştirdiğim açık kaynaklı bir site. Ana sayfada seans saatlerini, endeksleri, o gün bilanço açıklayacak şirketleri ve günün ekonomi haberlerini bir araya getirdim.',
    },
    {
      type: 'p',
      text: 'Siteyi Next.js ve TypeScript ile yazdım. Hisse fiyatlarını, şirket haberlerini ve ekonomik verileri farklı kaynaklardan alıp sunucuda bir araya getiriyorum. Aynı verileri hem şirket sayfalarında hem de günlük bülten ve analizleri hazırlarken kullanıyorum.',
    },

    { type: 'h2', id: 'neden-boyle-bir-sey-yaptim', text: 'Açılış Zili’ni neden yaptım?' },
    {
      type: 'p',
      text: 'Sabahları bir sekmede bilanço takvimini, bir başkasında endeksleri, bir diğerinde de günün haberlerini açıyordum. Bir şirketin sonuçlarını ne zaman açıklayacağını öğrenince New York’la aramızdaki saat farkını hesaplamam gerekiyordu.',
    },
    {
      type: 'p',
      text: 'İlk olarak takvimi seans saatlerinin yanına koydum ve bütün saatleri Türkiye saatine çevirdim. Ardından takvimdeki şirketleri kendi sayfalarına bağladım. Böylece bilanço açıklandığında şirketin ne kadar kâr ettiğini ve analistlerin ne beklediğini aynı yerde karşılaştırabiliyorum.',
    },

    { type: 'h2', text: 'Sitede neler var?' },
    {
      type: 'steps',
      items: [
        {
          title: 'Bugün',
          text: 'Ana sayfada seansın açılışına ya da kapanışına kalan süre, endeksler, en çok yükselen ve düşen hisseler ile günün takvimi var.',
        },
        {
          title: 'Şirketler',
          text: 'Fiyat grafiğinin yanında şirketin değerleme oranları, temettüleri ve son haberleri var. İstersem birkaç hisseyi aynı grafikte karşılaştırabiliyorum.',
        },
        {
          title: 'Bilançolar',
          text: 'Takvimde hangi şirketin açılıştan önce, hangisinin kapanıştan sonra bilanço açıklayacağını görebiliyorum.',
        },
        {
          title: 'Piyasa ve Makro',
          text: 'Tahvil faizlerini, VIX’i ve sektörleri buradan takip ediyorum. Fed kararlarının, enflasyon ve istihdam verilerinin açıklanacağı saatler de takvimde.',
        },
        {
          title: 'Yazılar',
          text: 'Günlük bültende piyasa haberlerinin özeti var. Mercek yazılarında ise her seferinde tek bir konu daha ayrıntılı ele alınıyor.',
        },
        {
          title: 'Takip Listesi ve Portföy',
          text: 'Takvimi izlediğim şirketlerle sınırlayabiliyorum. Portföyümde ise hisselerin maliyetini alış gününün kuruyla liraya çeviriyorum.',
        },
      ],
    },

    { type: 'h2', text: 'Nasıl kurdum?' },
    {
      type: 'p',
      text: 'Veri sağlayıcılarına sunucudan bağlanıyorum. Bir hisse için aldığım yanıtı kısa süreliğine önbellekte tutuyorum. Aynı sayfayı bu süre içinde açan herkes için tek bir sorgu yeterli oluyor.',
    },
    {
      type: 'table',
      head: ['Bölüm', 'Kullandığım araçlar', 'Ne işe yarıyor?'],
      rows: [
        ['Arayüz', 'Next.js 16, React 19, TypeScript', 'Sayfanın ilk hâlini sunucuda hazırlıyorum.'],
        ['Tasarım', 'Tailwind CSS v4', 'Renkleri ve boşlukları iki tema için ortak değişkenlerle tanımlıyorum.'],
        ['Veri tabanı', 'Neon PostgreSQL ve Drizzle', 'Sorgulardan dönen değerlerin tiplerini tablo tanımlarından alıyorum.'],
        ['Grafikler', 'lightweight-charts ve SVG', 'Hisse grafikleri için kütüphaneyi kullanıyorum. Küçük grafikleri kendim çiziyorum.'],
        ['Oturum açma', 'next-auth v5', 'Takip listesini ve portföyü kullanıcının hesabıyla ilişkilendiriyorum.'],
        ['Veri kaynakları', 'Alpaca, Finnhub, FRED, TCMB', 'Bu kaynaklardan fiyatları, şirket haberlerini, ekonomik verileri ve dolar kurunu alıyorum.'],
      ],
    },
    {
      type: 'p',
      text: 'Fiyatların ne kadar süreyle önbellekte kalacağını seansa göre belirliyorum. Normal seansta fiyatlar daha sık değiştiği için bu süreyi kısa tutuyorum.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/market-hours.ts',
      text: `export function quoteTtlSeconds(
  status: MarketStatus,
  now: Date = new Date(),
): number {
  switch (status.session) {
    case "regular":
      return boundedTtl(15, status, now);
    case "pre-market":
    case "after-hours":
      return boundedTtl(60, status, now);
    default:
      return boundedTtl(900, status, now);
  }
}`,
    },

    { type: 'h2', id: 'sayilarla', text: 'Önbellek süreleri' },
    {
      type: 'stats',
      label: 'Fiyatlar için belirlediğim en uzun önbellek süreleri',
      items: [
        { value: '15 sn', note: 'Normal seans' },
        { value: '1 dk', note: 'Açılış öncesi ve kapanış sonrası' },
        { value: '15 dk', note: 'Piyasa kapalıyken' },
      ],
    },
    {
      type: 'p',
      text: 'Ön seansta fiyatı bir dakika saklayabilirim. Açılışa otuz saniye kalmışsa bu süreyi `boundedTtl` ile otuz saniyeye indiriyorum. Alt sınırı on beş saniye tuttum. Böylece seans değişirken son birkaç saniyede gelen her istek için sağlayıcıyı yeniden sorgulamıyorum.',
    },

    { type: 'h2', id: 'ekranda-uydurma-sayi-yok', text: 'Fiyatın kaynağı ve işlem saati' },
    {
      type: 'p',
      text: 'Sunucunun sağlayıcıdan yanıt aldığı saatle borsada işlemin gerçekleştiği saat farklı olabiliyor. On beş saniyede bir sorgu yapsam bile veri sağlayıcısı bana on beş dakika önceki işlemi gönderebilir.',
    },
    {
      type: 'ul',
      items: [
        'Fiyatın yanına kaynağını ve işlem saatini ekliyorum. Saati ancak yaklaşık olarak biliyorsam bunu belirtiyorum.',
        'Veri gecikmeli geliyorsa fiyatın yanına bir uyarı koyuyorum.',
        'Bir endeksi borsa yatırım fonu (ETF) üzerinden izliyorsam kartta fonun sembolü de yer alıyor.',
        'Hiç fiyat bulamazsam o alanı boş bırakıyorum. Sıfır yazarsam hisse bütün değerini kaybetmiş gibi görünür.',
      ],
    },
    {
      type: 'p',
      text: 'Bütün sağlayıcıların yanıtlarını aynı TypeScript tipine dönüştürüyorum. Başarılı yanıtta veriyle birlikte kaynağını ve sunucunun veriyi aldığı saati tutuyorum. İstek başarısız olursa kota aşımı ve yanıt alınamaması gibi durumları ayrı ayrı kaydediyorum.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/providers/types.ts',
      text: `export type ProviderOk<T> = {
  ok: true;
  data: T;
  source: DataSource;
  fetchedAt: Date;
  stale?: boolean;
};

export type ProviderFail = {
  ok: false;
  source: DataSource;
  reason: FailReason;
  message: string;
};

export type ProviderResult<T> = ProviderOk<T> | ProviderFail;`,
    },
    {
      type: 'p',
      text: 'İstek hata verirse (`ok: false`) aynı veriyi başka bir sağlayıcıdan almaya çalışıyorum. Yalnızca önceki işlem gününün fiyatına ulaşabildiysem bu kez `ok: true` ile birlikte `stale: true` dönüyorum. Arayüz bu bilgiyi kullanarak fiyatı tarihiyle birlikte gösteriyor.',
    },

    { type: 'h3', text: 'Brent kartını neden kaldırdım?' },
    {
      type: 'p',
      text: 'Brent petrol için bulduğum ücretsiz kaynaktan bazen birkaç gün önceki fiyat geliyordu. Denediğim diğer kaynak ise Brent’i takip eden bir fonun fiyatını veriyordu. Bir varil petrolün fiyatı ile fondaki bir payın fiyatı farklı olduğu için Brent kartını kaldırdım.',
    },
    {
      type: 'p',
      text: 'Altını takip eden fonu ise kendi sembolüyle, GLD olarak gösteriyorum. Karttaki tutar bir fon payının fiyatı.',
    },

    { type: 'h2', id: 'orani-degil-girdisini-saklamak', text: 'Fiyat/kazanç oranını nasıl hesaplıyorum?' },
    {
      type: 'p',
      text: 'SNDK sayfasını kontrol ederken sağlayıcıdan aldığım fiyat/kazanç oranını hisse başına kârla çarptım. Sonuç 1.144 dolardı. Sayfada ise hissenin fiyatı 1.212 dolardı. Sağlayıcının oranı hesaplarken kullandığı fiyat daha eskiydi.',
    },
    {
      type: 'p',
      text: 'Artık son on iki ayın hisse başına kârını veri tabanında saklıyorum. Sayfada gösterdiğim fiyatı bu değere bölerek F/K oranını kendim hesaplıyorum. Şirket zarar etmişse ya da kârı sıfırsa oranı göstermiyorum.',
    },
    {
      type: 'callout',
      variant: 'tip',
      text: 'Bu hesabı kontrol etmek için F/K oranıyla hisse başına kârı çarpıyorum. Yuvarlama farkı dışında sayfanın başındaki fiyatı elde etmem gerekiyor.',
    },

    { type: 'h2', text: 'Yazıları kim yazıyor?' },
    {
      type: 'p',
      text: 'Günlük bülteni, Mercek yazılarını ve bilanço analizlerini Claude hazırlıyor. Bunun için claude.ai üzerinde farklı saatlerde çalışan görevler tanımladım. Her görev siteden o günün verilerini alıyor, metni hazırlayıp siteye geri gönderiyor. Yazıları PostgreSQL’e kaydedip okura bu kayıtları gösteriyorum.',
    },
    {
      type: 'table',
      head: ['İçerik', 'Hazırlanma zamanı', 'Yayımlandığı bölüm'],
      rows: [
        ['Bilanço analizi', 'Sonuçlar açıklandıkça, gün içinde birkaç kez', 'Bilançolar'],
        ['Günlük bülten', 'Seans öncesi', 'Ana sayfa'],
        ['Mercek', 'Açılıştan önce ve kapanıştan sonra', 'Mercek'],
        ['Haftalık bülten', 'Pazartesi sabahı', 'Bülten'],
      ],
    },
    {
      type: 'p',
      text: 'Örneğin teknik analizde hareketli ortalamaları sunucuda fiyat geçmişinden hesaplayıp Claude’a gönderiyorum. Claude bu değerleri yorumluyor. Yanıtta eksik bir alan varsa yazıyı kaydetmeden önce görevi tekrar çalıştırabiliyorum.',
    },
    {
      type: 'p',
      text: 'Grafiği çizerken kullanacağım değerleri yazıyla birlikte saklıyorum. Grafiği sayfa açıldığında bu değerlerden çiziyorum. Böylece aynı grafik telefonda ekranın genişliğine, koyu temada da sitenin renklerine uyum sağlıyor.',
    },
  ],
}

export default post
