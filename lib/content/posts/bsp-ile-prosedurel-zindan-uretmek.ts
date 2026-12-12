import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bsp-ile-prosedurel-zindan-uretmek',
  tag: 'Oyun',
  title: 'Dungeon Mates’te BSP ile Zindan Üretimi',
  excerpt:
    'Zindanın her katını oyun sırasında oluşturuyorum. Sunucu önce odalara yer ayırıyor, ardından koridorları açıp başlangıç noktasından her odaya ulaşılabildiğini kontrol ediyor.',
  date: '2026-08-03',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Dungeon Mates’i arkadaşlarımla tarayıcıda oynayabilmek için geliştirdim. İçimizden biri bir oda açıp bağlantıyı paylaşıyor. Dört kişi aynı zindana girebiliyoruz. Her seferinde aynı haritayı ezberden geçmeyelim diye katları oyun sırasında üreten bir sistem yazdım.',
    },

    { type: 'h2', text: 'Oyunda neler var?' },
    {
      type: 'p',
      text: 'Hikâye modunda on kat boyunca ilerleyip son katta Kral Karanmir’le karşılaşıyoruz. Her oyuncu altı sınıftan birini seçiyor. Tek başıma oynarken ekibe üç bot daha ekleyebiliyorum.',
    },
    {
      type: 'p',
      text: 'Haritanın biçimi, aynı düşmanla nasıl mücadele edeceğimizi de değiştiriyor. Örneğin Minotor bir yöne doğru koşmaya başladığında duvara çarpana kadar yoluna devam ediyor. Geniş bir odada yana çekilecek alan var. Koridorda ise dönüşe ne kadar yakın olduğumuz önemli.',
    },
    {
      type: 'figure',
      src: '/projects/dungeon-mates/class-select.webp',
      width: 1600,
      height: 1000,
      alt: 'Dungeon Mates’te altı kahraman sınıfı ve seçilen kahramanın yetenekleri.',
      caption: 'Karakter seçiminde her sınıfın yetenekleriyle birlikte can, saldırı, savunma ve hız değerleri görünüyor.',
    },

    { type: 'h2', text: 'Oyun sunucusu ve tarayıcı', id: 'nasil-calisiyor' },
    {
      type: 'p',
      text: 'Oyunun kurallarını Node.js sunucusunda çalıştırıyorum. Tarayıcı yön tuşlarına bastığımda hareket bilgisini Socket.IO üzerinden sunucuya gönderiyor. Sunucu saniyede 20 kez konumları güncelliyor ve çarpışmaları hesaplıyor.',
    },
    {
      type: 'p',
      text: 'Yön değiştirdiğimde hareketi hemen görebilmek için aynı hesabı tarayıcıda da yapıyorum. Sunucudan gelen konum farklıysa karakteri o noktaya doğru kademeli olarak kaydırıyorum. Duvarların sınırlarını iki tarafta da aynı çarpışma fonksiyonu belirliyor.',
    },
    {
      type: 'figure',
      src: '/projects/dungeon-mates/gameplay.webp',
      width: 1600,
      height: 739,
      alt: 'Yatay telefon ekranında zindan, solda sanal yön çubuğu, sağda yetenek tuşları.',
      caption: 'Telefon ve bilgisayardan aynı oyuna katılabiliyoruz. Telefonda yön çubuğu ve yetenekler doğrudan oyun ekranında.',
    },

    { type: 'h2', text: 'Haritayı nasıl üretiyorum?' },
    {
      type: 'p',
      text: 'Oyunda mağaralar ve labirentler için farklı düzenler var. Burada klasik zindanı ele alacağım. Önce katın tamamını tek bir dikdörtgen olarak alıyorum. Dikdörtgeni iki parçaya ayırıp her parça için aynı işlemi tekrarlıyorum. Bu yöntemin adı ikili uzay bölümleme (Binary Space Partitioning, BSP).',
    },
    {
      type: 'p',
      text: 'Bölmenin nerede duracağını oda boyutuna göre belirliyorum. Tek kişilik oyunda bir odanın kenarı en fazla 16 kare. Dört kare de pay bıraktığım için bölme çizgisinin her iki yanında en az 20 kare kalması gerekiyor. Kodda bu değeri `minBspSize` olarak tanımladım. Örneğin 40 karelik bir kenarı tam ortadan bölebiliyorum, 39 karelik bir kenarı ise olduğu gibi bırakıyorum.',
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
      text: 'İki yönde de yeterli alan varsa uzun kenarı bölüyorum. Karelerde yönü rastgele seçiyorum. Derinlik sınırına geldiğimde ya da parçayı daha fazla bölemediğimde içine tek bir oda yerleştiriyorum. Böylece bir odanın alanı diğerininkiyle hiç kesişmiyor.',
    },
    {
      type: 'p',
      text: 'Odaları oluşturduktan sonra listedeki her odayı bir sonrakine bağlıyorum. İki odanın merkezleri arasında beş kare genişliğinde bir koridor açıyorum. Önce yatay, sonra dikey ilerlemekle bunun tersini yapmak arasındaki fark, koridorun nerede döneceği. Sırayı değiştirerek aynı oda düzeninden farklı yollar elde edebiliyorum.',
    },

    { type: 'h2', text: 'Oyuncu sayısı haritayı değiştiriyor' },
    {
      type: 'p',
      text: 'Tek kişilik bir oyunda odalar arasında geçen süreyi kısa tutmak istiyorum. Dört kişi aynı anda hareket ettiğinde ise daha geniş bir alana ihtiyaç var. Bu yüzden hem harita boyutunu hem de canavar sayısını oyuncu sayısına göre ayarlıyorum.',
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
      text: 'Tablodaki son sütun, o kat için hesapladığım canavar sayısına uyguladığım çarpan. Kat ilerledikçe zorluk da değiştiği için yalnızca oyuncu sayısına bakarak bir odada kaç canavar olacağını söylemek mümkün değil.',
    },

    { type: 'h2', text: 'Oda listesi ve zemin', id: 'hicbir-odaya-ait-olmayan-bosluklar' },
    {
      type: 'p',
      text: 'Bir katı iki ayrı veri yapısında tutuyorum. `rooms` her odanın koordinatlarını ve boyutlarını, `tiles` ise her bir karenin zemin mi duvar mı olduğunu gösteriyor. Canavarları yerleştirirken oda listesini, bir oyuncunun nereye yürüyebileceğini hesaplarken kareleri kullanıyorum.',
    },
    {
      type: 'p',
      text: 'BSP bazen kat için belirlediğim üst sınırdan fazla oda üretiyor. Örneğin dokuz odanın sekizini kullanacaksam son odayı listeden çıkardığımda zemini hâlâ haritada kalıyor. Oyuncuların boş bir odaya girebildiği bu durumu işlem sırasını değiştirerek düzelttim.',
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
      text: 'Önce `uncarveRoom` ile fazladan açılan odaların kapladığı kareleri yeniden duvara çeviriyorum. Bu işlem için gereken koordinatlar `rooms` içinde olduğu için listeyi en son kısaltıyorum.',
    },

    { type: 'h2', text: 'Haritayı kim görüyor?' },
    {
      type: 'p',
      text: 'Haritayı kat başına bir kez üretip odadaki oyunculara sunucudan gönderiyorum. Her tarayıcıda yeniden üretseydim aynı başlangıç değerini kullanmanın yanında rastgele sayıları da aynı sırayla tüketmem gerekecekti. Örneğin bir istemcinin koridorun dönüş yönünü seçerken yaptığı fazladan bir çağrı sonraki seçimleri değiştirebilirdi.',
    },
    {
      type: 'p',
      text: 'Tarayıcı bu ortak haritayı oyuncunun görüş alanına göre çiziyor. Henüz keşfetmediğim bölümler gizli kalıyor. Daha önce geçtiğim yerler görüş alanımdan çıktığında ise kararıyor.',
    },

    { type: 'h2', text: 'Her odaya ulaşılabildiğini kontrol etmek', id: 'geriye-donup-bakinca' },
    {
      type: 'p',
      text: 'Sunucuda başlangıç odasından itibaren yürünebilen kareleri tarıyorum. Sonra listedeki her odanın merkezinin bu kareler arasında olup olmadığına bakıyorum. Ulaşamadığım bir oda varsa onu erişebildiğim en yakın odaya yeni bir koridorla bağlıyorum.',
    },
    {
      type: 'p',
      text: 'Bu kontrolün bir sınırı var. Listeden çıkarılmış bir odanın merkezi de kontrolden çıkıyor. Bu yüzden fazladan açılan zemini oda sayısını düzenlerken temizliyorum. Haritayı oluşturduktan sonra yaptığım tarama ise kalan odalar arasındaki bağlantıları denetliyor.',
    },
  ],
}

export default post
