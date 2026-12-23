import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bsp-ile-prosedurel-zindan-uretmek',
  tag: 'Oyun',
  title: 'Rastgele Zindan Üretirken Haritada Kalan Hayalet Odalar',
  excerpt:
    'Dungeon Mates’in bazı katlarında içi bomboş, hiçbir odaya ait olmayan yerler çıkıyordu. BSP ile haritayı nasıl ürettiğimi ve o boşlukların nereden geldiğini anlattım.',
  date: '2026-08-03',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'Dungeon Mates’in bazı katlarında garip odalar vardı. Duvarları var, içinde yürüyebiliyorsun ama ne canavar var ne sandık. Meğer haritayı üreten kod o odaları listeden siliyor, zeminlerini haritada bırakıyormuş.',
    },
    {
      type: 'p',
      text: 'Haritayı rastgele üretince hatalar da böyle çıkıyor. Oyun çökmüyor, hata mesajı da vermiyor, sadece arada bir tuhaf bir odaya denk geliyorsun.',
    },

    { type: 'h2', text: 'Nasıl Bir Oyun?', id: 'oyunda-neler-var' },
    {
      type: 'p',
      text: 'Oyunu arkadaşlarımla tarayıcıda oynayalım diye yazdım. Biri oda açıp bağlantıyı atıyor, en fazla dört kişi aynı zindana giriyor. Altı sınıftan birini seçiyorsun, hikaye modunda on kat inip sonunda Kral Karanmir’le dövüşüyorsun. Haritalar sabit olsaydı birkaç oyundan sonra herkes merdivenin yerini ezberlerdi.',
    },
    {
      type: 'p',
      text: 'Haritanın biçimi dövüşü de etkiliyor. Mesela Minotor hücuma kalkınca sekiz kareye kadar dümdüz koşuyor ve yön değiştiremiyor, önüne duvar çıkarsa çarpıp sersemliyor. Geniş bir odadaysan yana çekilmen yetiyor. Koridorda yakalandıysan bir sonraki dönüşe yetişmen gerekiyor.',
    },
    {
      type: 'figure',
      src: '/projects/dungeon-mates/class-select.webp',
      width: 1600,
      height: 1000,
      alt: 'Dungeon Mates’te altı kahraman sınıfı ve seçilen kahramanın yetenekleri.',
      caption: 'Karakter seçiminde her sınıfın yetenekleriyle birlikte can, saldırı, savunma ve hız değerleri görünüyor.',
    },

    { type: 'h2', text: 'Kararı Kim Veriyor?', id: 'nasil-calisiyor' },
    {
      type: 'p',
      text: 'Oyunun kuralları Node.js sunucusunda işliyor. Sunucu saniyede 20 kez konumları, çarpışmaları ve hasarı hesaplayıp Socket.IO ile herkese gönderiyor. Yalnızca bunu beklesem karakter tuşa geç tepki verirdi, o yüzden tarayıcı aynı hareketi beklemeden kendisi de hesaplıyor. Sunucudan farklı bir konum gelirse karakteri oraya yumuşakça kaydırıyor. İki taraf çarpışmayı farklı hesaplarsa karakter duvarda takılıyor ya da ışınlanıyor, bu yüzden ikisinde de aynı fonksiyonu kullanıyorum.',
    },
    {
      type: 'figure',
      src: '/projects/dungeon-mates/gameplay.webp',
      width: 1600,
      height: 739,
      alt: 'Yatay telefon ekranında zindan, solda sanal yön çubuğu, sağda yetenek tuşları.',
      caption: 'Telefon ve bilgisayardan aynı oyuna katılabiliyoruz. Telefonda yön çubuğu ve yetenekler doğrudan oyun ekranında.',
    },

    { type: 'h2', text: 'Önce Böl, Sonra Oda Koy', id: 'haritayi-nasil-uretiyorum' },
    {
      type: 'p',
      text: 'Oyunda mağara, dehliz, ada gibi başka kat düzenleri de var. Burada anlattığım, ilk katın da kullandığı klasik düzen.',
    },
    {
      type: 'p',
      text: 'Akla ilk gelen yöntem rastgele yerlere rastgele odalar koymak ama o zaman odalar üst üste biniyor. Çakışanları atınca da bazı odalara yer kalmıyor.',
    },
    {
      type: 'p',
      text: 'Ben işe tersinden başlıyorum. Katın tamamını tek bir dikdörtgen sayıp ikiye bölüyorum, sonra her parçayı yine ikiye. Artık bölünemeyecek kadar küçülen parçanın içine bir oda koyuyorum. Her oda kendi parçasında kaldığı için çakışma diye bir dert olmuyor. Yöntemin adı ikili uzay bölümleme, İngilizcesi Binary Space Partitioning, kısaca BSP.',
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
      text: 'Bölmenin nerede duracağını en büyük oda belirliyor. Tek kişilik oyunda odanın kenarı en fazla 16 kare, ben de dört kare duvar ve koridor payı bırakıyorum. Yani her parçaya en az 20 kare kalması gerekiyor. 40 karelik kenar tam ortadan bölünebiliyor, 39 karelik kenar olduğu gibi kalıyor.',
    },
    {
      type: 'p',
      text: 'Hep uzun kenarı bölüyorum ki parçalar ince uzun şeritlere dönmesin. Odalar yerleşince listedeki her odayı bir sonrakine beş kare genişliğinde bir koridorla bağlıyorum. Koridorun önce yatay mı dikey mi gideceği rastgele, bu yüzden aynı oda düzeninden bile farklı yollar çıkabiliyor.',
    },

    { type: 'h2', text: 'Oyuncu Sayısına Göre Harita', id: 'oyuncu-sayisi-haritayi-degistiriyor' },
    {
      type: 'p',
      text: 'Tek başına oynuyorsan büyük harita dakikalarca boş koridorda yürümek demek. Küçük haritada da dört kişi birbirinin üstüne biniyor. O yüzden haritanın boyutunu da canavar sayısını da oyuncu sayısına göre değiştiriyorum.',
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
      text: 'Bu ayar yanında bir hata da getirdi. Kat ilerledikçe canavarların saldırısını artıran ayrı bir çarpan daha var ve oyuncu sayısına göre ölçekleyen fonksiyon onun üstüne yazıyordu. Birlikte oynarken canavarlar onuncu katta bile birinci kattaki kadar vuruyordu, tek kişilik oyun ise olması gerekenin iki katı sertti. Ortada bir hata mesajı olmadığı için dışarıdan bakan biri oyunun tek başına çok zor, arkadaşlarla çok kolay olduğunu düşünür, belki de bunu kendi oynayışına yorardı.',
    },

    { type: 'h2', text: 'Odayı Sildim, Zemini Kaldı', id: 'hicbir-odaya-ait-olmayan-bosluklar' },
    {
      type: 'p',
      text: 'Hayalet odaların sebebi, bir katı iki ayrı yerde tutmamdı. `rooms` odaların listesi, `tiles` ise her karenin zemin mi duvar mı olduğunu söylüyor. Canavarları listeye bakarak yerleştiriyorum, nerede yürünebileceğine ise karelerden bakıyorum.',
    },
    {
      type: 'p',
      text: 'Bölme işlemi bazen istediğimden fazla oda çıkarıyor. Sekiz oda isterken dokuz oda çıktıysa sonuncuyu listeden atıyordum. Ama o oda haritaya çoktan oyulmuş oluyordu. Oyun orada oda olduğunu bilmiyordu, oyuncu ise içine girebiliyordu.',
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
      text: '`uncarveRoom` fazla odaların karelerini yeniden duvara çeviriyor. Koordinatlar `rooms` içinde durduğu için önce zemini kapatmam, listeyi en son kısaltmam gerekiyor.',
    },

    { type: 'h2', text: 'Haritanın Tamamı Tarayıcıda', id: 'haritayi-kim-goruyor' },
    {
      type: 'p',
      text: 'Sunucu yalnızca bir başlangıç sayısı gönderse her tarayıcı haritayı kendisi üretebilirdi. Ama bunun için herkesin rastgele sayıları tam aynı sırayla kullanması lazım. Bir tarayıcı fazladan tek bir sayı çekse ondan sonraki bütün odalar farklı çıkar. Haritayı sunucuda üretip herkese hazır göndermek bana daha az riskli geldi.',
    },
    {
      type: 'p',
      text: 'Bunun da kötü bir yanı var. Görmediğin yerler ekranda karanlık ama verisi tarayıcına çoktan gelmiş oluyor, ağ sekmesini açan biri boss odasının yerini okuyabilir. Birlikte oynanan bir oyunda kandıracağın kişi kendi takım arkadaşın olduğu için şimdilik böyle bıraktım. Oyunda artık bir düello modu da var ama tek bir arenada geçiyor, orada saklanacak bir harita yok. Bir gün oyuncuları bu zindanlarda karşı karşıya getirirsem önce burayı değiştirmem gerekecek.',
    },

    { type: 'h2', text: 'Bütün Odalara Gidilebiliyor mu?', id: 'geriye-donup-bakinca' },
    {
      type: 'p',
      text: 'Harita bitince sunucu başlangıç odasından yola çıkıp yürünebilen bütün kareleri tek tek işaretliyor, suyun haritaya yayılması gibi düşünebilirsin. Listedeki bir odanın merkezi işaretlenmemişse en yakın ulaşılabilir odadan oraya yeni bir koridor açılıyor.',
    },
    {
      type: 'p',
      text: 'Bu kontrol hayalet odaları yakalayamazdı, çünkü yalnızca listedeki odalara bakıyor ve onlar listeden çoktan çıkmıştı. Her odaya yol var mı diye bakıyordum ama her zeminin bir odaya ait olup olmadığına bakmak aklıma gelmemişti.',
    },
  ],
}

export default post
