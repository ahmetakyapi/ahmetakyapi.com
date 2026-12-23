import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'oyunu-bitiren-bot',
  tag: 'Oyun',
  title: 'Oyunun Bitirilebildiğini Bir Bota Kanıtlatmak',
  excerpt:
    'Sek-Sek’in 146 şehrini her değişiklikte elle oynayamadığım için oyunun kendi fizik motoruyla zıplayan bir bot yazdım. Sonra zıplama hızını neredeyse üçte birine indirdim ve botun yine de bölümü bitirdiğini gördüm.',
  date: '2026-12-22',
  updated: '2026-12-23',
  project: 'sek-sek',
  content: [
    {
      type: 'lead',
      text: 'Sek-Sek’te karakterin zıplama hızı 312. Deneme olsun diye bunu 120’ye indirdim, karakter artık en alttaki platforma bile zıplayarak çıkamıyordu. Sonra oyunu test eden bota İstanbul’u verdim. Bölümü bitirdi, üç hatıranın üçünü de topladı.',
    },
    {
      type: 'p',
      text: 'Botta bir hata yoktu, ben ona ne sorduğumu iyi düşünmemişim. Oraya geleceğim ama önce botun neden var olduğunu anlatayım.',
    },

    { type: 'h2', text: 'Neden Bir Bot Gerekti?' },
    {
      type: 'p',
      text: 'Oyunda 146 şehir var ve her birinde bir çıkış, üç hatıra, birkaç da kayıt bayrağı bulunuyor. Fizikte tek bir sayıyı değiştirdiğimde bunlardan biri erişilmez hale gelebilir. Bot olmasa bunu ancak orada takılan bir oyuncu yazarsa öğrenirdim.',
    },
    {
      type: 'p',
      text: 'Normal bir testle bunu yakalamak zor. Test yazıp zıplamanın 51 piksel olduğunu kontrol edebilirim, testim de geçer. Ama o 51 pikselin başka bir şehirdeki bir platforma yetip yetmediğini oradan göremem.',
    },

    { type: 'h2', text: 'Bot Ekrana Bakmıyor' },
    {
      type: 'p',
      text: 'Bot için ayrı bir harita ya da basitleştirilmiş bir zıplama formülü yazmadım. Öyle yapsam oyun yerine yazdığım formülü test etmiş olurdum. Bot doğrudan oyunun `World` sınıfını kullanıyor, saniyede 120 adımla, oyuncu hangi fizikle oynuyorsa onunla.',
    },
    {
      type: 'p',
      text: 'Bunu iki fonksiyon mümkün kılıyor. `snapshot` dünyanın o anki halinin kopyasını alıyor, `restore` da o ana geri dönüyor. Bot bir noktada sağa zıplayıp nereye vardığına bakıyor, sonra geri sarıp bu kez biraz daha kısa zıplıyor.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Kopyala', text: 'Karakter yerde dururken dünyanın kopyasını al.' },
        {
          title: 'Dene',
          text: 'Hazır hamlelerden birini oynat, karakter yeniden yere basana ya da bir yere tutunana kadar bekle.',
        },
        { title: 'Kaydet', text: 'Varılan yeri daha önce görmediysen listeye ekle.' },
        { title: 'Geri Sar', text: 'Kopyaya dön, sıradaki hamleyi dene. Liste bitene kadar en umut verici yerden devam et.' },
      ],
    },

    { type: 'h2', text: '135 Hamle' },
    {
      type: 'p',
      text: 'Bir oyuncu her an her tuşa basabilir ve saniyede 120 adımda bütün ihtimalleri denemek mümkün değil. O yüzden bota belli sayıda hazır hamle verdim. Her hamle hangi yöne gidileceğini, yönün ve zıplama tuşunun ne kadar basılı kalacağını, havada ne zaman atılacağını söylüyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'scripts/solver.ts',
      text: `export interface Macro {
  dir: -1 | 0 | 1
  hold: number // yön tutma süresi
  jump: number // zıpla basılı süre (0: zıplama yok)
  jump2: number // ikinci zıplama anı (duvar sekmesi), 0: yok
  dashAt: number // 0: dash yok
  // ...
}`,
    },
    {
      type: 'p',
      text: 'Tek zıplamalarda tuş ya 0,06, ya 0,14, ya da 0,4 saniye basılı kalıyor. Bunları yön, atılma ve duvar sekmesiyle birleştirip yürümeyi, beklemeyi ve seri zıplamayı da ekleyince 135 hamle çıkıyor.',
    },
    {
      type: 'p',
      text: 'Bunun iyi bir yan etkisi oldu. Diyelim bir hatıraya ulaşmak için tuşu tam 0,087 saniye tutmak gerekiyor. Botta böyle bir hamle olmadığı için orayı bulamayabiliyor. O zaman ben de atlayışın oyuncu için fazla ince olduğundan şüpheleniyorum.',
    },

    { type: 'h2', text: '“Buraya Daha Önce Geldim mi?”' },
    {
      type: 'p',
      text: 'En çok uğraştıran kısım botun bir yere daha önce gelip gelmediğini anlamasıydı. Konumu virgülden sonrasına kadar karşılaştırırsan hiçbir yer bir öncekinin aynısı çıkmıyor, bot aynı platformun üstünde oyalanıp duruyor. Fazla kaba karşılaştırırsan da birbirinden farklı iki durumu aynı sayıp doğru yolu eleyebiliyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'scripts/solver.ts',
      text: `const pos = coarse
  ? [Math.round(p.x / 12), Math.round(p.y / 8), Math.round(p.vx / 60)]
  : [Math.round(p.x / 6), Math.round(p.y / 4), Math.round(p.vx / 40)]`,
    },
    {
      type: 'p',
      text: 'Yatayda 6, dikeyde 4 piksel yakındaki iki konumu aynı sayıyorum. Hıza da bakıyorum, çünkü kenarda duran karakterle kenara koşarak gelen karakter aynı yere zıplayamıyor.',
    },
    {
      type: 'p',
      text: 'Bir de zamana bağlı parçalar var. Gidip gelen bir platform ya da donup çözülen bir su varsa aynı yerde durmak yetmiyor, ne zaman durduğun da önemli oluyor. Saati her duruma eklesem arama içinden çıkılmaz hale gelirdi. Bu yüzden saati yalnızca karakterin yakınında böyle bir parça varsa ekliyorum.',
    },

    { type: 'h2', text: 'Bölüm Bitiyor Ama Oyuncu Sıkışıyor' },
    {
      type: 'p',
      text: 'Çıkışa giden bir yol bulmak da yetmiyormuş. Şöyle bir durum düşün, bir düğme kapıyı açıyor ve kayıt bayrağı kapının ötesinde. Oyuncu düğmeye basmadan başka bir yoldan bayrağa ulaşıyor, sonra düşüyor. Bayraktan yeniden doğduğunda kapı kapalı, düğme de arkada kalmış oluyor. Bölüm aslında bitirilebilir ama o oyuncunun yapabileceği bir şey kalmıyor.',
    },
    {
      type: 'p',
      text: 'Bu yüzden ikinci bir kontrol ekledim. Bot her bayrağa hangi durumlarda varılabileceğini topluyor, yani düğmeye basılmış mı, anahtar alınmış mı. Sonra her durum için o bayraktan başlayıp bir sonraki aşamaya geçmeyi deniyor. İstanbul’da sekiz doğma noktası ve dokuz ayrı durum var, hepsinden geçebiliyor.',
    },

    { type: 'h2', text: 'Zıplamayı Kısınca' },
    {
      type: 'p',
      text: 'Baştaki denemeye döneyim. Oyunun bir kopyasında yalnızca `jumpV` sayısını değiştirip botu İstanbul’da çalıştırdım.',
    },
    {
      type: 'bars',
      label: 'Yalnızca Yürüyüp Zıplayan Bot Nereye Kadar Gidebiliyor?',
      rows: [
        { title: 'Zıplama hızı 312 (oyundaki)', bars: [{ value: 175, text: '175. sütun' }], detail: '7.500 durum denedi, çıkışı bulamadı.' },
        { title: 'Zıplama hızı 280', bars: [{ value: 175, text: '175. sütun' }], detail: '7.500 durum denedi, çıkışı bulamadı.' },
        { title: 'Zıplama hızı 240', bars: [{ value: 74, text: '74. sütun' }], detail: 'Takıldı, deneyecek hamlesi kalmadı.' },
        { title: 'Zıplama hızı 120', bars: [{ value: 40, text: '40. sütun' }], detail: 'Takıldı, deneyecek hamlesi kalmadı.' },
      ],
      note: 'Bütün hamleleri kullanabilen bot dört hızda da bölümü bitirip üç hatıranın üçünü topladı.',
    },
    {
      type: 'p',
      text: 'Duvardan sekme ve havada atılma hızları ayrı sayılar olduğu için onlar değişmemişti. Yerden doğru dürüst zıplayamayan bot da yolunu bunlarla bulmuş.',
    },
    {
      type: 'p',
      text: 'Yani bot “bitirilebilir” derken haklı ama bu bana pek bir şey söylemiyor. Oyunu ilk kez açan biri duvardan sekmeyi bilmiyor. Zıplama 240 olsaydı haritanın beşte birine gelmeden takılırdı ve ben botun raporunda bunu göremezdim.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: 'Botun 7.500 durumda çıkışı bulamaması yol olmadığını göstermiyor, bot o kadar denedikten sonra aramayı bırakıyor. 240 ve 120’de ise deneyecek yer kalmadığı için arama kendiliğinden bitti.',
    },
    {
      type: 'p',
      text: 'Yeni başlayanın nerede takılacağına bakan ayrı bir betik var. Bir turda bota yalnızca yürüyüp zıplama izni veriyor. Diğer turda bütün hamleleri bırakıyor ama koşusunu ve zıplamasını biraz kısıyor. Bir bölümün zor olup olmadığına bakacaksam bu betiğin sonucu daha çok işime yarıyor.',
    },

    { type: 'h2', text: 'Botun Bakmadığı Yerler' },
    {
      type: 'p',
      text: 'Arama sırasında düşmanlar, ok tuzakları ve bekçi kapalı. Bunların hepsi bekleyerek aşılabiliyor, bir yere ulaşıp ulaşamayacağını değiştirmiyorlar. Oyuncuyu ne kadar sinir ettiklerini ise bottan öğrenemem.',
    },
    {
      type: 'p',
      text: 'Aynı bot artık oyunun içinde de var. Bölüm düzenleyicisinde kendi haritanı çizip “Bitirilebilir mi?” düğmesine bastığında arkada bu arama çalışıyor.',
    },
    {
      type: 'figure',
      src: '/projects/sek-sek/duzenleyici.webp',
      width: 1600,
      height: 900,
      alt: 'Sek-Sek’in bölüm düzenleyicisi. Ortada İstanbul silüetinin önünde kısa bir parkur, solda karo listesi, sağda Bitirilebilir mi düğmesi ve harita istatistikleri.',
      caption: 'Düzenleyicide botun çalıştığı düğme sağ üstte, Oyna düğmesinin altında.',
    },
    {
      type: 'p',
      text: 'Yeni bir mekanik eklediğimde botu bir de tersinden kullanıyorum. Mekaniği haritadan silip botu yeniden çalıştırıyorum ve bu kez bitirememesini bekliyorum. Bitirebiliyorsa oyuncu o mekaniğe hiç dokunmadan geçebiliyor demektir.',
    },
  ],
}

export default post
