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
  title: 'Açılış Zili ile ABD Borsalarını Türkiye’den Takip Etmek',
  excerpt:
    'Açılış Zili’nde seans saatlerini İstanbul’a göre gösteriyor, bilançoları New York’taki işlem gününe göre sıralıyorum.',
  date: '2026-10-03',
  updated: '2026-12-13',
  project: 'acilis-zili',
  content: [
    {
      type: 'lead',
      text: 'ABD borsalarını Türkiye’den takip ederken önce o gün hangi şirketlerin bilanço açıklayacağına, sonra da ekonomik verilerin saat kaçta geleceğine bakıyorum. Açılış Zili’nin ana sayfasını bu ikisini bir arada görebileceğim şekilde düzenledim.',
    },
    {
      type: 'p',
      text: '“Bugünün Akışı” bölümünde seans saatleri, bilançolar ve ekonomik veriler aynı listede. Gün içinde siteye tekrar girdiğimde hangi verilerin açıklandığını ve sırada ne olduğunu görebiliyorum. Takvimi yalnızca takip ettiğim şirketlerle de sınırlayabiliyorum.',
    },

    { type: 'h2', id: 'turkiye-den-takip-etmek-neden-zor', text: 'Bilanço takviminde iki ayrı tarih' },
    {
      type: 'p',
      text: 'Kışın New York’ta salı günü saat 16.30’da açıklanan bir bilanço, İstanbul’da çarşamba 00.30’a denk geliyor. Takvimde yalnızca İstanbul’daki tarihi kullanırsam şirketin salı günü açıklayacağını duyurduğu bilanço çarşamba listesine geçiyor.',
    },
    {
      type: 'p',
      text: 'Bu yüzden işlem günüyle açıklama saatini ayrı tutuyorum. Şirket salı gününün listesinde kalıyor. Etkinliği telefonumun takvimine eklediğimde ise çarşamba günü 00.30’da görünüyor.',
    },

    { type: 'h2', id: 'dogru-saat', text: 'Seans saatlerini Türkiye saatine çevirmek' },
    {
      type: 'p',
      text: 'New York’ta normal seans 09.30’da açılıyor. ABD yaz saatindeyken İstanbul’da saat 16.30, kışın 17.30 oluyor. New York’ta 16.00’daki kapanış da Türkiye’de yazın 23.00’e, kışın gece yarısına denk geliyor.',
    },
    {
      type: 'p',
      text: 'Saat farkını her etkinliğin kendi tarihine göre hesaplıyorum. Böylece ekim ayında kasım sonundaki bir bilançoya bakarken o hafta geçerli olacak saat farkını kullanıyorum. Türkçe sayfada önce İstanbul saatini, yanında New York saatini gösteriyorum. İngilizcede sırayı tersine çeviriyorum.',
    },

    { type: 'h2', id: 'dogru-gun', text: 'Hisse hareketlerini işlem gününe göre süzmek' },
    {
      type: 'p',
      text: '“Günün Hareketleri” listesinde o gün en çok yükselen ve düşen hisseler var. Listeyi hazırlarken önce New York’taki saate ve borsanın tatil takvimine bakıyorum. Yeni işlem gününün ön seansı başlayana kadar son seansın listesini gösteriyorum.',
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
      text: 'İlk sürümde piyasa açıksa veri sağlayıcısından gelen fiyatı o güne ait kabul ediyordum. Ana kaynak yanıt vermeyince uygulama veri tabanındaki son kaydı kullanıyordu. Böylece önceki günün kapanışında en çok yükselen hisseler ertesi gün de listenin başında kalabiliyordu.',
    },
    {
      type: 'p',
      text: 'Artık her hissenin son işlem tarihini, listede göstereceğim günle (`status.sessionDate`) karşılaştırıyorum. Ardından işlemin o günün seans saatleri içinde gerçekleşip gerçekleşmediğine bakıyorum.',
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
      text: 'Bu fonksiyon fiyatın hangi seansa ait olduğunu söylüyor. Bir saat önceki fiyat da aynı seanstan gelebilir. Bu yüzden verinin sunucuya ne zaman ulaştığını ayrıca kontrol ediyorum. Süresi dolduysa önbelleği atlayıp sağlayıcıdan tekrar istiyorum.',
    },

    { type: 'h2', id: 'dogru-sira', text: 'Bülten ve analizlerin yayın saatleri' },
    {
      type: 'p',
      text: 'Günlük bülteni normal seans başlamadan, bilanço analizlerini ise şirketler sonuçlarını açıkladıktan sonra okuyabilmek istiyorum. Yazıları hazırlayan görevleri de New York saatine göre planladım.',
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
      text: 'Tabloda tam bir işlem günü için kullandığım saatler var. Kışın son iki satır İstanbul’da ertesi güne denk geliyor. Borsanın erken kapandığı günlerde ana sayfadaki geri sayımı o günün kapanış saatine göre ayarlıyorum.',
    },

    { type: 'h2', id: 'eksiksiz-baglam', text: 'Takvimden şirket sayfasına' },
    {
      type: 'p',
      text: 'Takvimdeki bir şirketin adına tıklayınca o çeyrekte açıklanan kârı ve analistlerin tahminini yan yana görebiliyorum. Altına önceki çeyrekleri de ekledim. Böylece şirketin geçmişte beklentilerin ne kadar üstünde ya da altında kaldığına aynı sayfadan bakabiliyorum.',
    },
    {
      type: 'p',
      text: 'Portföydeki bir hisseyi lira cinsinden incelerken iki farklı kur kullanıyorum. Alış maliyetini işlemin yapıldığı günün kuruyla, hisselerin bugünkü değerini güncel kurla hesaplıyorum.',
    },
    {
      type: 'p',
      text: 'Günlük bültende de bir şirketin sembolü ilk kez geçtiği yerde şirket sayfasına bağlantı veriyorum. Haberi okurken fiyat grafiğine ya da son bilançoya bakmak için şirketi yeniden aramam gerekmiyor.',
    },

    { type: 'h2', id: 'durust-ekran', text: 'Gecikmeli fiyatları nasıl gösteriyorum?' },
    {
      type: 'p',
      text: 'Şirket sayfasında fiyatın yanına kaynağını ve işlemin saatini yazıyorum. Saat yaklaşık olarak biliniyorsa bunu belirtiyorum. Veri gecikmeli geliyorsa uyarıyı da fiyatın hemen yanına koyuyorum.',
    },
    {
      type: 'p',
      text: 'Elimde yalnızca eski bir fiyat varsa o fiyatı günlük bülteni hazırlayan Claude’a göndermiyorum. Şirket sayfasındaki rakam bir sonraki sorguda güncelleniyor ama bültendeki metin yayımlandığı hâliyle arşivde kalıyor.',
    },
  ],
}

export default post
