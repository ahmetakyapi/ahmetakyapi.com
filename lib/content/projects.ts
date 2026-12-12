import type { Project } from './types'

export const projects: Project[] = [
  {
    category: 'Finansal Takip',
    title: 'Açılış Zili',
    slug: 'acilis-zili',
    group: 'platform',
    description:
      'ABD borsalarını Türkiye saatiyle izlemek isteyenler için hazırladığım Türkçe piyasa rehberi. Bir şirketin sayfasında fiyat hareketlerini, son bilançosunu ve yaklaşan açıklamaları yan yana görebilirsin. Takip listene eklediğin şirketlerin bilanço tarihleri kişisel takvimine de yansır.',
    detail:
      'New York’ta seans hep aynı saatte başlar. Türkiye’deyse açılış saati yıl içinde değişir. Bu yüzden tatilleri, erken kapanışları ve yaz saati geçişlerini New York takvimine göre hesaplayıp İstanbul saatine çeviriyorum. Her verinin yanında kaynağını ve ne zaman güncellendiğini gösteriyorum.',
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
      'Gezgin’in yarım kalan defterini tamamlamak için 105 şehri dolaştığın bir platform oyunu. Nevşehir’de bir balonun sepetine biniyor, Mardin’de damdan dama atlıyor, Gaziantep’te bakırcı tokmaklarının arasından geçiyorsun. Türkiye’nin 81 ilinden sonra Avrupa, Amerika ve Asya defterlerinde 24 şehir daha var.',
    detail:
      'Her şehirde bulduğun üç hatıra, o yere özgü birer bilgi kartı açıyor. İstersen sokaklarda oyalanıp şehir sakinleriyle konuşabilir, istersen bir arkadaşınla aynı ekranda yarışabilirsin. Oyunun fizik motorunu TypeScript ile yazdım. El boyaması görünümlü manzaraların üzerine karakterleri ve hareketli parçaları Canvas ile çiziyorum.',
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
    category: 'Klinik SaaS',
    title: 'Mimio',
    slug: 'mimio',
    group: 'platform',
    description:
      'Ergoterapistlerin haftalık programlarını hazırlayıp seansları kaydedebildikleri bir çalışma alanı. Terapist, danışanın dosyasından yedi oyundan birini açabiliyor. Oyun sonuçları aynı dosyada biriktiği için bir sonraki görüşmede önceki seanslara dönmek kolaylaşıyor.',
    detail:
      'Seans notlarını iki biçimde tutmak mümkün. Terapist isterse serbestçe yazıyor, isterse gözlemlerini, değerlendirmesini ve bir sonraki adımı SOAP formatında ayrı ayrı kaydediyor. İlerleme raporunda oyun sonuçlarıyla bu notları birlikte inceleyebiliyor.',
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
    category: 'Fan Platformu',
    title: 'One Piece Hub',
    slug: 'onepiece-hub',
    group: 'platform',
    description:
      'One Piece izlerken hikâyenin ilerisini öğrenmeden başvurabileceğin Türkçe bir rehber. İzlediğin bölümü işaretlediğinde karakterler, karşılaşmalar ve ilişkiler kaldığın yere göre görünür. Ana hikâyeyi takip etmek istersen ek bölümleri atlayabilirsin.',
    detail:
      'Bir karakterin ileride kiminle karşılaşacağını bilmek bile bazen bütün sürprizi kaçırır. Bu yüzden ilerideki olaylara ait kartları bulanıklaştırdım. Merak ettiğin bir kartı açtığında geri kalanlar kapalı kalıyor.',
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
      'Her sabah saat 09.00’da üç yeni Türkçe kare bulmaca yayımlayan bir kelime oyunu. Altıya altı küçük bir kareyle başlayabilir, kahve molasında orta boy bulmacayı çözebilir ya da doğrudan günün en zor sorularına geçebilirsin. Kaçırdığın günler arşivde seni bekler.',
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
      'Arkadaşlarınla bir lig kurup kendi takımını yönettiğin Türkçe futbol menajerlik oyunu. İki ligde 36 kulüp var. Kadronu kuruyor, transfer yapıyor, taktiğini belirliyorsun. Maçlar her akşam ligin seçtiği saatte başlıyor. Canlı anlatımdan pozisyonları dakika dakika takip edebiliyorsun.',
    detail:
      'Bir maçı yeniden hesaplarken aynı koşullarda aynı sonucun çıkması gerekiyor. Maç motorunun kullandığı rastgele sayı dizisini bu yüzden fikstürdeki maç kimliğinden üretiyorum. Bir pozisyonu incelerken o maçı baştan sona yeniden oynatabiliyorum.',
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
      'Bir harfle kaçırdığın cevabı sohbette herkes görse kelimeyi bir başkası hemen bulurdu. Sunucu bu yüzden yakın tahminleri yalnızca yazan kişiye gösteriyor. Çizim yapan kişi dışında kimseye cevabı göndermiyor.',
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
      'Tek başına ya da dört kişilik bir ekiple oynayabileceğin, her seferinde haritası değişen bir zindan oyunu. Altı sınıftan birini seçip Zephara’nın on katına iniyorsun. Yol boyunca tılsımlar topluyor, gizli odalar buluyor ve ekibinle birlikte dokuz bölüm sonu düşmanıyla karşılaşıyorsun.',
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
