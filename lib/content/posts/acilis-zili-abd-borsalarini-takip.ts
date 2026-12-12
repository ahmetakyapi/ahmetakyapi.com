import type { BlogPost } from '../types'

/*
 * 9 Ekim 2026: yazının odağı "canlı fiyatı doğru göstermek"ten ürünün
 * asıl derdine çekildi (sahibi: "Açılış Zili'nin odaklandığı şey doğru
 * canlı fiyat değil, ABD borsalarını doğru takip edebilmek"). Fiyatın
 * tazeliği artık dört bölümden birinin içinde bir ayrıntı.
 */
export const post: BlogPost = {
  slug: 'acilis-zili-abd-borsalarini-takip',
  tag: 'Ürün',
  title: 'Açılış Zili’nde “Bugün” Hangi Gün?',
  excerpt:
    'Seans açılalı iki saati geçmişti. Açılış Zili’nde en çok yükselen hisselere bakınca dünün listesini gördüm. Sorun, ekrandaki “bugün” kelimesindeydi.',
  date: '2026-10-03',
  updated: '2026-12-13',
  project: 'acilis-zili',
  content: [
    {
      type: 'lead',
      text: 'New York’ta saat 11.51’di. Açılış Zili’nde “Günün Hareketleri” panelini açtım. GNRC yüzde 20,66, SMCI yüzde 10,35 yükselmiş görünüyordu. Listenin altında da “seans içi” yazıyordu.',
    },
    {
      type: 'p',
      text: 'Önceki günün kapanışıyla karşılaştırınca iki hissenin de yüzdesi virgülden sonraki ikinci haneye kadar aynı çıktı. Dünün listesini bugünün başlığıyla yayımlıyordum.',
    },

    { type: 'h2', text: 'Türkiye’den takip etmek neden zor?' },
    {
      type: 'p',
      text: 'İstanbul’dan ABD borsalarını izlerken sık sık iki gün arasında kalıyorum. Diyelim ki bir şirket salı günü “kapanıştan sonra” bilançosunu açıklayacak. Haberi telefonumda gördüğümde çarşambaya geçmiş olabilirim. Şirketin takvimindeyse hâlâ salı yazar.',
    },
    {
      type: 'p',
      text: 'Piyasayı Türkçe takip edebilmek, bir de şu saat hesabından kurtulmak için Açılış Zili’ni kurdum. Haberin yayımlandığı anı İstanbul saatine çevirmek kolaydı. Peki bilançoyu takvimde salı gününe mi koymalıydım, çarşambaya mı?',
    },

    { type: 'h2', text: 'Doğru saat' },
    {
      type: 'p',
      text: 'New York’ta normal seans 09.30’da açılıyor. ABD yaz saatindeyken İstanbul’da saat 16.30, kışın 17.30 oluyor. Kışın normal seansın kapanışı tam gece yarısına denk geliyor. Salı günkü kapanıştan bir dakika sonra yayımlanan haberin üzerinde İstanbul saatiyle çarşamba 00.01 yazıyor.',
    },
    {
      type: 'p',
      text: 'Bilançoyu ait olduğu işlem gününde tutuyorum. Açıklama saatini çevirirken de o günkü saat farkını kullanıyorum. Türkçe sayfada önce İstanbul saatini, hemen yanında küçük puntoda New York saatini gösteriyorum. İngilizcede sıra tersine dönüyor.',
    },

    { type: 'h2', text: 'Doğru gün' },
    {
      type: 'p',
      text: 'Yükselen hisseler listesinde iş biraz daha karışık. Cumartesi bakarsam cuma günkü hareketleri görmek isterim. Peki New York’ta saat çarşamba sabaha karşı ikiyse? Ön seans henüz açılmadığı için listede yine bir önceki işlem günü var.',
    },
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
      text: 'O gün ana kaynaktan yanıt gelmeyince uygulama veri tabanındaki son fiyatları almıştı. Yazdığım kod, normal seans açıksa sağlayıcıdan gelen yüzdeleri o güne ait sayıyordu. Fiyatın hangi gün kaydedildiğine yalnızca açılış öncesinde ve kapanış sonrasında bakmışım.',
    },
    {
      type: 'p',
      text: 'Şimdi listenin hangi işlem gününü gösterdiğini `status.sessionDate` alanında tutuyorum. Her hissenin son işlemini bu tarihle karşılaştırıyorum. Ayrıca işlemin ön seansın başlangıcıyla akşam seansının bitişi arasına denk gelmesi gerekiyor. Mesela çarşamba 03.59’da gerçekleşen bir işlem, çarşamba günü ön seans açıldığında hazırladığım listeye girmiyor.',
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
      text: 'Bir saat önce aldığım bir fiyat da bu kontrolden geçebilir. Seans sürerken verinin sunucuya ne zaman geldiğine ayrıca bakıyorum. Beklediğimden eskiyse önbelleği atlayıp kaynaktan yeniden istiyorum. Bugünün yüzdesinin altında dünün grafiği kalmasın diye grafiğin son noktasını da denetliyorum.',
    },

    { type: 'h2', text: 'Doğru sıra' },
    {
      type: 'p',
      text: 'Sabah bir şirketin bilançosuna bakarken merak ettiğim, analistlerin ne beklediği. Akşam aynı sayfayı bu kez şirketin ne açıkladığını görmek için açıyorum. Sonuçların ayrıntılarını okumak çoğu zaman ertesi sabaha kalıyor. Ana sayfadaki yayınları da bu sıraya göre planladım.',
    },
    {
      type: 'table',
      head: ['New York', 'İstanbul (yaz / kış)', 'Gündem'],
      rows: [
        ['01.30', '08.30 / 09.30', 'Önceki günün bilanço analizleri'],
        ['04.30', '11.30 / 12.30', 'Günün ilk Mercek yazısı'],
        ['08.45', '15.45 / 16.45', 'Açılış öncesi teknik analiz'],
        ['08.55', '15.55 / 16.55', 'Günlük bülten'],
        ['09.30', '16.30 / 17.30', 'Normal seansın açılışı'],
        ['16.00', '23.00 / 00.00', 'Normal seansın kapanışı'],
        ['16.30', '23.30 / 00.30', 'Günün ikinci Mercek yazısı'],
      ],
    },
    {
      type: 'p',
      text: 'Tablodaki saatler, tam bir işlem gününde yayınları hazırlayan görevlerin ne zaman çalıştığını ve normal seansın sınırlarını gösteriyor. Kışın son iki satır İstanbul’da ertesi güne kalıyor. Borsanın erken kapandığı günlerde geri sayımı o günün kapanışına göre ayarlıyorum.',
    },
    {
      type: 'p',
      text: '“Bugünün Akışı” bölümünde açılış zili, ekonomik veriler ve bilançolar aynı listede. Öğleden sonra tekrar baktığımda hangi verinin açıklandığını, hangisini beklediğimi görebiliyorum. Geceyi beklemem gerekiyorsa bilanço tarihini telefonumun takvimine ekliyorum.',
    },

    { type: 'h2', text: 'Eksiksiz bağlam' },
    {
      type: 'p',
      text: 'Bir hisse sert düşünce genellikle ilk işim şirketin o gün bilanço açıklayıp açıklamadığına bakmak. Sonuçlar gelmişse açıklanan kârla analistlerin tahminini karşılaştırıyorum. Şirket sayfasında grafiğin yanında bu yüzden hem son bilançoya hem de önceki çeyreklerde tahminlerin ne kadar tuttuğuna yer verdim.',
    },
    {
      type: 'p',
      text: 'Takvimde istersem yalnızca takip listemdeki şirketleri görebiliyorum. Portföyümü lirayla incelerken de alış tarihine dönmem gerekiyor. Hisseyi aldığım gün dolar kaç liraydı? Maliyeti o günün kuruyla, hisselerin bugünkü değerini ise güncel kurla hesaplıyorum.',
    },
    {
      type: 'p',
      text: 'Günlük bültende bir şirket dikkatimi çekerse sembolüne tıklayıp doğrudan grafiğine bakabiliyorum. Bunun için sembolün metinde ilk geçtiği yeri şirket sayfasına, finans terimlerini de sözlükteki açıklamalarına bağladım.',
    },

    { type: 'h2', text: 'Dürüst ekran' },
    {
      type: 'p',
      text: 'Bir fiyatın yanına kaynağını ve saatini yazıyorum. Elimde yalnızca yaklaşık bir saat varsa bunu da belirtiyorum. Gecikme uyarısını kartın en altına koyunca gözden kaçırmak kolay. Onu doğrudan fiyatın yanında gösteriyorum.',
    },
    {
      type: 'p',
      text: 'Bazen elimde sadece eski bir fiyat oluyor. Şirket sayfasında tarihini ve uyarısını ekleyerek gösterebildiğim bu fiyatı günlük bülteni hazırlayan modele göndermiyorum.',
    },
    {
      type: 'quote',
      text: 'Karttaki fiyat bir sonraki yenilemede düzelir. Bültene yazdığım fiyat orada kalır.',
    },

    { type: 'h2', text: 'Geriye dönüp bakınca' },
    {
      type: 'p',
      text: 'Listeyi veri tabanıyla satır satır karşılaştırsam GNRC’nin yanında yine yüzde 20,66 yazacaktı. Hatayı ancak o sayıyı hemen altındaki “seans içi” ifadesiyle birlikte okuyunca görebildim.',
    },
  ],
}

export default post
