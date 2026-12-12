import type { Project } from './types'

export const projects: Project[] = [
  {
    category: 'Finansal Takip',
    title: 'Açılış Zili',
    slug: 'acilis-zili',
    group: 'platform',
    description:
      'ABD borsalarını Türkiye saatiyle izlemek isteyenler için hazırladığım Türkçe piyasa rehberi. Şirket sayfasında fiyat grafiğini, son bilançoyu ve yaklaşan açıklamaları bir arada görebilirsin. Takip listene eklediğin şirketlerin bilanço tarihleri kişisel takvimine de yansır.',
    detail:
      'New York’ta seans hep aynı saatte başlar. Türkiye’deyse açılış saati yıl içinde değişir. Bu yüzden tatilleri, erken kapanışları ve yaz saati geçişlerini New York takvimine göre hesaplayıp İstanbul saatine çeviriyorum. Fiyatların hangi kaynaktan geldiğini ve ne zaman güncellendiğini de gösteriyorum.',
    tags: ['Next.js 16', 'React 19', 'Tailwind v4', 'Drizzle', 'Neon', 'next-auth v5'],
    link: 'https://aciliszili.com',
    explore: [
      { title: 'Bilanço Takvimi', path: '/bilancolar' },
      { title: 'Piyasalar', path: '/piyasalar' },
      { title: 'Tanıtım Filmi', path: '/hakkinda#film' },
    ],
    github: 'https://github.com/ahmetakyapi/acilis-zili',
    accent: '#0d74c4',
    tint: '#0d74c4',
    badge: 'Canlı',
    featured: true,
    postSlug: 'acilis-zili-nasil-yapildi',
    stats: [
      { value: '61', label: 'Veri tablosu' },
      { value: '14', label: 'Veri kaynağı' },
      { value: '2', label: 'Dil' },
    ],
  },
  {
    category: 'Platform Oyunu',
    title: 'Sek-Sek',
    slug: 'sek-sek',
    group: 'oyun',
    description:
      'Gezgin’in yarım kalan defterini tamamlamak için 105 şehri dolaştığın bir platform oyunu. Nevşehir’de bir balonun sepetine biniyor, Mardin’de damdan dama atlıyor, Gaziantep’te bakırcı tokmaklarının arasından geçiyorsun. Türkiye’nin 81 ilinin yanı sıra Avrupa, Amerika ve Asya defterlerinde 24 şehir daha var.',
    detail:
      'Her şehirde üç hatıra gizli. Bulduğun her hatıra o şehirle ilgili bir bilgi kartı açıyor. Hikâye Gezisi’nde şehir sakinleriyle sohbet edebilir, Düello’da ise bir arkadaşınla bölünmüş ekranda yarışabilirsin. Oyunun fizik motorunu TypeScript ile yazdım. Karakterleri ve hareketli nesneleri her şehre özgü bir manzaranın üzerine Canvas ile çiziyorum.',
    tags: ['TypeScript', 'Canvas', 'Next.js 16', 'React 19', 'Capacitor', 'Drizzle', 'Neon', 'Vitest'],
    link: 'https://sek-sek.vercel.app',
    github: 'https://github.com/ahmetakyapi/sek-sek',
    accent: '#da733a',
    tint: '#c5652e',
    badge: 'Canlı',
    featured: true,
    postSlug: 'sek-sek-sehirleri-oyuna-cevirmek',
    stats: [
      { value: '105', label: 'Şehir' },
      { value: '315', label: 'Hatıra' },
      { value: '7', label: 'Yolcu' },
    ],
  },
  {
    category: 'macOS Aracı',
    title: 'Nimbstia',
    slug: 'nimbstia',
    group: 'arac',
    description:
      'Mac’te pano geçmişine, ekran kayıtlarına ve pencere düzenlerine kısayollarla ulaşmak için geliştirdiğim araç seti. Bir saat önce kopyaladığın kodu bulabilir, son iki pencereyi yan yana getirebilir ya da üzerinde çalıştığın projeyi doğrudan editörde açabilirsin.',
    detail:
      'Bir hatayı tarif ederken ekranın ilgili kısmını seçip okla işaretliyorum. Görüntüde bir isim varsa onu da bulanıklaştırıyorum. Nimbstia’da bunların hepsini görüntüyü kaydetmeden yapabiliyorum. Hammerspoon üzerinde çalışan panelleri Lua ve JavaScript ile yazdım. Pano geçmişi Mac’te saklanıyor.',
    tags: ['macOS', 'Hammerspoon', 'Lua', 'JavaScript', 'HTML', 'CSS'],
    link: 'https://github.com/ahmetakyapi/Nimbstia',
    github: 'https://github.com/ahmetakyapi/Nimbstia',
    explore: [
      { title: 'Türkçe Kullanım Kılavuzu', path: '/ahmetakyapi/Nimbstia/blob/main/README.tr.md' },
      { title: 'Klavye Kısayolları', path: '#all-shortcuts' },
    ],
    accent: '#2563eb',
    badge: 'GitHub',
    featured: false,
  },
  {
    category: 'Eğitim',
    title: 'Ehliyet Kampı',
    slug: 'ehliyet-kampi',
    group: 'arac',
    description:
      'Ehliyet sınavına önceki yıllarda çıkmış sorularla hazırlanabileceğin bir uygulama. Deneme sınavında 50 soru için 45 dakikan var. Kısa bir molada pratik yapmak istersen rastgele seçilen 20 soruyla başlayabilirsin.',
    detail:
      'Deneme sınavında cevaplar süre bitince ya da sınavı tamamlayınca açılıyor. Pratik yaparken ise her cevabın ardından açıklamayı hemen okuyabiliyorsun. Yanlış yaptığın sorular ayrı bir listede birikiyor. Böylece bir sonraki çalışmaya nereden başlayacağını görebiliyorsun.',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind v4', 'Neon'],
    link: 'https://ehliyet-kampi.vercel.app',
    explore: [
      { title: 'Deneme Sınavları', path: '/deneme' },
      { title: 'Konu Özetleri', path: '/konular' },
      { title: 'Rastgele Sorular', path: '/rastgele' },
    ],
    accent: '#214dba',
    badge: 'Canlı',
    featured: false,
  },
  {
    category: 'Klinik Yazılım',
    title: 'Mimio',
    slug: 'mimio',
    group: 'platform',
    description:
      'Ergoterapistlerin haftalık programlarını hazırlayıp seansları kaydedebildikleri bir çalışma alanı. Terapist, danışanın dosyasından yedi oyundan birini açabiliyor. Oyun sonuçları aynı dosyada biriktiği için bir sonraki görüşmede önceki seanslara dönmek kolaylaşıyor.',
    detail:
      'Terapist seans notlarını serbestçe yazabiliyor ya da danışanın anlattıklarını, kendi gözlemlerini, değerlendirmesini ve planını SOAP formatında ayrı ayrı kaydedebiliyor. O gün oynanan oyunun sonucu da seans notuna bağlanıyor. Böylece terapist bir puanı yorumlarken o seansta neler olduğunu da hatırlayabiliyor.',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind v4', 'Neon', 'Framer Motion'],
    link: 'https://mimios.vercel.app',
    explore: [
      { title: 'Platform Turu', path: '/#walkthrough' },
      { title: 'Oyunlar', path: '/#games' },
    ],
    github: 'https://github.com/ahmetakyapi/Mimio',
    accent: '#2b62f5',
    tint: '#2b62f5',
    badge: 'Canlı',
    featured: false,
    postSlug: 'bilmedigim-meslege-arac-yazmak',
  },
  {
    category: 'Anime Rehberi',
    title: 'One Piece Hub',
    slug: 'onepiece-hub',
    group: 'platform',
    description:
      'One Piece bölümlerini takip edebileceğin, karakterlere ve hikâyedeki önemli olaylara göz atabileceğin Türkçe bir rehber. Hikâyenin hangi kısmında olduğunu seçerek ileride yaşanacak olayların bir bölümünü gizleyebilirsin.',
    detail:
      'Bazen bir karşılaşmanın başlığı bile sürprizi kaçırmaya yetiyor. Bu yüzden henüz izlemediğin kısımlara ait bilgileri korumalı kartlarda bulanık gösteriyorum. Merak ettiğin kartı tek başına açabiliyorsun.',
    tags: ['Next.js 14', 'TypeScript', 'Drizzle', 'Neon', 'JWT'],
    link: 'https://onepiece-hub.vercel.app',
    explore: [
      { title: 'Karakterler', path: '/characters' },
      { title: 'Hikâye Akışları', path: '/arcs' },
    ],
    github: 'https://github.com/ahmetakyapi/onepiece-hub',
    accent: '#ef4444',
    tint: '#c8902e',
    badge: 'Canlı',
    featured: false,
    postSlug: 'spoiler-vermeyen-wiki',
  },
  {
    category: 'Günlük Oyun',
    title: 'Harfiyen',
    slug: 'harfiyen',
    group: 'oyun',
    description:
      'Her sabah saat 09.00’da üç yeni Türkçe kare bulmaca yayımlayan bir kelime oyunu. Altı satır ve altı sütundan oluşan küçük bulmacayla başlayabilir, kahve molasında orta boy bulmacayı çözebilir ya da doğrudan günün en zor sorularına geçebilirsin. Kaçırdığın günler arşivde seni bekler.',
    detail:
      'Süreyi sunucu tutuyor ve cevaplar da orada kalıyor. Böylece sıralamaya giren herkes aynı saatle yarışıyor. Bir bulmacayı bitirdiğinde süreni ve günlük serini birlikte görüyorsun.',
    tags: ['Next.js', 'TypeScript', 'Drizzle', 'Neon', 'Vitest'],
    link: 'https://harfiyen.vercel.app',
    explore: [
      { title: 'Nasıl Oynanır?', path: '/how-to-play' },
      { title: 'Bulmaca Arşivi', path: '/archive' },
      { title: 'Sıralama', path: '/leaderboard' },
    ],
    github: 'https://github.com/ahmetakyapi/harfiyen',
    accent: '#f59e0b',
    badge: 'Canlı',
    featured: false,
  },
  {
    category: 'Çok Oyunculu Oyun',
    title: 'ElevenForge',
    slug: 'elevenforge',
    group: 'oyun',
    description:
      'Arkadaşlarınla bir lig kurup kendi takımını yönettiğin Türkçe futbol menajerlik oyunu. İki ligdeki 36 kulüpten birini seçiyor, transfer yapıyor ve maç öncesi taktiğini belirliyorsun. Maçlar her akşam ligin seçtiği saatte başlıyor. Canlı anlatımdan pozisyonları dakika dakika takip edebiliyorsun.',
    detail:
      'Bir maçın 83. dakikasındaki golü incelemek için o maçı aynı pozisyonlarla yeniden oynatabilmem gerekiyor. Bu yüzden maç motorundaki rastgele sayı dizisinin başlangıç değerini her maçın fikstürdeki kimliğinden alıyorum.',
    tags: ['Next.js 16', 'React 19', 'Drizzle', 'TypeScript', 'Cron'],
    link: 'https://elevenforge.vercel.app',
    explore: [
      { title: 'Canlı Maç', path: '/#canli-mac' },
      { title: 'Lig Gazetesi', path: '/#gazete' },
    ],
    github: 'https://github.com/ahmetakyapi/elevenforge',
    accent: '#22c55e',
    tint: '#16a34a',
    badge: 'Canlı',
    featured: false,
  },
  {
    category: 'Üretkenlik',
    title: 'DigyNotes',
    slug: 'digynotes',
    group: 'arac',
    description:
      'Filmlerden, kitaplardan, oyunlardan ve yolculuklardan aklında kalanları yazabileceğin kişisel bir arşiv. Bir diziye puan verebilir, bir şehir için gezi notları tutabilir, farklı türden kayıtları aynı koleksiyonda buluşturabilirsin. Takip ettiğin kişilerin son notları da akışına gelir.',
    detail:
      'Bir film eklerken adını yazman yeterli. Uygulama önce Türkçe sonuçları arıyor, ardından afişi, yılı ve yönetmeni getiriyor. Filmler ve diziler için TMDB’yi, oyunlar için RAWG’yi, kitaplar için Open Library’yi, yerler için OpenStreetMap’i kullanıyorum.',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'Neon', 'NextAuth', 'Tailwind CSS'],
    link: 'https://digy-notes.vercel.app',
    explore: [
      { title: 'Arşivler', path: '/#arsivler' },
      { title: 'Vitrin', path: '/#vitrin' },
    ],
    github: 'https://github.com/ahmetakyapi/DigyNotes',
    accent: '#b9a8ff',
    /* Arayüz mürekkep siyahı + lavanta (9 Ekim 2026 yeniden tasarımı);
       zemin tonu açık temadaki mor vurgu. */
    tint: '#5b42d6',
    badge: 'Canlı',
    featured: true,
  },
  {
    category: 'Çok Oyunculu Oyun',
    title: 'Karalama',
    slug: 'karalama',
    group: 'oyun',
    onlyDark: true,
    description:
      'Bir arkadaşının çizdiği kelimeyi süre dolmadan bulmaya çalıştığın çok oyunculu bir oyun. Oda bağlantısını paylaşman yeterli. Her turda bir kişi çiziyor, diğerleri tahminlerini yazıyor. Kelimeyi erken bulan daha çok puan kazanıyor. İstersen kendi kelimelerini ekleyebilir veya odaya bir bot çağırabilirsin.',
    detail:
      'Doğru kelimeyi tek harfle kaçırdığında tahminini gören biri kolayca puanı kapabilir. Sunucu bu yüzden yakın tahminleri yalnızca yazan kişiye gösteriyor. Tur başında kelimeyi yalnızca çizecek kişiye gönderiyor.',
    tags: ['Next.js 16', 'Socket.io', 'Node.js', 'React 19', 'Zustand', 'TypeScript', 'Monorepo'],
    link: 'https://karalama.vercel.app',
    explore: [
      { title: 'Nasıl Oynanır?', path: '/#nasil' },
      { title: 'Oyun Özellikleri', path: '/#ozellikler' },
    ],
    github: 'https://github.com/ahmetakyapi/karalama',
    accent: '#22d3ee',
    badge: 'Canlı',
    featured: false,
    postSlug: 'socket-io-ile-oda-tabanli-multiplayer',
  },
  {
    category: 'Çok Oyunculu Oyun',
    title: 'Dungeon Mates',
    slug: 'dungeon-mates',
    group: 'oyun',
    onlyDark: true,
    description:
      'Tek başına ya da en fazla üç arkadaşınla oynayabileceğin, her seferinde haritası değişen bir zindan oyunu. Altı sınıftan birini seçip Zephara’nın on katına iniyorsun. Yol boyunca tılsımlar topluyor, gizli odalar buluyor ve ekibinle birlikte dokuz bölüm sonu düşmanıyla karşılaşıyorsun.',
    detail:
      'Sunucu, dövüşün durumunu saniyede yirmi kez hesaplıyor. Tarayıcı ise sen tuşa basar basmaz kahramanını hareket ettiriyor. Sunucudan yeni bilgiler geldiğinde konumları eşleştiriyor. Aynı odada oynayan dört kişi böylece tek bir dövüşü paylaşıyor.',
    tags: ['Next.js 16', 'Socket.io', 'Node.js', 'React 19', 'Canvas', 'Web Audio', 'TypeScript'],
    link: 'https://dungeon-mates.vercel.app',
    explore: [
      { title: 'Sınıflar', path: '/#siniflar' },
      { title: 'Zindan Katları', path: '/#katlar' },
      { title: 'Oyun Modları', path: '/#modlar' },
    ],
    github: 'https://github.com/ahmetakyapi/dungeon-mates',
    accent: '#fb923c',
    badge: 'Canlı',
    featured: false,
    postSlug: 'bsp-ile-prosedurel-zindan-uretmek',
  },
  {
    category: 'Klinik Panel',
    title: 'Derinay',
    slug: 'derinay',
    group: 'platform',
    description:
      'Psikologların randevularını, seans notlarını ve ödemelerini takip edebildiği bir klinik yönetim paneli. Ajandadaki bir randevudan danışanın dosyasına geçebilir, önceki notlarına göz atabilir ve görüşmenin ardından tahsilatı kaydedebilirsin.',
    detail:
      'Seans defteriyle finans kayıtları aynı randevuya bağlı. Bir görüşmenin ödemesini, serbest meslek makbuzunu ve vergi kalemlerini kontrol etmek için farklı listelerde aynı ismi tekrar tekrar aramak gerekmiyor.',
    tags: ['Next.js 16', 'React 19', 'Drizzle', 'Neon', 'Recharts', 'next-auth v5'],
    link: 'https://derinay.vercel.app',
    explore: [
      { title: 'Seans Defteri', path: '/#defter' },
      { title: 'Finans', path: '/#finans' },
    ],
    github: 'https://github.com/ahmetakyapi/derinay',
    accent: '#0ea5e9',
    tint: '#2f7a6d',
    badge: 'Canlı',
    featured: false,
  },
  {
    category: 'Finans',
    title: 'Keşke Alsaydım',
    slug: 'keskealsaydim',
    group: 'arac',
    description:
      'Aynı tarihte iki farklı hisseye eşit tutarda yatırım yapsaydın bugün ne olurdu? Başlangıç tutarını ve tarih aralığını seçtiğinde iki yatırımın günlük değeri aynı grafikte görünür. Getirileri, dalgalanmaları ve en sert düşüşleri karşılaştırabilir, sonucu bir bağlantıyla paylaşabilirsin.',
    detail:
      'Dövizle işlem gören hisselerde her işlem gününün fiyatını o günün kuruyla liraya çeviriyorum. Böylece grafikte hem hissenin kendi hareketini hem de kur değişiminin toplam değere etkisini görebiliyorsun.',
    tags: ['React 18', 'TypeScript', 'Go', 'Neon', 'Redis', 'TanStack Query'],
    link: 'https://keskealsaydim.vercel.app',
    github: 'https://github.com/ahmetakyapi/keskealsaydim',
    accent: '#14b8a6',
    badge: 'Canlı',
    featured: false,
  },
  {
    category: 'Geliştirici Aracı',
    title: 'dev-starter',
    slug: 'dev-starter',
    group: 'arac',
    description:
      'Yeni bir ürüne başlarken kullandığım Next.js şablonları ve arayüz bileşenleri. Katalogda bir butonun farklı durumlarını inceleyebilir, aynı bileşenin Pusula adlı örnek uygulamanın takviminde veya gelen kutusunda nasıl çalıştığını görebilirsin.',
    detail:
      'Tema ile bileşenleri ayrı paketlerde tutuyorum. Bu sayede on renk paletinden birini değiştirdiğimde tablolardan grafiklere kadar bütün ekranlar aynı kuralları izliyor. Bir bileşeni tek başına kopyalamak da kitaplığın tamamını paket olarak kurmak da mümkün.',
    tags: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'React 19', 'Motion', 'Claude Code'],
    link: 'https://dev-starter-storybook.vercel.app',
    explore: [
      { title: 'Pusula Demosu', path: '/demo' },
      { title: 'Bileşen Kataloğu', path: '/showcase' },
    ],
    github: 'https://github.com/ahmetakyapi/dev-starter',
    accent: '#6366f1',
    badge: 'Canlı',
    featured: false,
  },
  {
    category: 'Yardımcı Araç',
    title: 'Ramazan Vakitleri',
    slug: 'ramazan-vakitleri',
    group: 'arac',
    description:
      'Türkiye’nin 81 ilinde ve ilçelerinde sahura ve iftara ne kadar kaldığını gösteren bir uygulama. Bulunduğun ilçeyi seçtiğinde günün altı namaz vaktini ve bir sonraki vakte kalan süreyi görebilirsin. İstersen imsak ve iftardan on beş dakika önce hatırlatma alabilirsin.',
    detail:
      'Zayıf bir bağlantıda bile vakitleri hemen göstermek için son alınan listeyi cihazda saklıyorum. Uygulama açıldığında önce bu listeyi gösteriyor, ardından güncel saatleri kontrol ediyor.',
    tags: ['React 18', 'Vite', 'JavaScript', 'Service Worker'],
    link: 'https://ramazan-vakitleri.vercel.app',
    github: 'https://github.com/ahmetakyapi/ramazan-vakitleri',
    accent: '#f59e0b',
    badge: 'Canlı',
    featured: false,
  },
  {
    category: 'Portfolyo',
    title: 'ahmetakyapi.com',
    slug: 'ahmetakyapi-com',
    group: 'platform',
    description:
      'Geliştirdiğim ürünleri ve tasarım kararlarımı anlattığım kişisel sitem. Bir projeyi ekran görüntüleriyle inceleyebilir, kullandığım teknolojilere göre başka işler bulabilir ya da doğrudan o projeyi anlatan yazıya geçebilirsin.',
    detail:
      'Projeler ve yazılar aynı kaynaktan besleniyor. Yeni bir oyun eklediğimde arşiv, arama sonuçları ve paylaşım kartları birlikte güncelleniyor. Ana sayfadaki küreyi Canvas ile çizdim. Hareketi azaltmayı tercih edenler de küreyi klavyeyle gezebiliyor.',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'View Transitions', 'Satori OG'],
    link: 'https://www.ahmetakyapi.com',
    github: 'https://github.com/ahmetakyapi/ahmetakyapi.com',
    accent: '#8b5cf6',
    badge: 'Canlı',
    featured: false,
    postSlug: 'ahmetakyapi-com-nasil-yapildi',
  },
]

/** Proje detayı ve OG görseli için; bilinmeyen slug `undefined`. */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
