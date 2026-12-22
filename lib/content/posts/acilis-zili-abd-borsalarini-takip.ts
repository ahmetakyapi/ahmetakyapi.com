import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'acilis-zili-abd-borsalarini-takip',
  tag: 'Ürün',
  title: 'Dün Yükselen Hisse Bugün Neden Hala Listede?',
  excerpt:
    'Açılış Zili’nde “bugün” kelimesi sandığımdan zor çıktı. New York’ta salı akşamı açıklanan bilanço İstanbul’da çarşambaya düşüyor, cumartesi günü ise listede cuma duruyor.',
  date: '2026-10-03',
  updated: '2026-12-22',
  project: 'acilis-zili',
  content: [
    {
      type: 'lead',
      text: 'Açılış Zili’nin ilk sürümünde “Günün Hareketleri” listesi bazı günler bir önceki günün şampiyonlarıyla açılıyordu. Fiyatlar doğruydu, yüzdeler doğruydu. Yalnızca gün yanlıştı.',
    },
    {
      type: 'p',
      text: 'ABD borsasını Türkiye’den takip eden bir site yazıyorsan “bugün” dediğin şeyin tek bir cevabı yok. New York’un bugünü var, İstanbul’un bugünü var, bir de borsanın bugünü var. Üçü sık sık tutmuyor.',
    },

    { type: 'h2', text: 'Salı mı, Çarşamba mı?', id: 'turkiye-den-takip-etmek-neden-zor' },
    {
      type: 'p',
      text: 'Kışın New York’ta salı 16.30’da açıklanan bilanço, İstanbul’da çarşamba 00.30’a denk geliyor. Takvime yalnızca İstanbul tarihini yazsam, şirketin “salı günü açıklıyoruz” dediği bilanço çarşamba listesine geçerdi. Şirketin kendi duyurusuyla çelişirdim.',
    },
    {
      type: 'p',
      text: 'Şirketi bu yüzden New York’taki gününde, salı listesinde tutuyorum. Takvimine eklersen de salıya tüm gün etkinliği olarak düşüyor, başlığında kapanıştan sonra beklendiği yazıyor. Çarşamba 00.30 yazmak daha şık olurdu ama veri sağlayıcısı dakikayı söylemiyor, yalnızca “kapanıştan sonra” diyor. Bilmediğim bir saati randevu gibi göstermek istemedim.',
    },

    { type: 'h2', text: 'Yılda İki Kez Kayan Saat', id: 'dogru-saat' },
    {
      type: 'p',
      text: 'Biz saatlerimizi değiştirmiyoruz, ABD değiştiriyor. Seans New York’ta hep 09.30’da açılıyor. Türkiye’de bu yazın 16.30, kışın 17.30. Kapanış da yazın 23.00, kışın gece yarısı.',
    },
    {
      type: 'p',
      text: 'Buradaki tuzak bugünün farkını her yere uygulamak. Ekim ayında kasım sonunda açıklanacak bir enflasyon verisine bakıyorsan sana lazım olan, o günkü fark. Bu yüzden farkı her etkinliğin kendi tarihinden hesaplıyorum.',
    },

    { type: 'h2', text: 'Cumartesi Günü Hangi Gün?', id: 'dogru-gun' },
    {
      type: 'table',
      head: ['New York’ta gün ve saat', 'Piyasanın durumu', 'Listedeki işlem günü'],
      rows: [
        ['Cumartesi öğleden sonra', 'Hafta sonu', 'Cuma'],
        ['Çarşamba 02.00', 'Ön seans henüz başlamadı', 'Salı'],
        ['Pazartesi öğlen', 'Tam gün tatil', 'Önceki cuma'],
        ['Çarşamba 11.51', 'Normal seans açık', 'Çarşamba'],
      ],
    },
    {
      type: 'p',
      text: 'Baştaki hatanın sebebi şuydu. Piyasa açıksa sağlayıcıdan gelen fiyatı bugünün fiyatı sayıyordum. Ana kaynak yanıt vermediğinde uygulama veri tabanındaki son kayda dönüyordu. O kayıt dünün kapanışıydı. Dün yüzde 20 yükselen hisse, bugün de yüzde 20 yükselmiş görünüyordu.',
    },
    {
      type: 'p',
      text: 'Ekranda boşluk olsa hemen görürdüm. Onun yerine gayet inandırıcı bir liste vardı.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/market-hours.ts',
      text: `export function isSessionTrade(
  tradedAt: Date | null | undefined,
  status: MarketStatus,
): boolean {
  if (!tradedAt || !Number.isFinite(tradedAt.getTime())) return false;
  const trade = etParts(tradedAt);
  return trade.dateStr === status.sessionDate &&
    trade.minutes >= SESSION_BOUNDS.preMarketOpen &&
    tradedAt.getTime() < status.sessionEnd.getTime() - FEED_DELAY_MINUTES * 60_000;
}`,
    },
    {
      type: 'p',
      text: 'Artık her fiyatın yanında gelen işlem saatine soruyorum: bu işlem, gösterdiğim seansın içinde mi yapıldı? Değilse listeye giremiyor. Fonksiyon fiyatın taze olup olmadığını söylemiyor, bir saat önceki işlem de aynı seansın içinde. Tazeliğe ayrıca bakıyorum.',
    },

    { type: 'h2', text: 'Bülten Kaçta Çıkmalı?', id: 'dogru-sira' },
    {
      type: 'p',
      text: 'Seansa bağlı yazıların saatini de New York’a göre ayarladım. Bülteni açılıştan önce, bilanço yorumunu şirket konuştuktan sonra okumak istiyorsun. İstanbul saatine sabitleseydim ABD saatini değiştirdiğinde hepsi seansa göre bir saat kayardı.',
    },
    {
      type: 'table',
      head: ['New York', 'İstanbul (Yaz / Kış)', 'Gündem'],
      rows: [
        ['01.30', '08.30 / 09.30', 'Önceki günün bilanço analizleri'],
        ['04.30', '11.30 / 12.30', 'Günün ilk Mercek yazısı'],
        ['08.45', '15.45 / 16.45', 'Açılış öncesi teknik analiz'],
        ['08.55', '15.55 / 16.55', 'Günlük bülten'],
        ['09.30', '16.30 / 17.30', 'Normal seansın açılışı'],
        ['12.45 ve 14.45', '19.45 ve 21.45 / 20.45 ve 22.45', 'Seans içi teknik analizler'],
        ['16.00', '23.00 / 00.00', 'Normal seansın kapanışı'],
        ['16.30', '23.30 / 00.30', 'Günün ikinci Mercek yazısı'],
      ],
    },
    {
      type: 'p',
      text: 'Tabloda tam bir işlem gününün ana durakları var. Bilanço analizleri New York saatiyle 12.30, 16.30 ve 18.30’da da yenileniyor. Borsanın erken kapandığı günlerde ana sayfadaki geri sayım o günün kapanışına göre çalışıyor.',
    },

    { type: 'h2', text: 'Takvimden Şirkete', id: 'eksiksiz-baglam' },
    {
      type: 'p',
      text: 'Takvimdeki şirkete tıklayınca o çeyrekte açıklanan kazançla analistlerin beklentisi yan yana geliyor, altında önceki çeyrekler var. Bir şirketin beklentiyi aşması tek başına bir şey söylemiyor. Son sekiz çeyrekte hep aşmışsa piyasa onu zaten bekliyor olabilir.',
    },
    {
      type: 'p',
      text: 'Portföyde de gün meselesi peşimi bırakmadı. Lira karşılığını hesaplarken iki ayrı kur kullanıyorum. Aldığın gün ödediğin para o günün kuruyla, bugünkü değer bugünün kuruyla hesaplanıyor.',
    },

    { type: 'h2', text: 'Gecikmeli Fiyatı Gizlememek', id: 'durust-ekran' },
    {
      type: 'p',
      text: 'Ücretsiz kaynaklardan gelen fiyatlar gecikmeli olabiliyor. Bunu gizlemek yerine fiyatın yanına kaynağını ve işlem saatini yazıyorum. Saati yaklaşık biliyorsam onu da belirtiyorum.',
    },
    {
      type: 'p',
      text: 'Bülteni yazan Claude’a ise eski fiyatı hiç göndermiyorum. Ekrandaki sayı birazdan güncellenir. Bültende yazan cümle arşivde kalır, altı ay sonra da orada yanlış durur.',
    },
  ],
}

export default post
