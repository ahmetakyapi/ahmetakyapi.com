import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bsp-ile-prosedurel-zindan-uretmek',
  tag: 'Oyun',
  title: 'Rastgele Zindan Üretirken Haritada Kalan Hayalet Odalar',
  excerpt:
    'Dungeon Mates’te bazı katlarda canavarsız, sandıksız, hiçbir odaya ait olmayan boşluklar vardı. BSP ile harita üretmeyi ve o boşlukların nereden çıktığını anlattım.',
  date: '2026-08-03',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: 'Dungeon Mates’in bazı katlarında garip bir yer vardı. Yürüyebildiğin, duvarları olan, içinde ne canavar ne sandık bulunan bir oda. Oyun oranın varlığından haberdar değildi. Haritayı üreten kod odayı silmiş, zeminini silmeyi unutmuştu.',
    },
    {
      type: 'p',
      text: 'Rastgele üretimin huyu bu. Çoğu zaman çalışıyor, bozulduğunda da ekranda hata mesajı değil tuhaf bir oda görüyorsun.',
    },

    { type: 'h2', text: 'Aynı Zindana İki Kez Girmemek', id: 'oyunda-neler-var' },
    {
      type: 'p',
      text: 'Oyunu arkadaşlarımla tarayıcıda oynayalım diye yazdım. Biri oda açıp bağlantıyı atıyor, en fazla dört kişi aynı zindana giriyor. Altı sınıf var. Hikaye modunda on kat inip sonunda Kral Karanmir’le dövüşüyoruz. Haritalar sabit olsaydı birkaç oyundan sonra herkes merdivenin yerini ezberlerdi.',
    },
    {
      type: 'p',
      text: 'Haritanın biçimi dövüşü de değiştiriyor. Minotor hücuma kalktı mı sekiz kareye kadar dümdüz koşuyor, yön değiştirmiyor. Önüne duvar çıkarsa çarpıp sersemliyor. Geniş odada yana çekilirsin. Koridordaysan dönüşe ne kadar yakın olduğun önemli.',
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
      text: 'Oyunun kuralları Node.js sunucusunda işliyor. Sunucu saniyede 20 kez konumları, çarpışmaları ve hasarı hesaplayıp Socket.IO ile herkese gönderiyor. Yalnızca bunu beklesem karakter tuşa geç tepki verirdi. Bu yüzden tarayıcı aynı hareketi hemen kendisi de hesaplıyor, sunucudan farklı bir konum gelirse karakteri oraya yumuşakça kaydırıyor. İki tarafın çarpışma hesabı ayrışınca karakter duvarda takılıyor ya da ışınlanıyor. O yüzden ikisi de aynı fonksiyonu kullanıyor.',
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
      text: 'Akla ilk gelen yöntem rastgele yerlere rastgele odalar koymak. Odalar üst üste biner. Çakışanları atarsan bu kez bazı odalara yer kalmaz.',
    },
    {
      type: 'p',
      text: 'Ben işe tersinden başlıyorum. Katın tamamını tek bir dikdörtgen sayıp ikiye bölüyorum, her parçayı yine ikiye. Bölünemeyen parçanın içine bir oda koyuyorum. Her oda kendi parçasında kaldığı için çakışma kontrolüne gerek kalmıyor. Yöntemin adı ikili uzay bölümleme (Binary Space Partitioning, BSP).',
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
      text: 'Bölmenin nerede duracağını en büyük oda belirliyor. Tek kişilik oyunda odanın kenarı en fazla 16 kare, dört kare de duvar ve koridor payı bırakıyorum. Her parçaya en az 20 kare kalmalı. 40 karelik kenar tam ortadan bölünüyor, 39 karelik kenar olduğu gibi kalıyor.',
    },
    {
      type: 'p',
      text: 'Uzun kenarı bölüyorum ki parçalar ince uzun şeritlere dönmesin. Odalar yerleşince listedeki her odayı bir sonrakine beş kare genişliğinde bir koridorla bağlıyorum. Önce yatay mı dikey mi gideceğini zar belirliyor, aynı oda düzeninden farklı yollar çıkabiliyor.',
    },

    { type: 'h2', text: 'Dört Kişiye Yetecek Yer, Tek Kişiyi Sıkmayacak Yol', id: 'oyuncu-sayisi-haritayi-degistiriyor' },
    {
      type: 'p',
      text: 'Büyük harita tek başına oynayan için dakikalarca boş koridor demek. Küçük haritada da dört kişi birbirinin üstüne biniyor. Hem harita boyutu hem canavar kalabalığı oyuncu sayısına bağlı.',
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
      text: 'Bu ayar bir hatayı da beraberinde getirdi. Kat ilerledikçe canavarların saldırısını artıran ayrı bir çarpan daha var. Oyuncu sayısına göre ölçekleyen fonksiyon, kat çarpanını eziyordu. Birlikte oynarken canavarlar onuncu katta bile birinci kattaki kadar vuruyordu. Tek kişilik oyun ise olması gerekenin iki katı sertti. Ekranda hata yoktu. Dışarıdan görülebilecek tek belirti, tek başına çok zor, birlikte çok kolay bir oyundu. Bunu oyuncunun becerisine yormak da mümkündü.',
    },

    { type: 'h2', text: 'Odayı Sildim, Zemini Kaldı', id: 'hicbir-odaya-ait-olmayan-bosluklar' },
    {
      type: 'p',
      text: 'Hayalet odaların sebebi bir katı iki ayrı yerde tutmamdı. `rooms` odaların listesi. `tiles` her karenin zemin mi duvar mı olduğu. Canavarları listeye bakarak yerleştiriyorum, nereye yürüyebileceğini karelere bakarak buluyorum.',
    },
    {
      type: 'p',
      text: 'Bölme işlemi bazen kat için istediğimden fazla oda çıkarıyor. Dokuz oda çıkmış, sekiz oda istiyorsam sonuncuyu listeden atıyordum. Ama o oda çoktan haritaya oyulmuştu. Oyunun gözünde yoktu, oyuncunun ayağının altında vardı.',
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
      text: '`uncarveRoom` fazla odaların karelerini yeniden kapatıyor. Sıra önemli: koordinatlar `rooms` içinde olduğu için önce zemini kapatıyorum, listeyi en son kısaltıyorum.',
    },

    { type: 'h2', text: 'Haritanın Tamamı Tarayıcıda', id: 'haritayi-kim-goruyor' },
    {
      type: 'p',
      text: 'Sunucu yalnızca bir başlangıç sayısı gönderse, her tarayıcı haritayı kendisi üretebilirdi. Bunun için herkesin rastgele sayıları tam aynı sırayla tüketmesi gerekir. Bir tarayıcının fazladan attığı tek zar, ondan sonraki her odayı değiştirir. Haritayı sunucuda üretip herkese hazır göndermek daha az risk.',
    },
    {
      type: 'p',
      text: 'Bunun bir bedeli var. Görmediğin yerler ekranda karanlık ama verisi tarayıcına çoktan gelmiş durumda. Ağ sekmesini açan biri boss odasının yerini okuyabilir. Birlikte oynanan bir oyunda kandıracağın kişi kendi takım arkadaşın olduğu için şimdilik böyle bıraktım. Oyunda artık bir düello modu da var ama tek bir arenada geçiyor, orada saklanacak harita yok. Oyuncuları bu zindanlarda karşı karşıya getirirsem ilk değiştireceğim yer burası.',
    },

    { type: 'h2', text: 'Bütün Odalara Gidilebiliyor mu?', id: 'geriye-donup-bakinca' },
    {
      type: 'p',
      text: 'Harita bitince sunucu başlangıç odasından suyu salıyor gibi düşün: yürünebilen bütün kareleri tek tek işaretliyor. Listedeki bir odanın merkezi işaretlenmemişse oraya en yakın ulaşılabilir odadan yeni bir koridor açılıyor.',
    },
    {
      type: 'p',
      text: 'Bu kontrol hayalet odaları yakalayamazdı. Listeden çıkmış bir odayı kimse aramıyor. Yani elimde “her odaya yol var mı” sorusunun cevabı vardı, “her zemin bir odaya mı ait” sorusunu ise hiç sormamıştım.',
    },
  ],
}

export default post
