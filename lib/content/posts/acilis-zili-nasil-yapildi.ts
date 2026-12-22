import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'acilis-zili-nasil-yapildi',
  tag: 'Ürün',
  title: 'Fiyat/Kazanç Oranı Neden Tutmuyordu?',
  excerpt:
    'Aynı sayfada iki doğru sayı birbirini yalanlıyordu. Açılış Zili’nde piyasa verisini nasıl topladığımı, ne zaman boş bıraktığımı ve yazıları kime yazdırdığımı anlattım.',
  date: '2026-08-12',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: 'SNDK’nın sayfasını kontrol ederken fiyat/kazanç oranını hisse başına kazançla çarptım. 1.144 dolar çıktı. Aynı sayfanın üstünde hissenin fiyatı 1.212 dolar yazıyordu. İkisi bir arada doğru olamazdı.',
    },
    {
      type: 'p',
      text: 'Oran yanlış değildi, eskiydi. Sağlayıcı onu daha önceki bir fiyatla hesaplamıştı. Piyasa verisinde en zor yakalanan hatalar bunlar: tek başına bakınca kusursuz görünen sayılar.',
    },

    { type: 'h2', text: 'Üç Sekme ve Bir Saat Hesabı', id: 'neden-boyle-bir-sey-yaptim' },
    {
      type: 'p',
      text: 'Sabahları bir sekmede bilanço takvimi, birinde endeksler, birinde haberler açık oluyordu. Saatler New York’a göreydi. Bir şirketin ne zaman açıklama yapacağını bulup üstüne saat farkını eklemekle uğraşıyordum.',
    },
    {
      type: 'p',
      text: 'Önce takvimi seans saatlerinin yanına koydum ve saatleri Türkiye’ye çevirdim. Site oradan büyüdü.',
    },

    { type: 'h2', text: 'Bugün Sitede Olanlar', id: 'sitede-neler-var' },
    {
      type: 'steps',
      items: [
        {
          title: 'Bugün',
          text: 'Seansın açılışına ya da kapanışına kalan süre, endeksler, günün en çok yükselen ve düşen hisseleri, günün takvimi.',
        },
        {
          title: 'Şirketler',
          text: 'Fiyat grafiği, değerleme oranları, son bilanço ve haberler. Birkaç hisseyi aynı grafikte karşılaştırabiliyorsun.',
        },
        {
          title: 'Bilançolar',
          text: 'Kim açılıştan önce, kim kapanıştan sonra açıklıyor. Sonuç gelince beklentiyle yan yana.',
        },
        {
          title: 'Ünlü Yatırımcılar',
          text: 'Büyük fonların üç ayda bir bildirmek zorunda olduğu portföyler (13F). Kim ne almış, ne satmış.',
        },
        { title: 'Teknik Analiz', text: 'İşlem günlerinde üç kez, açılıştan önce ve seans içinde.' },
        { title: 'Yazılar', text: 'Günlük bülten, tek bir olayı uzun uzun anlatan Mercek ve günün tek grafiği.' },
      ],
    },

    { type: 'h2', text: 'Sayfanın Arkasında Ne Var?', id: 'nasil-kurdum' },
    {
      type: 'table',
      head: ['Bölüm', 'Kullandığım araçlar', 'Ne işe yarıyor?'],
      rows: [
        ['Arayüz', 'Next.js 16, React 19, TypeScript', 'Sayfanın ilk halini sunucuda hazırlıyorum.'],
        ['Tasarım', 'Tailwind CSS v4', 'Renkleri ve boşlukları iki tema için ortak değişkenlerle tanımlıyorum.'],
        [
          'Veri tabanı',
          'Neon PostgreSQL ve Drizzle',
          'Sorgulardan dönen değerlerin tiplerini tablo tanımlarından alıyorum.',
        ],
        [
          'Grafikler',
          'lightweight-charts ve SVG',
          'Hisse grafikleri için kütüphaneyi kullanıyorum. Küçük grafikleri kendim çiziyorum.',
        ],
        ['Oturum açma', 'next-auth v5', 'Takip listesini ve portföyü kullanıcının hesabıyla ilişkilendiriyorum.'],
        [
          'Veri kaynakları',
          'Alpaca, Finnhub, FRED, TCMB',
          'Bu kaynaklardan fiyatları, şirket haberlerini, ekonomik verileri ve dolar kurunu alıyorum.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Tarayıcı veri sağlayıcılarına hiç bağlanmıyor, bütün istekler sunucudan gidiyor. Ücretsiz kaynakların dakikada kaç istek kabul ettiği belli. Bin kişi aynı hisseye baksa da sağlayıcıya tek sorgu gitmeli.',
    },

    { type: 'h2', text: 'Fiyat Kaç Saniye Yaşar?', id: 'sayilarla' },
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
      text: 'Piyasa kapalıyken fiyat değişmiyor, 15 dakika saklamak sorun değil. Asıl dikkat isteyen yer seansın değiştiği an. Ön seansta fiyatı bir dakika saklıyorum. Açılışa 30 saniye kala saklarsam, açılıştan sonraki ilk 30 saniyede sana eski seansın fiyatını göstermiş olurum. `boundedTtl` süreyi seansın bitişine göre kısaltıyor, 15 saniyenin de altına inmiyor.',
    },

    { type: 'h2', text: 'Bilmiyorsam Boş Bırakıyorum', id: 'ekranda-uydurma-sayi-yok' },
    {
      type: 'p',
      text: 'Kendime baştan koyduğum bir kural var: ekranda uydurma sayı olmayacak. Kulağa kolay geliyor. Zorluğu, yazılımın boşluğu sıfırla doldurmaya çok meraklı olması. Fiyatı bulunamayan hissenin yanında sıfır yazarsa şirket batmış gibi görünür.',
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
      text: 'Bunun kodda bir karşılığı var. Her sağlayıcının yanıtı aynı tipe dönüşüyor ve bu tipte veri kadar verinin nereden, ne zaman geldiği de yer alıyor.',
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
      text: '`stale` alanı benim için en önemlisi. “Veri var ama eski” demek. Onu “veri yok” ile aynı kefeye koyarsan elindeki işe yarar bilgiyi atıyorsun. “Veri var” ile aynı kefeye koyarsan okuru yanıltıyorsun.',
    },
    { type: 'h3', text: 'Brent Kartını Neden Kaldırdım?' },
    {
      type: 'p',
      text: 'Brent petrol için bulduğum ücretsiz kaynak bazen birkaç gün geriden geliyordu. Diğeri petrolün değil, petrolü takip eden bir fonun fiyatını veriyordu. Fonun bir payı ile bir varil petrol aynı şey değil. İki kötü seçenekten birini beğenemeyince kartı kaldırdım. Altın için fonu gösteriyorum ama adını olduğu gibi yazıyorum: GLD.',
    },

    { type: 'h2', text: 'Oranı Değil, Girdisini Saklamak' },
    {
      type: 'p',
      text: 'SNDK’ya döneyim. Sağlayıcının hazır oranını kullanmayı bıraktım. Veri tabanında son on iki ayın hisse başına kazancını saklıyorum, oranı sayfadaki fiyattan kendim hesaplıyorum. Fiyat değişince oran da değişiyor, ikisi bir daha ayrı düşemiyor. Şirket zarar etmişse oranı hiç göstermiyorum, çünkü eksi bir F/K kimseye bir şey anlatmıyor.',
    },
    {
      type: 'callout',
      variant: 'tip',
      text: 'Hazır hesaplanmış bir oranı ekrana koyuyorsan tersinden çarp. Sonuç aynı sayfadaki fiyatı vermiyorsa biri eskidir.',
    },

    { type: 'h2', text: 'Yazıları Kim Yazıyor?' },
    {
      type: 'p',
      text: 'Bülteni, Mercek’i, bilanço ve teknik analizleri Claude yazıyor. Belirli saatlerde çalışan görevler siteden o günün verisini alıyor, metni yazıp geri gönderiyor.',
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
      text: 'Hesabı ona yaptırmıyorum. Hareketli ortalamaları sunucu fiyat geçmişinden hesaplıyor, Claude bu sayıları yorumluyor. Bir dil modeli ortalamayı yanlış hesapladığında bunu gayet akıcı bir cümleyle yapar, okurken yakalayamazsın.',
    },
    {
      type: 'p',
      text: 'Grafikler de resim olarak gelmiyor. Yazıyla birlikte sayıları saklıyorum, grafiği sayfa çiziyor. Koyu temada koyu, telefonda dar görünmesi bu yüzden.',
    },
  ],
}

export default post
