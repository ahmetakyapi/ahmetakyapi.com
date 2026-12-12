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
    'Bir hissenin fiyatı sayfanın başında 1.212 dolardı. Hemen altındaki F/K oranından geriye doğru hesaplayınca 1.144 dolar buldum. İki sayı aynı sayfaya nasıl girdi?',
  date: '2026-08-12',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Açılış Zili’ni yazmadan önce sabahları bir sekmede bilanço takvimini, bir başkasında endeksleri, bir diğerinde de günün ekonomi haberlerini açıyordum. Hepsini Türkçe ve Türkiye saatiyle tek sayfada toplamak istedim.',
    },
    {
      type: 'p',
      text: 'Siteye adını veren geri sayımın altında bugün de o sekmelerin içeriği var. Kaynak kodunu da paylaştım. Kodu yazarken en çok uğraştığım işlerden biri, farklı yerlerden aldığım rakamların birbirini tutup tutmadığını anlamaktı.',
    },

    { type: 'h2', text: 'Neden böyle bir şey yaptım?' },
    {
      type: 'p',
      text: 'Bir şirketin sonuçlarını “kapanıştan sonra” açıklayacağını okuyunca aklımdan hep aynı soru geçiyordu. O akşam saat kaçta bilgisayarın başına dönmeliyim? Bilanço takvimindeki saat New York’a, telefondaki hatırlatma İstanbul’a göreydi. Aradaki fark da yıl içinde değişiyordu.',
    },
    {
      type: 'p',
      text: 'İlk iş olarak takvimi açılış ve kapanış saatlerinin yanına koydum. Sonra şirketin adından bilanço beklentilerine giden bir bağlantı ekledim. Sonuçlar açıklandığında ne kadar kâr beklendiğini ve şirketin ne kadar kâr ettiğini aynı yerde görebiliyordum.',
    },

    { type: 'h2', text: 'Sitede neler var?' },
    {
      type: 'p',
      text: 'Şimdi sabahları ana sayfadan başlayıp o gün neyi beklediğime göre başka bir bölüme geçiyorum.',
    },
    {
      type: 'steps',
      items: [
        {
          title: 'Bugün',
          text: 'Açılışa ne kadar kaldığını, endekslerin durumunu ve günün takvimini burada görüyorum. Seans başlayınca gözüm en çok yükselen ve düşen hisselere kayıyor.',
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
          text: 'Günlük bültenle gündemi gözden geçiriyorum. Mercek’te her yazı tek bir konuyu ele alıyor. Terimler için de bir sözlük var.',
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
      text: 'Fiyatları sunucuda alıp kontrol ediyorum. Aynı hisseye aynı anda bakan iki kişi için veri sağlayıcısına iki ayrı istek göndermem gerekmiyor. İkisi de sunucudaki önbellekten yararlanıyor.',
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
      text: 'Önbellekteki fiyatı ne kadar süreyle kullanacağımı seansa göre belirliyorum. Açılış öncesinde bir dakika bekleyebilirim. Ama açılışa otuz saniye kaldıysa bu bir dakikanın yarısı normal seansa taşar. Aşağıdaki `boundedTtl` o durumda bekleme süresini kısaltıyor.',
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

    { type: 'h2', text: 'Ekranda uydurma sayı yok' },
    {
      type: 'p',
      text: 'Diyelim ki on beş saniyede bir yeni fiyat istiyorum. Kaynak bana her seferinde on beş dakika önceki işlemi gönderiyorsa “az önce güncellendi” yazmak çok yanıltıcı olur.',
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
      text: 'Sağlayıcı bazen istek kotasını doldurduğumu söylüyor, bazen de hiç yanıt vermiyor. Bu iki durumu kodda ayrı ayrı tanımak istiyorum. Fakat fiyatı gösteren bileşenin ilk bilmesi gereken şey daha basit. Elimde kullanabileceğim bir veri var mı?',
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
      text: '`ok` değeri `false` ise hatanın nedenine bakıp varsa yedek kaynağı deniyorum. Peki veri tabanında dünün fiyatını bulursam? Bu kez elimde bir değer var, dolayısıyla `ok` alanı `true`. Fiyatın eski olduğunu `stale` alanından anlıyorum. Kartta fiyatın yanında tarihini ve uyarıyı da gösteriyorum.',
    },

    { type: 'h3', text: 'Brent kartını neden kaldırdım?' },
    {
      type: 'p',
      text: 'Brent petrol için bulduğum ücretsiz kaynaktaki fiyat bazen günlerce geriden geliyordu. Daha sık güncellenen bir fonu denedim. Ekrana bakınca “Brent” başlığının altında bir varil petrolün fiyatını okumayı bekliyordum. Oysa yazdığım rakam fondaki bir payın fiyatıydı. Kartı kaldırdım.',
    },
    {
      type: 'p',
      text: 'Şimdi emtia bölümünde altını izleyen fonu kendi sembolüyle, GLD olarak gösteriyorum. Böylece bir payın fiyatını bir ons altının fiyatıyla karıştırmak daha zor.',
    },

    { type: 'h2', text: 'Oranı değil, girdisini saklamak' },
    {
      type: 'p',
      text: '8 Ağustos’ta SNDK için gelen fiyat/kazanç oranını hisse başına kârla çarptım. Sonuç 1.144 dolardı. Aynı anda sayfanın üstünde 1.212 dolar yazıyordu. Sağlayıcı F/K oranını hesaplarken daha eski bir fiyat kullanmıştı.',
    },
    {
      type: 'p',
      text: 'Bu yüzden son on iki ayın hisse başına kârını saklıyorum. F/K oranını göstereceğim zaman sayfanın tepesindeki fiyatı bu sayıya bölüyorum. Şirket zarar etmişse ya da kârı sıfırsa oranı göstermiyorum.',
    },
    {
      type: 'callout',
      variant: 'tip',
      text: 'Hesabı ekranda da kontrol edebilirsin. F/K oranıyla hisse başına kârı çarptığında, yuvarlama farkı dışında, sayfanın başındaki fiyatı bulman gerekir.',
    },

    { type: 'h2', text: 'Yazıları kim yazıyor?' },
    {
      type: 'p',
      text: 'Günlük bülteni, Mercek yazılarını ve bilanço analizlerini Claude hazırlıyor. Bunun için claude.ai üzerinde belirli saatlerde çalışan görevler tanımladım. Her görev günün verilerini siteden alıyor, yazıyı hazırlayıp geri gönderiyor. İki işlem de kimlik doğrulaması gerektiriyor. Sen bülteni açtığında sunucu veri tabanına kaydedilmiş yazıyı getiriyor.',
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
      text: 'Teknik analizde hareketli ortalamaları kendi fiyat verilerimden hesaplayıp Claude’a veriyorum. Claude bu değerleri yorumluyor. Yanıtta eksik bir alan varsa yazıyı kaydetmeden önce bunu saptayıp görevin yeniden denemesini sağlayabiliyorum. Bir ortalamaya gereğinden fazla ağırlık verilip verilmediğini anlamak içinse metni okumam gerekiyor.',
    },
    {
      type: 'p',
      text: 'Grafikleri de sitede çiziyorum. Yazıyla birlikte karşılaştırılacak değerleri almam yeterli. Aynı grafik böylece telefonun genişliğine sığıyor ve koyu temada da sayfanın renklerini kullanıyor.',
    },

    { type: 'h2', text: 'Bir de saatler vardı' },
    {
      type: 'p',
      text: 'Normal seans New York’ta 09.30’da açılıyor. İstanbul’dan bakınca aynı geri sayım yazın 16.30’da, kışın 17.30’da sona eriyor.',
    },
    {
      type: 'callout',
      variant: 'warning',
      text: 'Ekim ayında kasım sonu için bir hatırlatma kurduğunu düşün. O günkü açılışı ekim ayındaki saat farkıyla hesaplarsan bilgisayarın başına bir saat erken oturursun.',
    },
    {
      type: 'p',
      text: 'Bu yüzden saati çevirirken takvimdeki etkinliğin tarihini kullanıyorum. Borsa erken kapanacaksa geri sayımı da o güne özel kapanış saatine göre kuruyorum.',
    },

    { type: 'h2', text: 'Sayılarla' },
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
      text: 'Açılışa otuz saniye kaldığı örneğe dönersek, `boundedTtl` ön seans için ayırdığım bir dakikayı otuz saniyeye indiriyor. Son saniyelerde her istek doğrudan kaynağa gitmesin diye alt sınırı on beş saniye tuttum.',
    },

    { type: 'h2', text: 'Geriye dönüp bakınca' },
    {
      type: 'p',
      text: 'SNDK sayfasında iki sayıyı çarparak bulduğum o 68 dolarlık fark aklımda kaldı. Şimdi bir şirketin sayfasına yeni bir oran eklerken önce hesabı ekranda gördüğüm rakamlarla tekrarlamaya çalışıyorum.',
    },
    {
      type: 'p',
      text: 'Yükselen hisseler listesinde ise bütün yüzdeler doğru olduğu hâlde bir önceki günün hareketlerini gösterdiğim olmuştu. Açılış Zili’nde “bugün” derken hangi günü kastettiğimi o hatadan sonra ayrı bir yazıda anlattım.',
    },
  ],
}

export default post
