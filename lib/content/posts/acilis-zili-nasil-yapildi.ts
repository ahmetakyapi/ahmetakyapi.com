import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'acilis-zili-nasil-yapildi',
  tag: 'Ürün',
  title: 'Fiyat/Kazanç Oranı Neden Tutmuyordu?',
  excerpt:
    'Açılış Zili’nde bir hissenin fiyatıyla fiyat/kazanç oranı birbirini tutmuyordu. Sebebini ararken piyasa verisini nasıl topladığımı, neyi boş bıraktığımı ve yazıları kime yazdırdığımı da anlattım.',
  date: '2026-08-12',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'SNDK’nın sayfasını kontrol ederken fiyat/kazanç oranını hisse başına kazançla çarptım ve 1.144 dolar buldum. Aynı sayfanın üstünde hissenin fiyatı 1.212 dolar yazıyordu.',
    },
    {
      type: 'p',
      text: 'Oranı veri sağlayıcısından hazır alıyordum ve sağlayıcı onu daha önceki bir fiyatla hesaplamıştı. Yani oran bir zamanlar doğruydu, sonra fiyat değişmiş, oran yerinde kalmıştı. Böyle hataları yakalamak zor, çünkü iki sayıya da ayrı ayrı bakınca bir gariplik göremiyorsun.',
    },

    { type: 'h2', text: 'Üç Sekme ve Bir Saat Hesabı', id: 'neden-boyle-bir-sey-yaptim' },
    {
      type: 'p',
      text: 'Siteyi yapmadan önce sabahları bir sekmede bilanço takvimi, birinde endeksler, birinde de haberler açık oluyordu. Saatler New York’a göre olduğu için bir şirketin ne zaman açıklama yapacağını bulduktan sonra bir de saat farkını eklemekle uğraşıyordum.',
    },
    {
      type: 'p',
      text: 'İlk iş takvimi seans saatlerinin yanına koyup hepsini Türkiye saatine çevirdim. Gerisi zamanla eklendi.',
    },

    { type: 'h2', text: 'Bugün Sitede Olanlar', id: 'sitede-neler-var' },
    {
      type: 'features',
      items: [
        {
          title: 'Bugün',
          text: 'Seansın açılışına ya da kapanışına kalan süre, endeksler, günün en çok yükselen ve düşen hisseleri, günün takvimi.',
          glyph: 'saat',
        },
        {
          title: 'Şirketler',
          text: 'Fiyat grafiği, değerleme oranları, son bilanço ve haberler. Birkaç hisseyi aynı grafikte karşılaştırabiliyorsun.',
          glyph: 'grafik',
        },
        {
          title: 'Bilançolar',
          text: 'Kim açılıştan önce, kim kapanıştan sonra açıklıyor. Sonuç gelince beklentiyle yan yana.',
          glyph: 'takvim',
        },
        {
          title: 'Ünlü Yatırımcılar',
          text: 'Büyük fonların üç ayda bir bildirmek zorunda olduğu portföyler (13F). Kim ne almış, ne satmış.',
          glyph: 'pasta',
        },
        {
          title: 'Teknik Analiz',
          text: 'İşlem günlerinde üç kez, açılıştan önce ve seans içinde.',
          glyph: 'mum',
        },
        {
          title: 'Yazılar',
          text: 'Günlük bülten, tek bir olayı uzun uzun anlatan Mercek ve günün tek grafiği.',
          glyph: 'yazi',
        },
      ],
    },

    { type: 'h2', text: 'Sayfanın Arkasında Ne Var?', id: 'nasil-kurdum' },
    {
      type: 'features',
      items: [
        {
          title: 'Arayüz',
          tools: 'Next.js 16, React 19, TypeScript',
          text: 'Sayfanın ilk halini sunucuda hazırlıyorum.',
        },
        {
          title: 'Tasarım',
          tools: 'Tailwind CSS v4',
          text: 'Renkleri ve boşlukları iki tema için ortak değişkenlerle tanımlıyorum.',
        },
        {
          title: 'Veri tabanı',
          tools: 'PostgreSQL, Drizzle',
          text: 'Sorgulardan dönen değerlerin tiplerini tablo tanımlarından alıyorum.',
        },
        {
          title: 'Grafikler',
          tools: 'lightweight-charts, SVG',
          text: 'Hisse grafikleri için kütüphaneyi kullanıyorum, küçük grafikleri kendim çiziyorum.',
        },
        {
          title: 'Oturum açma',
          tools: 'next-auth v5',
          text: 'Takip listesini ve portföyü kullanıcının hesabıyla ilişkilendiriyorum.',
        },
        {
          title: 'Veri kaynakları',
          tools: 'Alpaca, Finnhub, FRED, TCMB',
          text: 'Fiyatları, şirket haberlerini, ekonomik verileri ve dolar kurunu bunlardan alıyorum.',
        },
      ],
    },
    {
      type: 'p',
      text: 'Tarayıcı veri sağlayıcılarına hiç bağlanmıyor, bütün istekler sunucudan gidiyor. Ücretsiz kaynaklar dakikada belli sayıda istek kabul ediyor, bu yüzden bin kişi aynı hisseye baksa da sağlayıcıya tek sorgu gitmesi gerekiyor.',
    },

    { type: 'h2', text: 'Fiyatı Ne Kadar Saklıyorum?', id: 'sayilarla' },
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
    {
      type: 'bars',
      label: 'Bir Fiyatı En Fazla Ne Kadar Saklıyorum?',
      rows: [
        { title: 'Normal seans', bars: [{ value: 15, text: '15 saniye' }] },
        { title: 'Açılış öncesi ve kapanış sonrası', bars: [{ value: 60, text: '1 dakika' }] },
        { title: 'Piyasa kapalıyken', bars: [{ value: 900, text: '15 dakika' }] },
      ],
    },
    {
      type: 'p',
      text: 'Piyasa kapalıyken son seansın fiyatı duruyor, onu 15 dakika saklamanın bir zararı yok. Dikkat etmem gereken yer seansın değiştiği an. Ön seansta fiyatı bir dakika saklıyorum. Açılışa 30 saniye kala da aynı süreyi kullansam, eski seansın fiyatı açılıştan sonraki ilk 30 saniyede hala ekranda kalırdı. `boundedTtl` bu yüzden süreyi seansın bitişine göre kısaltıyor ama 15 saniyenin altına da indirmiyor.',
    },

    { type: 'h2', text: 'Bilmiyorsam Boş Bırakıyorum', id: 'ekranda-uydurma-sayi-yok' },
    {
      type: 'p',
      text: 'Baştan beri uymaya çalıştığım bir kural var, ekrana uydurma sayı koymuyorum. Söylemesi kolay ama eksik bir değer kodda sen farkına varmadan sıfıra dönüşebiliyor. Uygularken şöyle yapıyorum.',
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
      text: 'Kodda da her sağlayıcının yanıtını aynı tipe çeviriyorum. Bu tipte verinin yanında nereden ve ne zaman geldiği de duruyor.',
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
      text: 'Buradaki `stale`, “veri var ama eski” demek. Bunu “veri yok” gibi işlesem elimdeki işe yarar bilgiyi atmış olurum, güncel veri gibi göstersem de okuru yanıltırım. Ayrı bir alan olması bu yüzden işime yarıyor.',
    },
    { type: 'h3', text: 'Brent Kartını Neden Kaldırdım?' },
    {
      type: 'p',
      text: 'Brent petrol için bulduğum ücretsiz kaynaklardan biri bazen birkaç gün geriden geliyordu. Diğeri de petrolün kendisini değil, petrolü takip eden bir fonun fiyatını veriyordu ve fonun bir payıyla bir varil petrol aynı şey değil. İkisi de içime sinmeyince kartı kaldırdım. Altın için ise fonu gösteriyorum ama kartta adı neyse o yazıyor, GLD.',
    },

    { type: 'h2', text: 'Oranı Değil, Girdisini Almak', id: 'orani-degil-girdisini-saklamak' },
    {
      type: 'p',
      text: 'SNDK’daki sorunu, ABD hisselerinde sağlayıcının hazır oranını kullanmayı bırakarak çözdüm. Ondan artık yalnızca son on iki ayın hisse başına kazancını alıyorum ve oranı sayfadaki fiyattan kendim hesaplıyorum. Fiyat değişince oran da değişiyor. Şirket zarar etmişse oranı hiç göstermiyorum, çünkü eksi bir F/K’nın okura faydası yok.',
    },
    {
      type: 'callout',
      variant: 'tip',
      text: 'Sen de bir yerden hazır oran alıp ekrana koyuyorsan bir kere tersinden çarp. Aynı sayfadaki fiyatı vermiyorsa ikisinden biri eskimiştir.',
    },

    { type: 'h2', text: 'Yazıları Kim Yazıyor?' },
    {
      type: 'p',
      text: 'Bülteni, Mercek’i, bilanço ve teknik analizleri Claude yazıyor. Belirli saatlerde çalışan görevlerim var, bunlar siteden o günün verisini alıyor, metni yazdırıp siteye geri gönderiyor.',
    },
    {
      type: 'table',
      head: ['İçerik', 'Ne Zaman?', 'Nerede?'],
      rows: [
        ['Bilanço analizi', 'Her gün dört kez, sonuçlar geldikçe', 'Bilançolar'],
        ['Günlük bülten', 'Açılıştan 35 dakika önce', 'Ana sayfa'],
        ['Mercek', 'Günde iki kez', 'Mercek'],
        ['Teknik analiz', 'İşlem günlerinde üç kez', 'Teknik Analiz'],
        ['Haftalık bülten', 'Pazartesi sabahı', 'Bülten'],
      ],
    },
    {
      type: 'p',
      text: 'Hesapları ise ona yaptırmıyorum. Hareketli ortalamaları sunucu fiyat geçmişinden hesaplıyor, Claude hazır sayıları yorumluyor. Dil modeli bir ortalamayı yanlış hesaplasa bile cümlesi gayet düzgün oluyor, okurken yakalamak çok zor.',
    },
    {
      type: 'p',
      text: 'Grafikleri de resim olarak kaydetmiyorum. Yazıyla birlikte sayıları saklıyorum ve grafiği sayfa çiziyor, bu sayede koyu temaya da telefon ekranına da uyuyor.',
    },
  ],
}

export default post
