import type { Project } from './types'

export const projects: Project[] = [
  {
    category: 'Finansal Takip',
    title: 'Açılış Zili',
    slug: 'acilis-zili',
    group: 'platform',
    description:
      'ABD borsalarını Türkiye saatiyle takip etmek için yaptığım Türkçe piyasa sitesi. Seansın kaçta açılacağını, bugün hangi şirketlerin bilanço açıklayacağını ve ünlü yatırımcıların son çeyrekte ne aldığını buradan görebiliyorsun. Her işlem günü bülten, Mercek yazıları ve teknik analizler de yayımlanıyor.',
    detail:
      'Seans New York’ta hep 09.30’da açılıyor ama bu bizde yazın 16.30’a, kışın 17.30’a geliyor. Tatilleri, erken kapanışları ve yaz saatini New York takvimine göre hesaplayıp Türkiye saatine çeviriyorum. Fiyatların yanında kaynağı ve işlem saati yazıyor, bulamadığım bir veri varsa o alanı boş bırakıyorum.',
    tags: ['Next.js 16', 'React 19', 'Tailwind v4', 'Drizzle', 'PostgreSQL', 'next-auth v5'],
    link: 'https://aciliszili.com',
    explore: [
      { title: 'Bilanço Takvimi', path: '/bilancolar' },
      { title: 'Ünlü Yatırımcılar', path: '/yatirimcilar' },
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
      'Türkiye’nin 81 ilinden başlayıp Tokyo’ya, La Paz’a kadar giden 146 şehirlik bir platform oyunu. Duvarlardan sekerek şehrin meydanına ulaşıyor, bekçiyi yeniyor, yol üstündeki hatıraları defterine ekliyorsun. Tek başına ya da aynı ekranda iki kişi oynanıyor. İstersen kendi bölümünü çizip başkalarına da oynatabilirsin.',
    detail:
      'Haritaları düz metin olarak yazıyorum, fizik motorunu da TypeScript ile kendim yazdım. Bir şeyi değiştirdikten sonra 146 şehri elle oynayamadığım için bu işi bir bot yapıyor. Oyunun kendi fiziğiyle zıplayıp çıkışa ve bütün hatıralara ulaşılıp ulaşılamadığına bakıyor.',
    tags: ['TypeScript', 'Canvas', 'Next.js 16', 'React 19', 'Capacitor', 'Drizzle', 'Neon', 'Vitest'],
    link: 'https://sek-sek.vercel.app',
    explore: [
      { title: 'Bölüm Düzenleyici', path: '/duzenle' },
      { title: 'Topluluk Haritaları', path: '/haritalar' },
      { title: 'Sıralama', path: '/siralama' },
    ],
    github: 'https://github.com/ahmetakyapi/sek-sek',
    accent: '#da733a',
    tint: '#c5652e',
    badge: 'Canlı',
    featured: true,
    postSlug: 'sek-sek-sehirleri-oyuna-cevirmek',
    stats: [
      { value: '146', label: 'Şehir' },
      { value: '438', label: 'Hatıra' },
      { value: '7', label: 'Yolcu' },
    ],
  },
  {
    category: 'macOS Aracı',
    title: 'Nimbstia',
    slug: 'nimbstia',
    group: 'arac',
    description:
      'Mac’in menü çubuğunda duran beş küçük araç. Pano geçmişi, ekran yakalama, pencere düzeni, proje açıcı ve video indirici var. Bir saat önce kopyaladığın kodu bulabiliyor, son iki pencereyi yan yana getirebiliyor, projeni editörde açabiliyorsun. Ücretsiz ve açık kaynak.',
    detail:
      'Birine bir hatayı anlatırken ekranın o kısmını seçip okla işaretliyor, görünen isimleri bulanıklaştırıyorum, üstelik görüntüyü önce kaydetmem gerekmiyor. Paneller Hammerspoon üzerinde Lua ve JavaScript ile çalışıyor, pano geçmişi Mac’inden çıkmıyor. Arayüz Türkçe ve İngilizce.',
    tags: ['macOS', 'Hammerspoon', 'Lua', 'JavaScript', 'HTML', 'CSS'],
    link: 'https://github.com/ahmetakyapi/Nimbstia',
    github: 'https://github.com/ahmetakyapi/Nimbstia',
    explore: [
      { title: 'Türkçe Kullanım Kılavuzu', path: '/ahmetakyapi/Nimbstia/blob/main/README.tr.md' },
      { title: 'Klavye Kısayolları', path: '/ahmetakyapi/Nimbstia/blob/main/README.tr.md#keys' },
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
      'Ehliyet sınavına önceki yıllarda çıkmış 890 soruyla hazırlanabileceğin bir uygulama. Denemede gerçek sınavdaki gibi 50 soru ve 45 dakika var. Otobüste beş dakikan varsa rastgele 20 soru da çözebilirsin.',
    detail:
      'Deneme sınavında cevaplar süre bitince ya da sınavı tamamlayınca açılıyor. Pratik yaparken ise her cevaptan sonra açıklamasını hemen okuyabiliyorsun. Yanlış yaptığın sorular ayrı bir listede birikiyor, bir sonraki sefer oradan devam edebilirsin.',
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
      'Ergoterapistlerin haftalık programlarını hazırlayıp seanslarını kaydedebildikleri bir çalışma alanı. Terapist yedi oyundan birini danışanın dosyasından açıyor, oyunun sonucu da yine o dosyaya kaydediliyor. Puanları deftere elle yazmaya gerek kalmıyor.',
    detail:
      'Başladığımda bu mesleği bilmiyordum. İlk sürümde seans notu tek bir kutuydu, altı gün sonra ergoterapistlerin kullandığı SOAP biçimini ekledim. Artık danışanın anlattığı, terapistin gördüğü, değerlendirme ve plan ayrı ayrı yazılıyor. Oyunun puanı da o günün notuna bağlı duruyor.',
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
      'Bölümleri, karakterleri ve büyük dövüşleri Türkçe anlatan bir One Piece rehberi. Nerede kaldığını seçtiğinde listede sonrasına ait hikayeler bulanıklaşıyor. Merak ettiğin bir kart olursa yalnızca onu açabiliyorsun.',
    detail:
      'Spoiler koruması yayına çıktıktan sonra dört ay boyunca sayfa yenilenmeden çalışmadı. Düğme korumanın açık olduğunu söylüyordu ama kartlar okunuyordu. Sebebi aynı React hook’unun 37 ayrı kopyasıydı, nasıl olduğunu yazıda anlattım.',
    tags: ['Next.js 16', 'TypeScript', 'Drizzle', 'Neon', 'JWT'],
    link: 'https://onepiece-hub.vercel.app',
    explore: [
      { title: 'Karakterler', path: '/characters' },
      { title: 'Hikaye Akışları', path: '/arcs' },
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
      'Her sabah 09.00’da üç yeni Türkçe kare bulmaca açılıyor. 6×6 kısa bir molada biter, 8×8 biraz daha uzun sürer, vaktin varsa 10×10’u da çözersin. Herkes aynı gün aynı bulmacayı çözüyor, kaçırdığın günler de arşivde duruyor.',
    detail:
      'Süreyi sunucu tutuyor, cevaplar da sunucuda kalıyor. Yani sayfanın kaynağına bakarak çözümü bulamıyorsun, bilgisayarının saatini geri alarak da sıralamada öne geçemiyorsun.',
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
      'Arkadaşlarınla bir lig kurup kendi takımını yönettiğin Türkçe futbol menajerlik oyunu. İki ligdeki 36 kulüpten birini seçiyor, transfer yapıyor ve maç öncesi taktiğini belirliyorsun. Maçlar her akşam kendiliğinden oynanıyor, canlı anlatımdan pozisyonları dakika dakika takip edebiliyorsun.',
    detail:
      'Maçlarda rastgelelik var ama her maç aynı şekilde yeniden oynatılabiliyor, çünkü rastgele sayı dizisi maçın fikstürdeki kimliğiyle başlıyor. Biri 83. dakikadaki gole itiraz ederse maçı aynı pozisyonlarla yeniden çalıştırıp bakabiliyorum.',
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
      'İzlediğin filmleri, okuduğun kitapları, oynadığın oyunları ve gezdiğin yerleri not alabileceğin kişisel bir arşiv. Bir diziye puan verebilir, bir şehir için gezi notları tutabilir, hepsini aynı koleksiyonda toplayabilirsin. Takip ettiğin kişilerin son notları da akışına düşüyor.',
    detail:
      'Bir film eklerken adını yazman yeterli. Uygulama önce Türkçe sonuçlara bakıyor, afişini, yılını ve yönetmenini kendisi getiriyor. Filmler ve diziler için TMDB’yi, oyunlar için RAWG’yi, kitaplar için Open Library’yi, yerler için OpenStreetMap’i kullanıyorum.',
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
      '“Bisiklet” yerine “bisklet” yazarsan mesajın sohbete düşmüyor, yoksa cevabı herkese vermiş olurdun. Sunucu yalnızca sana çok yaklaştığını söylüyor. Tur bitene kadar kelimeyi çizen kişiden başkası göremiyor.',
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
      'Dövüşü sunucu saniyede yirmi kez hesaplıyor, tarayıcı da onu beklemeden kahramanını hareket ettiriyor. Her zindanın haritası baştan üretiliyor. Bir dönem sildiğim odaların zemini haritada kalıyordu, bunu nasıl çözdüğümü yazıda anlattım.',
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
      'Seanslar, notlar, ödemeler ve serbest meslek makbuzları aynı danışan kaydına bağlı. Kimin neyi ödediğini görmek için aynı ismi farklı listelerde tekrar tekrar aramıyorsun.',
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
      'Dövizle işlem gören hisselerde her günün fiyatını o günün kuruyla liraya çeviriyorum. Yani grafikte hissenin kendi hareketiyle birlikte kur değişiminin etkisini de görüyorsun.',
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
      'Yeni bir projeye başlarken kullandığım başlangıç paketi. İçinde Next.js şablonları, 211 bileşenlik bir katalog, on renk paleti ve metin yazan, tasarım denetleyen yapay zeka ajanlarım var. Bileşenleri Pusula adlı örnek uygulamada çalışırken de görebilirsin.',
    detail:
      'Tema ve bileşenler iki ayrı npm paketi. Paleti değiştirince tablodan grafiğe bütün ekranlar birlikte değişiyor. Ajanlara yazdığım kuralların işe yarayıp yaramadığını da küçük sınavlarla ölçüyorum, puanı artırmayan kuralı geri alıyorum.',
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
    postSlug: 'yapay-zekaya-yazmayi-olcerek-ogretmek',
    stats: [
      { value: '211', label: 'Bileşen' },
      { value: '10', label: 'Palet' },
      { value: '2', label: 'Tema' },
    ],
  },
  {
    category: 'Yardımcı Araç',
    title: 'Ramazan Vakitleri',
    slug: 'ramazan-vakitleri',
    group: 'arac',
    description:
      'Türkiye’nin 81 ilinde ve ilçelerinde sahura ve iftara ne kadar kaldığını gösteren bir uygulama. Bulunduğun ilçeyi seçtiğinde günün altı namaz vaktini ve bir sonraki vakte kalan süreyi görebilirsin. Sayfa açık kaldığı sürece imsak ve iftardan on beş dakika önce hatırlatma da alabilirsin.',
    detail:
      'İnternetin zayıf olduğunda da vakitleri hemen görebilesin diye son alınan listeyi cihazda saklıyorum. Uygulama önce bu listeyi gösteriyor, ardından güncel saatleri kontrol ediyor.',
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
      'Yaptığım işleri ve onları yaparken neyle uğraştığımı anlattığım kişisel sitem. Projelerin ekran görüntülerine bakabilir, kullandığım teknolojilere göre arama yapabilir, varsa o projeyi anlatan yazıya geçebilirsin.',
    detail:
      'Yazıları Markdown yerine TypeScript dosyalarında tutuyorum, bir tablonun satırlarını yazmayı unutursam site derlenmiyor. Proje listesi, arama ve paylaşım kartları aynı kayıttan besleniyor. Ana sayfadaki küreyi de kütüphane kullanmadan Canvas ile çizdim.',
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
