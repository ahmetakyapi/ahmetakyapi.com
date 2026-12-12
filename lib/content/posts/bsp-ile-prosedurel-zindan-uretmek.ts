import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bsp-ile-prosedurel-zindan-uretmek',
  tag: 'Oyun',
  title: 'Dungeon Mates’te Sildiğim Odanın İçindeydim',
  excerpt:
    'Bir odayı listeden sildim ama hâlâ içine yürüyebiliyordum. Dungeon Mates’te katları BSP ile üretirken haritanın çizimiyle oyun kuralları nerede ayrıldı?',
  date: '2026-08-03',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Zindanda bazen bomboş bir odaya giriyordum. Duvarları vardı, içinde yürüyebiliyordum ama ne bir canavar çıkıyor ne de bir olay tetikleniyordu. Odalar listesini açtım. Durduğum yerde oda yoktu.',
    },
    {
      type: 'p',
      text: 'Bu hatayı bulduğum oyun Dungeon Mates. Arkadaşlarımla akşam oturup bir şey kurmadan oynayalım diye yazdım. Tarayıcıda bir oda açıyor, kodu paylaşıyor ve beraber zindana iniyoruz. Her katta odaları, koridorları ve merdivenin yerini sunucu yeniden belirliyor.',
    },

    { type: 'h2', text: 'Oyunda Neler Var' },
    {
      type: 'steps',
      items: [
        {
          title: 'Sınıf seçimi',
          text: 'İlk sürümde Savaşçı, Büyücü, Okçu ve Şifacı vardı. Haydut ve Simyacı da eklenince seferden önce altı sınıf arasından seçim yapar olduk.',
        },
        {
          title: 'On katlık sefer',
          text: 'Zephara’nın derinliklerine inerken odaları temizliyor, sandıkları açıyor ve bir sonraki kata inen merdiveni arıyoruz. Son katta Kral Karanmir bekliyor.',
        },
        {
          title: 'Canavarların huyları',
          text: 'Yerde bir sandık görünce hemen yanına koşmak iyi fikir olmayabilir. Yutan, sandık kılığına girebiliyor. Bir de dümdüz koşup duvara toslayan Minotor var. Koridorun şekli böyle anlarda önem kazanıyor.',
        },
        {
          title: 'Takım',
          text: 'Tek başına da oynayabiliyorsun. Dört kişi girince harita genişliyor, odalar kalabalıklaşıyor. Birimiz öne çıkıp yolu açarken geride kalanlar küçük haritadan bizi bulabiliyor.',
        },
      ],
    },
    {
      type: 'figure',
      src: '/projects/dungeon-mates/class-select.webp',
      width: 1600,
      height: 1000,
      alt: 'Dungeon Mates’te altı kahraman sınıfı, seçilen sınıfın istatistikleri ve yetenekleri.',
      caption: 'Seferden önce sınıfımı seçerken can, saldırı, savunma ve hız değerlerini yeteneklerle birlikte görüyorum.',
    },

    { type: 'h2', text: 'Nasıl Çalışıyor' },
    {
      type: 'p',
      text: 'Arayüzü Next.js ile yazdım. Tarayıcı, oyuncunun hareketlerini Socket.IO üzerinden Node.js sunucusuna iletiyor. Sunucu katı bir kez üretiyor, ardından oyun döngüsü saniyede yirmi adım ilerliyor. Canavarların nereye gideceğine ve kimin ne kadar hasar aldığına orada karar veriyorum.',
    },
    {
      type: 'p',
      text: 'Kendi karakterimin hareketini ekranda hemen başlatıp sunucudan yanıt gelince konumunu düzeltiyorum. Kahramanları Canvas ile çiziyorum. Zemin ve canavarlar için açık lisanslı görseller de kullanıyorum. Seslerse oyunun başından beri en sevdiğim denemelerden biri. Efektleri Web Audio ile oyun sırasında üretiyorum.',
    },
    {
      type: 'figure',
      src: '/projects/dungeon-mates/gameplay.webp',
      width: 1600,
      height: 739,
      alt: 'Telefonda yatay Dungeon Mates oyun ekranında zindan, sanal yön çubuğu ve yetenek tuşları.',
      caption: 'Telefonda yön çubuğuyla hareket ediyor, yetenekleri ekrandaki tuşlarla kullanıyorum. Haritayı ve çarpışmaları yine sunucu yönetiyor.',
    },

    { type: 'h2', text: 'Haritayı Nasıl Üretiyorum' },
    {
      type: 'p',
      text: 'Haritanın iki koşulu var. Odalar üst üste binmeyecek ve her odadan merdivene ulaşılabilecek. Rastgele koordinat seçip boş yer bulana kadar denemek ilk koşulu sağlayabilir. İkincisi için odaları hangi sırayla bağlayacağımı da bilmem gerekiyor.',
    },
    {
      type: 'p',
      text: 'Bunun için ikili uzay bölümleme (BSP) kullandım. Bir dikdörtgeni ikiye, çıkan parçaları da sığdığı sürece tekrar ikiye bölüyorum. Oluşan ağacın her yaprağına bir oda yerleştiriyorum. Sonra aşağıdan yukarı çıkarken her düğümde sol ve sağ daldan birer odayı koridorla bağlıyorum. İki dal da kendi içinde bağlıysa aralarında tek bir koridor yeterli.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'server/dungeon/DungeonGenerator.ts',
      text: `if (depth > 5) return;

const canSplitH = node.height >= this.minBspSize * 2;
const canSplitV = node.width >= this.minBspSize * 2;
if (!canSplitH && !canSplitV) return;

// Uzun kenarı böl: yoksa içine oda sığmayan ince parçalar çıkıyor.
let splitHorizontally: boolean;
if (canSplitH && canSplitV) {
  splitHorizontally = node.height > node.width ? true
    : node.width > node.height ? false
    : Math.random() > 0.5;
} else {
  splitHorizontally = canSplitH;
}`,
    },
    {
      type: 'p',
      text: 'Bir parçanın en kısa kenarını, en büyük odadan dört kare uzun tuttum. Böylece iki yanda ikişer kare pay kalıyor. İki oda arasına L biçiminde, iki kare genişliğinde bir koridor açıyorum. Önce yatay mı dikey mi gideceğime yazı tura karar veriyor.',
    },

    { type: 'h2', text: 'Oyuncu Sayısı Haritayı Değiştiriyor' },
    {
      type: 'p',
      text: 'Tek başıma oynarken boş koridorlarda uzun süre yürümek sıkıcıydı. Dört kişi girdiğimizdeyse dar bir odada kimin nerede durduğunu seçmek zorlaştı. Haritanın kenar uzunluğunu ve oda başına düşen canavar sayısını ayrı ayrı ayarladım. Aşağıdaki tablo sonradan genişlettiğim haritalardaki ayarları gösteriyor.',
    },
    {
      type: 'table',
      head: ['Oyuncu', 'Harita (kare)', 'Canavar sayısı çarpanı'],
      rows: [
        ['1', '68 × 68', '0,85'],
        ['2', '78 × 78', '1,15'],
        ['3', '88 × 88', '1,35'],
        ['4', '96 × 96', '1,55'],
      ],
    },
    {
      type: 'p',
      text: 'Bir de kat ilerledikçe artan zorluk var. Bir ara oyuncu sayısına göre ayar yapan fonksiyon, katın verdiği değerlerin üzerine yazıyordu. Dört kişilik oyunda aşağı katlara insek de canavarların gücü birinci kattakiyle aynı kalıyordu. Her ayarı tek başına denediğimde bunu fark edememiştim.',
    },

    { type: 'h2', text: 'Hiçbir Odaya Ait Olmayan Boşluklar' },
    {
      type: 'p',
      text: 'Baştaki boş odanın izini sürerken aynı haritanın iki ayrı kaydına baktım. Biri odaların listesi, öteki de üzerinde yürünebilen kareler. BSP bazen o kat için istediğimden fazla oda üretiyordu. Ben de fazla odaları listeden kesip atıyordum. Oysa tam o sırada zemin çoktan oyulmuş oluyordu.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'server/dungeon/DungeonGenerator.ts',
      text: `// Fazla odaların zemini zaten oyulmuştu; geri duvara çevir.
// Yoksa hiçbir odaya ait olmayan, canavarsız boşluklar kalıyor.
if (this.rooms.length > targetMax) {
  for (let i = targetMax; i < this.rooms.length; i++) {
    this.uncarveRoom(this.rooms[i]);
  }
  this.rooms = this.rooms.slice(0, targetMax);
}`,
    },
    {
      type: 'p',
      text: 'Düzeltmenin sırası önemli. Önce fazladan açtığım odaların zeminini tekrar duvara çeviriyorum. Ancak ondan sonra listeyi kısaltıyorum. Tersini yaparsam hangi kareleri kapatacağımı bulmak için gereken koordinatları da silmiş oluyorum.',
    },

    { type: 'h2', text: 'Haritayı Kim Görüyor' },
    {
      type: 'p',
      text: 'Sunucu katı ürettikten sonra tarayıcılara haritayı gönderiyor. İlk sürümde yalnızca rastgele sayı üretecinin başlangıç değerini paylaşmayı da düşündüm. Bunun için aynı üreteci iki tarafta da çalıştırmam, üstelik rastgele sayıları aynı sırayla tüketmem gerekiyordu. Bir tarafın fazladan attığı tek bir yazı tura bile koridorun yönünü değiştirebilirdi.',
    },
    {
      type: 'p',
      text: 'O yüzden ilk ortak seferlerde katın başında haritanın tamamını yolladım. Tarayıcı hiç görmediğim kareleri saklıyor, daha önce geçtiğim ama artık göremediğim yerleri karartıyordu.',
    },
    {
      type: 'quote',
      text: 'Sunucunun bildiği harita, oyuncunun ekranına çizilen harita ve odalar listesi. Üçünü de aynı şey sanınca bir odayı silmek beklediğimden zor oldu.',
    },

    { type: 'h2', text: 'Geriye Dönüp Bakınca' },
    {
      type: 'p',
      text: 'Bugün başlasam harita üretildikten sonra merdivenden başlayıp yürünebilen kareleri dolaşan bir kontrol yazardım. Önce bütün odalara ulaşabildim mi diye bakardım. Sonra da açıkta kalan her karenin bir odaya ya da koridora ait olduğundan emin olurdum.',
    },
    {
      type: 'p',
      text: 'İlk test tek başına o tuhaf odayı bulamazdı. Oda zaten listede yoktu.',
    },
  ],
}

export default post
