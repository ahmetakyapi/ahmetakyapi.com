import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bsp-ile-prosedurel-zindan-uretmek',
  tag: 'Oyun',
  title: 'Dungeon Mates’te Sildiğim Odanın İçindeydim',
  excerpt:
    'BSP ile ürettiğim zindanda fazladan bir oda çıkınca onu listeden sildim. Odadan geriye ne kaldığını, içinde yürürken fark ettim.',
  date: '2026-08-03',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Dungeon Mates’te ara sıra bomboş bir odaya giriyordum. İçinde rahatça dolaşabiliyordum ama ne bir canavar çıkıyor ne de bir şey oluyordu. Sunucuda o katın odalarını listeledim. Durduğum yerde oda yoktu.',
    },
    {
      type: 'p',
      text: 'Arkadaşlarımla akşamları oyun oynamak için kimsenin bilgisayarına bir şey kurması gerekmesin istedim. Tarayıcıda bir oda açıp davet bağlantısını gruba gönderiyorum. Hepimiz aynı zindana iniyoruz. Bir sonraki akşam yine aynı ekiple girsek bile merdiveni geçen sefer bulduğumuz yerde aramanın pek faydası yok. Sunucu katları baştan kuruyor.',
    },

    { type: 'h2', text: 'Oyunda neler var?' },
    {
      type: 'p',
      text: 'Hikâye modunda amacımız Zephara’nın onuncu katına kadar inip Taht Salonu’nda Kral Karanmir’i yenmek. Yolda karşılaştığımız canavarların huyunu öğrenince odanın biçimine de dikkat etmeye başlıyoruz. Örneğin Minotor düz bir hat boyunca koşup duvara tosluyor. Dar bir koridorda yolundan çekilmek, geniş bir salondakinden çok daha zor.',
    },
    {
      type: 'p',
      text: 'İlk sürümde Savaşçı, Büyücü, Okçu ve Şifacı vardı. Haydut ve Simyacı da eklenince seçim altıya çıktı. Tek başıma oynarken yanıma üç bot alabiliyorum. Ben sınıfımı seçtikten sonra onlar kalanlardan birini seçiyor.',
    },
    {
      type: 'figure',
      src: '/projects/dungeon-mates/class-select.webp',
      width: 1600,
      height: 1000,
      alt: 'Dungeon Mates’te altı kahraman sınıfı ve seçilen kahramanın yetenekleri.',
      caption: 'Sınıfları karşılaştırırken can, saldırı, savunma ve hız değerlerini aynı ekranda görebiliyorum.',
    },

    { type: 'h2', text: 'Nasıl çalışıyor?' },
    {
      type: 'p',
      text: 'Ben yön tuşuna bastığımda tarayıcı hareketimi Socket.IO üzerinden Node.js sunucusuna iletiyor. Sunucu oyunu saniyede yirmi kez güncelliyor. Minotor’un nerede durduğunu, duvara mı yoksa bana mı çarptığını orada hesaplıyorum.',
    },
    {
      type: 'p',
      text: 'Her adım için sunucudan haber beklesem yön değiştirirken gecikmeyi hissederdim. Bu yüzden tuşa bastığım anda kahramanımı ekranda hareket ettiriyorum. Sunucu farklı bir konum bildirirse kahramanımı yavaşça o noktaya kaydırıyorum. Tarayıcıyla sunucu, bir duvarın nerede başladığı konusunda anlaşabilsin diye aynı çarpışma kodunu kullanıyor.',
    },
    {
      type: 'figure',
      src: '/projects/dungeon-mates/gameplay.webp',
      width: 1600,
      height: 739,
      alt: 'Yatay telefon ekranında zindan, solda sanal yön çubuğu, sağda yetenek tuşları.',
      caption: 'Telefonda sol başparmağımla yön veriyor, sağ elimle yetenekleri kullanıyorum. Bilgisayardaki arkadaşlarımla aynı sefere katılabiliyorum.',
    },

    { type: 'h2', text: 'Haritayı nasıl üretiyorum?' },
    {
      type: 'p',
      text: 'Oyunda artık mağaralar, labirentler ve büyük salonlar da var. Boş oda hatasını bulduğum klasik düzende önce odalara yer ayırıyorum. Zindanın tamamını bir dikdörtgen gibi düşünüp ikiye bölüyorum. Yer kaldıkça her parçayı yeniden ikiye ayırıyorum. Bu yönteme ikili uzay bölümleme, kısaca BSP deniyor.',
    },
    {
      type: 'p',
      text: 'Tek kişilik oyunda bir odanın kenarı en fazla 16 kare. Bir de dört kare pay bırakıyorum. Demek ki 39 kare uzunluğundaki bir kenarı artık bölemem. 40 kare olsaydı iki tarafa da yirmişer kare düşerdi. Kodda `minBspSize` bu örnekteki 20’ye karşılık geliyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'server/dungeon/DungeonGenerator.ts',
      text: `if (depth > 5) return;

const canSplitH = node.height >= this.minBspSize * 2;
const canSplitV = node.width >= this.minBspSize * 2;
if (!canSplitH && !canSplitV) return;

let splitHorizontally: boolean;
if (canSplitH && canSplitV) {
  splitHorizontally = node.height > node.width ? true
    : node.width > node.height ? false
    : this.rng() > 0.5;
} else {
  splitHorizontally = canSplitH;
}`,
    },
    {
      type: 'p',
      text: 'İki yönde de yer varsa uzun kenarı bölüyorum. Kareye denk gelirsem yönü rastgele seçiyorum. Bölmeyi bıraktığım her parçanın içine bir oda yerleştirince odaların üst üste binmesi ihtimalini de ortadan kaldırmış oluyorum.',
    },
    {
      type: 'p',
      text: 'Klasik düzende her odayı listede hemen ardından gelene bağlıyorum. Bir odanın merkezinden ötekinin merkezine beş kare genişliğinde bir koridor açıyorum. Önce yatay, sonra dikey gidersem dirsek bir köşeye denk geliyor. Sırayı değiştirirsem öbür köşeye. Aynı iki oda arasında bile iki ayrı yol çıkabiliyor.',
    },

    { type: 'h2', text: 'Oyuncu sayısı haritayı değiştiriyor' },
    {
      type: 'p',
      text: 'Tek başıma oynarken boş koridorlarda uzun uzun yürümekten sıkılıyordum. Dört kişi girdiğimizdeyse dar bir odada birbirimizi seçmek zorlaşıyordu. Haritayı ekiple birlikte büyüttüm. Oda başına kaç canavar düşeceğini ayrıca ayarlıyorum.',
    },
    {
      type: 'table',
      head: ['Oyuncu sayısı', 'Klasik harita (kare)', 'Canavar sayısı çarpanı'],
      rows: [
        ['1', '68 × 68', '0,85'],
        ['2', '78 × 78', '1,15'],
        ['3', '88 × 88', '1,35'],
        ['4', '96 × 96', '1,55'],
      ],
    },
    {
      type: 'p',
      text: 'Bir ara dört kişi aşağı katlara indikçe canavarların güçlenmediğini fark ettim. Katın zorluğunu hesapladıktan sonra oyuncu sayısına göre ayar yapıyor, bu sırada biraz önce hesapladığım değerleri siliyordum. İki hesabı ayrı ayrı denerken gözümden kaçmıştı.',
    },

    { type: 'h2', text: 'Hiçbir odaya ait olmayan boşluklar' },
    {
      type: 'p',
      text: 'İçinde durduğum odayı bulmak için bu kez ayaklarımın altındaki kareye baktım. Sunucuda `tiles` dizisi o karede yürüyüp yürüyemeyeceğimi söylüyor. Odaların sınırlarıysa `rooms` listesinde. Kareye göre zemindeydim. Listeye göre hiçbir odanın içinde değildim.',
    },
    {
      type: 'p',
      text: 'BSP bazen kat için belirlediğim üst sınırdan fazla oda üretiyordu. Diyelim ki en fazla sekiz oda istedim, dokuz çıktı. Ben listeyi ilk sekiz odayla sınırlayana kadar dokuzuncunun zemini çoktan açılmış oluyordu. Canavarları yerleştirirken dokuzuncu odayı atlıyordum ama yolum oradan geçerse pekâlâ içeri girebiliyordum.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'server/dungeon/DungeonGenerator.ts',
      text: `if (this.rooms.length > targetMax) {
  for (let i = targetMax; i < this.rooms.length; i++) {
    this.uncarveRoom(this.rooms[i]);
  }
  this.rooms = this.rooms.slice(0, targetMax);
}`,
    },
    {
      type: 'p',
      text: 'Şimdi önce `uncarveRoom` ile fazladan açtığım odanın zeminini siliyorum. Ardından listeyi kısaltıyorum. Bu iki işlemi ters sırada yaparsam hangi kareleri temizleyeceğimi gösteren koordinatları da silmiş oluyorum.',
    },

    { type: 'h2', text: 'Haritayı kim görüyor?' },
    {
      type: 'p',
      text: 'İlk sürümde oyunculara yalnızca rastgele sayı üretecinin başlangıç değerini göndermeyi düşündüm. Her tarayıcı aynı değerden yola çıkıp kendi haritasını üretecekti. Kusuru, az önceki koridor örneğinde saklı. Bir tarafta fazladan tek bir rastgele sayı kullanırsam sıradaki koridorun dirseği bambaşka bir yere denk gelebilir.',
    },
    {
      type: 'p',
      text: 'İlk ortak seferlerde haritayı sunucuda bir kez üretip katın başında herkese gönderdim. Tarayıcı o haritanın yalnızca keşfettiğim kısmını çiziyor, daha önce geçtiğim ama artık görüş alanımın dışında kalan yerleri karartıyordu.',
    },

    { type: 'h2', text: 'Geriye dönüp bakınca' },
    {
      type: 'p',
      text: 'Bugünkü sürümde sunucu başlangıç odasından yola çıkıp yürünebilen kareleri tarıyor. Merkezine ulaşamadığı bir oda bulursa onu ulaşabildiği en yakın odaya yeni bir koridorla bağlıyor.',
    },
    {
      type: 'p',
      text: 'Peki bu kontrolü en başta yazmış olsaydım o boş odayı bulabilir miydim? Hayır. Kontrol, listedeki her odaya gidebildiğimi doğruluyor. Benim hatamı yakalamak için bir de tersinden bakmak gerekirdi. Üzerinde durduğum şu kareyi hangi oda ya da koridor için açtım?',
    },
  ],
}

export default post
