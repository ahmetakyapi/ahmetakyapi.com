import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'oyunu-bitiren-bot',
  tag: 'Oyun',
  title: 'Oyunun Bitirilebildiğini Bir Bota Kanıtlatmak',
  excerpt:
    'Sek-Sek’in 146 şehrini her değişiklikte elle oynayamam. Gerçek fizik motoruyla zıplayan bir bot yazdım, sonra zıplama hızını neredeyse üçte birine indirip botun ne diyeceğine baktım.',
  date: '2026-12-22',
  project: 'sek-sek',
  content: [
    {
      type: 'lead',
      text: 'Sek-Sek’te karakterin zıplama hızı 312. Bu sayıyı 120’ye indirdim. Artık en alttaki platforma bile zıplayarak çıkamıyor. Sonra oyunu test eden bota İstanbul’u verdim. Bot bölümü bitirdi, üç hatıranın üçünü de topladı.',
    },
    {
      type: 'p',
      text: 'Bot yalan söylemiyor. Ben ona yanlış soruyu sormuşum.',
    },

    { type: 'h2', text: 'Neden Bir Bot Gerekti?' },
    {
      type: 'p',
      text: 'Oyunda 146 şehir var. Her birinde bir çıkış, üç hatıra ve birkaç kayıt bayrağı. Fizikte tek bir sayıyı değiştirince bunlardan biri erişilmez olabilir ve bunu bana ancak orada takılan bir oyuncu söyler.',
    },
    {
      type: 'p',
      text: 'Bu hata kodun tek bir satırında görünmüyor. Test yazıp “zıplama 51 piksel mi” diye sorabilirim, testim de geçer. Sorun, o 51 pikselin başka bir şehirdeki bir platforma yetip yetmediği.',
    },

    { type: 'h2', text: 'Bot Ekrana Bakmıyor' },
    {
      type: 'p',
      text: 'Bot için ayrı bir harita ya da basitleştirilmiş bir zıplama formülü yazmadım. İlk akla gelen yol o, ama o zaman oyunu değil formülü test etmiş olurdum. Bot oyunun kendi `World` sınıfını kullanıyor, saniyede 120 adımla, oyuncunun yaşadığı fiziğin aynısıyla.',
    },
    {
      type: 'p',
      text: 'İki fonksiyon işi mümkün kıldı. `snapshot` dünyanın o anki halinin kopyasını alıyor, `restore` o ana geri dönüyor. Bot bir noktada sağa zıplayıp ne olduğuna bakıyor, başa sarıyor, bu kez biraz daha kısa zıplıyor.',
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
      text: 'Bir oyuncu her an her tuşa basabilir. Saniyede 120 adımda bunun bütün ihtimallerini denemek mümkün değil. Bota sınırlı bir hareket dağarcığı verdim: hangi yöne, ne kadar süre, zıplama tuşu ne kadar basılı, havada ne zaman atılma.',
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
      text: 'Bunun güzel bir yan etkisi oldu. Bot kusursuz bir oyuncu değil. Diyelim bir hatıraya ulaşmak için tuşu tam 0,087 saniye tutmak gerekiyor. Bot orayı bulamayabiliyor. O zaman atlayışın oyuncu için de fazla ince olduğundan şüpheleniyorum.',
    },

    { type: 'h2', text: '“Buraya Daha Önce Geldim mi?”' },
    {
      type: 'p',
      text: 'İşin en zor kısmı bu soruydu. Konumu virgülden sonrasına kadar karşılaştırırsan hiçbir yer bir öncekinin aynısı değil, bot aynı platformun üstünde sonsuza kadar oyalanıyor. Fazla kaba karşılaştırırsan da birbirinden farklı iki durumu aynı sayıp doğru yolu çöpe atıyor.',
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
      text: 'Yatayda 6, dikeyde 4 piksel yakındaki iki konum aynı sayılıyor. Hız da listede, çünkü kenarda duran karakterle kenara koşarak gelen karakterin önündeki seçenekler bir değil.',
    },
    {
      type: 'p',
      text: 'Asıl incelik zamana bağlı parçalarda. Gidip gelen bir platform, donup çözülen bir su varsa aynı yerde durmak yetmiyor, ne zaman durduğun da önemli. Saati herkes için duruma eklesem arama patlardı. Yalnızca yakında böyle bir şey varsa ekliyorum. Uzaktaki platformun nerede olduğu, sen ona varana kadar kimseyi ilgilendirmiyor.',
    },

    { type: 'h2', text: 'Bölüm Bitiyor Ama Oyuncu Sıkışıyor' },
    {
      type: 'p',
      text: 'Çıkışa giden bir yol bulmak yetmiyormuş. Şöyle düşün: bir düğme kapıyı açıyor, kayıt bayrağı kapının ötesinde. Oyuncu düğmeye basmadan başka bir yoldan bayrağa ulaşıp düşüyor. Bayraktan yeniden doğuyor, kapı kapalı, düğme arkada kaldı. Oyun çökmedi, bölüm de bitirilebilir durumda. Ama o oyuncu için bitti.',
    },
    {
      type: 'p',
      text: 'Bu yüzden ikinci bir sınama var. Bot her bayrağa hangi hallerde varılabileceğini topluyor: düğme basılı mı, anahtar cepte mi. Sonra her hal için o bayraktan başlayıp bir sonraki aşamaya geçebildiğini gösteriyor. İstanbul’da sekiz doğma noktası ve dokuz hal var, hepsi geçiyor.',
    },

    { type: 'h2', text: 'Zıplamayı Kısınca' },
    {
      type: 'p',
      text: 'Şimdi baştaki deneye dönelim. Oyunun bir kopyasında yalnızca `jumpV` sayısını değiştirip botu İstanbul’da çalıştırdım.',
    },
    {
      type: 'table',
      head: ['Zıplama Hızı', 'Bütün Hamlelerle', 'Yalnızca Yürüme ve Zıplamayla'],
      rows: [
        ['312 (oyundaki)', 'Bitiriyor, 3/3 hatıra', '7.500 durumda çıkışı bulamadı, 175. sütuna vardı'],
        ['280', 'Bitiriyor, 3/3 hatıra', '7.500 durumda çıkışı bulamadı, 175. sütuna vardı'],
        ['240', 'Bitiriyor, 3/3 hatıra', '74. sütunda takıldı, deneyecek hamlesi kalmadı'],
        ['120', 'Bitiriyor, 3/3 hatıra', '40. sütunda takıldı, deneyecek hamlesi kalmadı'],
      ],
    },
    {
      type: 'p',
      text: 'Karakterin duvardan sekme ve havada atılma hızları ayrı sayılar, onlara dokunmadım. Yerden doğru dürüst zıplayamayan bot, yolunu onlarla bulmuş.',
    },
    {
      type: 'p',
      text: 'Yani “bitirilebilir” cevabı doğru ve neredeyse işe yaramaz. İlk kez oynayan biri duvardan sekmeyi bilmiyor. 240’ta o kişi haritanın beşte birine gelmeden duruyor, botun raporunda ise tek bir uyarı yok.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: '7.500 durumda bulamamak “yol yok” demek değil, arama bütçesi bitti demek. 240 ve 120 farklı: denenecek yer kalmadığı için arama kendiliğinden durdu.',
    },
    {
      type: 'p',
      text: 'Yeni başlayanın nerede takılacağına ayrı bir betik bakıyor. Bir turda bota yalnızca yürüyüp zıplama izni veriyor. Ötekinde bütün hamleleri bırakıyor ama koşusunu ve zıplamasını biraz kısıyor. Bir bölümün zorluğunu konuşacaksak bakılacak yer orası.',
    },

    { type: 'h2', text: 'Botun Bakmadığı Yerler' },
    {
      type: 'p',
      text: 'Düşmanlar, ok tuzakları ve bekçi arama sırasında kapalı. Hepsi beklemekle aşılabilen engeller, bir yere ulaşmanın mümkün olup olmadığını değiştirmiyorlar. Ama ne kadar sinir bozucu olduklarını bot bilemez.',
    },
    {
      type: 'p',
      text: 'Aynı bot artık oyunun içinde de var. Bölüm düzenleyicisinde kendi haritanı çizip “Bitirilebilir mi?” düğmesine basınca arkada bu arama çalışıyor.',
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
      text: 'Yeni bir mekanik eklediğimde botu tersinden de kullanıyorum. Mekaniği haritadan silip botu yeniden çalıştırıyorum. Bu kez bitirememesi gerekiyor. Bitirirse o mekanik süsten ibaretmiş, oyuncu yanından geçip gidebiliyormuş.',
    },
  ],
}

export default post
