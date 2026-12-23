import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'acilis-zili-abd-borsalarini-takip',
  tag: 'Ürün',
  title: 'Dün Yükselen Hisse Bugün Neden Hala Listede?',
  excerpt:
    'Bir borsa sitesinde “bugün hangi gün” sorusunun beni bu kadar uğraştıracağını tahmin etmemiştim. New York’ta salı akşamı açıklanan bilanço bizde çarşambaya düşüyor, cumartesi açtığın listede de cumanın hisseleri duruyor.',
  date: '2026-10-03',
  updated: '2026-12-23',
  project: 'acilis-zili',
  content: [
    {
      type: 'lead',
      text: 'Açılış Zili’nin ilk sürümünde “Günün Hareketleri” listesi bazı günler bir önceki günün en çok yükselenleriyle açılıyordu. Fiyatlar ve yüzdeler tutuyordu ama hepsi düne aitti.',
    },
    {
      type: 'p',
      text: 'ABD borsasını Türkiye’den takip eden bir site yapınca “bugün” derken hangi günü kastettiğini baştan kararlaştırman gerekiyor. New York’ta başka bir gün olabiliyor, İstanbul’da başka bir gün. Hafta sonu ve tatillerde borsanın son açık olduğu gün de ikisinden farklı.',
    },

    { type: 'h2', text: 'Salı mı, Çarşamba mı?', id: 'turkiye-den-takip-etmek-neden-zor' },
    {
      type: 'p',
      text: 'Kışın New York’ta salı 16.30’da açıklanan bilanço İstanbul’da çarşamba 00.30’a denk geliyor. Takvimi yalnızca İstanbul tarihine göre yapsaydım, şirketin “salı günü açıklıyoruz” dediği bilanço bende çarşamba günü görünürdü ve duyuruyu okuyup gelen kişinin kafası karışırdı.',
    },
    {
      type: 'p',
      text: 'O yüzden şirketi New York’taki gününde, yani salı listesinde bırakıyorum. Takvimine eklersen salıya tüm gün etkinliği olarak düşüyor, başlığında da kapanıştan sonra beklendiği yazıyor. Çarşamba 00.30 yazsam daha derli toplu dururdu ama veri sağlayıcısı bana dakikayı vermiyor, yalnızca “kapanıştan sonra” diyor. Bilmediğim bir saati randevu gibi göstermek istemedim.',
    },

    { type: 'h2', text: 'Yılda İki Kez Kayan Saat', id: 'dogru-saat' },
    {
      type: 'p',
      text: 'Türkiye’de saatler artık değişmiyor ama ABD’de yılda iki kez değişiyor. Seans New York’ta hep 09.30’da açıldığı için bizde yazın 16.30’a, kışın 17.30’a geliyor. Kapanış da yazın 23.00, kışın gece yarısı.',
    },
    {
      type: 'p',
      text: 'Burada yapması kolay bir hata var, o da bugünkü saat farkını bütün tarihlere uygulamak. Ekim ayında, kasım sonunda açıklanacak bir enflasyon verisine bakıyorsan sana o günün farkı lazım. Ben de farkı her etkinliğin kendi tarihinden hesaplıyorum.',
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
      text: 'Baştaki hataya gelirsem, piyasa açıksa sağlayıcıdan gelen fiyatı doğrudan bugünün fiyatı sayıyordum. Ana kaynak yanıt vermediğinde ise uygulama veri tabanındaki son kayda dönüyordu ve o kayıt dünün kapanışıydı. Dün yüzde 20 yükselen hisse böylece bugün de yüzde 20 yükselmiş gibi görünüyordu.',
    },
    {
      type: 'p',
      text: 'Liste boş gelse hemen fark ederdim. Dolu ve makul göründüğü için ilk bakışta bir terslik olduğu anlaşılmıyordu.',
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
      text: 'Artık her fiyatın yanında gelen işlem saatine bakıp o işlemin gösterdiğim seansta yapılıp yapılmadığını kontrol ediyorum, yapılmadıysa hisse listeye girmiyor. Yalnız bu fonksiyon fiyatın taze olduğunu söylemiyor, çünkü bir saat önceki işlem de aynı seansın içinde. Tazeliğe ayrıca bakıyorum.',
    },

    { type: 'h2', text: 'Bülten Kaçta Çıkmalı?', id: 'dogru-sira' },
    {
      type: 'p',
      text: 'Seansa bağlı yazıların saatini de New York’a göre ayarladım. Bülteni açılıştan önce, bilanço yorumunu da şirket konuştuktan sonra okumak istiyorsun. İstanbul saatine sabitleseydim ABD saatini her değiştirdiğinde yazıların hepsi seansa göre bir saat kayardı.',
    },
    {
      type: 'timeline',
      label: 'New York Saatiyle Bir İşlem Günü',
      rows: [
        { time: '01.30', text: 'Önceki günün bilanço analizleri', detail: 'İstanbul’da yazın 08.30, kışın 09.30' },
        { time: '04.30', text: 'Günün ilk Mercek yazısı', detail: 'İstanbul’da yazın 11.30, kışın 12.30' },
        { time: '08.45', text: 'Açılış öncesi teknik analiz', detail: 'İstanbul’da yazın 15.45, kışın 16.45' },
        { time: '08.55', text: 'Günlük bülten', detail: 'İstanbul’da yazın 15.55, kışın 16.55' },
        { time: '09.30', text: 'Seans açılıyor', detail: 'İstanbul’da yazın 16.30, kışın 17.30', live: true, mark: true },
        { time: '12.45', text: 'Seans içi teknik analiz', detail: 'İstanbul’da yazın 19.45, kışın 20.45', live: true },
        { time: '14.45', text: 'Seans içi ikinci teknik analiz', detail: 'İstanbul’da yazın 21.45, kışın 22.45', live: true },
        { time: '16.00', text: 'Seans kapanıyor', detail: 'İstanbul’da yazın 23.00, kışın 00.00', mark: true },
        { time: '16.30', text: 'Günün ikinci Mercek yazısı', detail: 'İstanbul’da yazın 23.30, kışın 00.30' },
      ],
    },
    {
      type: 'p',
      text: 'Bilanço analizleri bunların dışında New York saatiyle 12.30, 16.30 ve 18.30’da da yenileniyor. Borsanın erken kapandığı günlerde ana sayfadaki geri sayım o günün kapanışına göre çalışıyor.',
    },

    { type: 'h2', text: 'Takvimden Şirkete', id: 'eksiksiz-baglam' },
    {
      type: 'p',
      text: 'Takvimde bir şirkete tıklayınca o çeyrekte açıkladığı kazançla analistlerin beklentisini yan yana görüyorsun, altında da önceki çeyrekler var. Önceki çeyrekleri koydum, çünkü beklentiyi aşmak tek başına pek bir şey anlatmıyor. Şirket son sekiz çeyrekte hep aşmışsa piyasa bunu zaten bekliyor olabilir.',
    },
    {
      type: 'p',
      text: 'Aynı gün meselesi portföyde de karşıma çıktı. Lira karşılığını hesaplarken iki ayrı kur kullanıyorum. Hisseyi alırken ödediğin para aldığın günün kuruyla, bugünkü değeri de bugünün kuruyla hesaplanıyor.',
    },

    { type: 'h2', text: 'Gecikmeli Fiyatı Gizlememek', id: 'durust-ekran' },
    {
      type: 'p',
      text: 'Ücretsiz kaynaklardan gelen fiyatlar gecikmeli olabiliyor. Fiyatın yanına kaynağını ve işlem saatini yazıyorum ki neye baktığını bilesin. Saati yaklaşık biliyorsam bunu da belirtiyorum.',
    },
    {
      type: 'p',
      text: 'Bültenleri Claude yazıyor ve ona eski fiyatı hiç göndermiyorum. Ekrandaki sayı nasılsa birazdan güncelleniyor ama bültene girmiş yanlış bir fiyat arşivde kalıyor, altı ay sonra açan da onu okuyor.',
    },
  ],
}

export default post
