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
    "Seans açılmıştı, yükselenler listesinde hâlâ dünün yüzdeleri vardı. Türkiye'den ABD borsasını izlerken takvim, saat ve işlem günü nasıl birbirine karışıyor?",
  date: '2026-10-03',
  updated: '2026-12-13',
  project: 'acilis-zili',
  content: [
    {
      type: 'lead',
      text: 'Bir sabah Açılış Zili’ni açtım. New York’ta seans başlamıştı. “Günün Hareketleri” panelinde en çok yükselen üç hisseyi sıralamışım, altına da “seans içi” yazmışım. Üç hissenin de yüzdesi dünkü kapanıştan kalma.',
    },
    {
      type: 'p',
      text: 'Sayıları kontrol edince işin tuhaf tarafı ortaya çıktı. Üçü de kendi günü için doğruydu. Aynı ekranı dün akşam görsem hiçbir şeye itiraz etmezdim.',
    },

    { type: 'h2', text: 'Türkiye\'den Takip Etmek Neden Zor' },
    {
      type: 'p',
      text: 'ABD borsasını İstanbul’dan takip ederken en çok “kapanıştan sonra” ifadesine takılıyorum. Bir şirket bilançosunu salı günü kapanıştan sonra açıklayacak diyelim. New York’ta hâlâ salı akşamı olacak. Ben o sırada çarşambaya geçmiş olabilirim.',
    },
    {
      type: 'p',
      text: 'Bir de haberin yayın tarihi, şirketin takvimindeki tarih ve grafiğin son noktası var. Üçünü aynı ekrana koyunca hangi saatin kime ait olduğuna ben karar vermek zorunda kaldım.',
    },

    { type: 'h2', text: 'Doğru Saat' },
    {
      type: 'p',
      text: 'Türkçe arayüzde önce İstanbul saatini, hemen yanında küçük puntoda New York saatini gösteriyorum. İngilizcede sıralamayı tersine çevirdim. Böylece haberin kaynağında gördüğün saati de kontrol edebiliyorsun.',
    },
    {
      type: 'p',
      text: 'New York’ta normal seans 09.30’da açılıyor. ABD yaz saatindeyken İstanbul’da 16.30, kışın 17.30. Yedi saat ekleyen bir hesap aylarca sorunsuz çalışır, kasımda sessizce şaşar. Ben de dönüşümleri tek dosyada topladım. Hesaba etkinliğin tarihini veriyorum. Yarım günlerde geri sayım için o tarihin erken kapanış saatini kullanıyorum.',
    },

    { type: 'h2', text: 'Doğru Gün' },
    {
      type: 'p',
      text: 'İstanbul saatini göstermek işin kolay kısmıymış. Peki gece yarısını geçince “bugün” yazan kartlar ne yapacak? Ekranda en son hangi seansın verisini görmek isteyeceğimi birkaç örnekle yazdım.',
    },
    {
      type: 'table',
      head: ['New York saati', 'Takvim günü', 'Ekrandaki seans'],
      rows: [
        ['Cumartesi öğleden sonra', 'Cumartesi', 'Cuma'],
        ['Çarşamba 02.00', 'Çarşamba', 'Salı'],
        ['Pazartesi, borsa tatilde', 'Pazartesi', 'Önceki cuma'],
        ['Çarşamba, seans açık', 'Çarşamba', 'Çarşamba'],
      ],
    },
    {
      type: 'p',
      text: 'O sabah ana veri sağlayıcısı yanıt vermemiş. Kod da veritabanındaki son fiyatları almış. Yedek kaynak tam beklediğim gibi çalışmış, fakat “seans içi” etiketini belirleyen kod sadece piyasanın açık olup olmadığına bakıyormuş.',
    },
    {
      type: 'p',
      text: 'Artık ekrandaki işlem gününü tek yerde, `status.sessionDate` alanında tutuyorum. Son işlemin tarihini New York saatine çevirip bu alanla karşılaştırıyorum. Tarih uyuşmazsa kartta “güncel olmayabilir” uyarısı çıkıyor ya da kart boş kalıyor. Grafiğin son noktasını da kontrol ediyorum. Bugünkü değişimin altında dünün çizgisini bırakmak aynı hatayı başka biçimde tekrarlıyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/market-hours.ts',
      text: `export function isSessionTrade(
  tradedAt: Date | null | undefined,
  status: MarketStatus,
): boolean {
  if (!tradedAt) return false;
  return etParts(tradedAt).dateStr === status.sessionDate;
}`,
    },
    {
      type: 'p',
      text: 'Bu fonksiyon dünkü işlemle bugünkünü ayırıyor. Bir saat önce önbelleğe girmiş bir fiyat ise bu kontrolden rahatlıkla geçer. O yüzden ikinci bir saate daha bakıyorum. Fiyatı ne zaman aldım? Seans sırasında bu süre sınırı aştıysa önbelleği atlayıp kaynaktan bir kez daha istiyorum.',
    },

    { type: 'h2', text: 'Doğru Sıra' },
    {
      type: 'p',
      text: 'Aynı bilanço sabah takvimde bir beklenti, akşam açıklanmış bir sonuç, ertesi sabah da okuyacağım bir analiz. Ana sayfayı kurarken önce kâğıt üstünde böyle bir günü sıraladım. Aşağıdaki saatler Türkiye saatiyle örnek bir yayın akışı. İlk sütunda ABD yaz saatindeyken ve kış saatindeyken İstanbul’da saatin kaç olduğunu gösterdim.',
    },
    {
      type: 'table',
      head: ['İstanbul (yaz / kış)', 'Gündem', 'Bölüm'],
      rows: [
        ['08.30 / 09.30', 'Önceki günün bilanço analizleri', 'Bilançolar'],
        ['11.30 / 12.30', 'Günün ilk Mercek yazısı', 'Mercek'],
        ['15.45 / 16.45', 'Açılış öncesi değerlendirme', 'Teknik analiz'],
        ['16.00 / 17.00', 'Günlük bülten', 'Ana sayfa'],
        ['16.30 / 17.30', 'Normal seansın açılışı', 'Ana sayfa'],
        ['23.00 / 00.00', 'Kapanış ve ardından açıklanacak bilançolar', 'Bilançolar'],
        ['23.30 / 00.30', 'Günün ikinci Mercek yazısı', 'Mercek'],
      ],
    },
    {
      type: 'p',
      text: '“Bugünün Akışı” panelinde açılış zilini, ekonomik verilerin açıklanacağı saatleri ve şirketlerin bilanço takvimini aynı listeye koydum. Böylece öğleden sonra dönüp baktığımda hangi haberin çoktan geldiğini, hâlâ neyi beklediğimi görebiliyorum.',
    },
    {
      type: 'p',
      text: 'Bilanço tarihini telefonun takvimine de ekleyebiliyorsun. Özellikle gece yarısına denk gelen açıklamalarda bu küçük ayrıntı işe yarıyor.',
    },

    { type: 'h2', text: 'Eksiksiz Bağlam' },
    {
      type: 'p',
      text: 'Bir hissenin fiyatı sert hareket ettiğinde ilk baktığım şey şirketin bilanço açıklayıp açıklamadığı. Şirket sayfasında fiyatın yanına bilanço tarihini, analistlerin beklentisini ve geçmiş çeyreklerde sonuçların bu beklentiden ne kadar saptığını koydum. Aynı yerde şirketin son haberleri de var.',
    },
    {
      type: 'p',
      text: 'Takip listemi seçtiğimde takvimde yalnızca o şirketler kalıyor. Portföyde ise bir tarih daha önemli. Hisseyi aldığım gün dolar kaç liraydı? Maliyeti alış gününün kuruyla, bugünkü değeri güncel kurla gösteriyorum.',
    },
    {
      type: 'p',
      text: 'Günlük bültende adı geçen bir şirketi merak ettiğimde yazıdan çıkıp sembol aramak istemiyordum. Bu yüzden metindeki ilk sembolden şirket sayfasına, terimden de sözlükteki açıklamasına bağlantı verdim.',
    },

    { type: 'h2', text: 'Dürüst Ekran' },
    {
      type: 'p',
      text: 'Her kartın altına kaynağı ve saati yazıyorum. Kaynak yalnızca yaklaşık bir zaman veriyorsa bunu belirtiyorum. Gecikmeli fiyatı da ayrıca işaretliyorum. Yüzdeye bakıp geçtiğimde kaçırabileceğim bir ayrıntı bu, o yüzden uyarı sayının hemen yanında duruyor.',
    },
    {
      type: 'p',
      text: 'Bülteni hazırlayan görev için daha katı bir kural koydum. Ekranda uyarıyla gösterebildiğim eski fiyatı yazı hazırlanırken hiç göndermiyorum.',
    },
    {
      type: 'quote',
      text: 'Karttaki fiyat bir sonraki yenilemede düzelir. Bültene yazdığım fiyat orada kalır.',
    },

    { type: 'h2', text: 'Geriye Dönüp Bakınca' },
    {
      type: 'p',
      text: 'Şimdi “Günün Hareketleri” panelini düşününce aklıma önce o üç hisse geliyor. Veritabanını açıp yüzdeleri tek tek karşılaştırsam test geçecekti. Hatayı görmek için hemen altlarındaki “seans içi” etiketini de okumam gerekiyordu.',
    },
  ],
}

export default post
