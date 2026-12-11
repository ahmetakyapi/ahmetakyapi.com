import type { Project } from './types'

export const projects: Project[] = [
  {
    category: 'Finansal Takip',
    title: 'Açılış Zili',
    slug: 'acilis-zili',
    group: 'platform',
    description:
      'ABD borsasını Türkiye saatiyle, Türkçe ve tek ekrandan takip etmek için kurduğum site. Endeksler, binden fazla şirketin sayfası, bilanço takvimi ve her bilanço için yazılan analizler, makro göstergeler, haber akışı ve takip listeleri bir arada. Üstüne her gün yazılan bir bülten, olayların arkasındaki mekanizmayı anlatan uzun yazılar ve günde üç kez yenilenen teknik analizler. İki dil, açık ve koyu tema; ücretsiz ve reklamsız.',
    detail:
      'Analizlerde oran değil oranın böleni saklanıyor: F/K\'nin payı fiyat olduğu için kaydedilen oran ertesi gün yanlış olmaya başlıyor. Her kartın altında kaynak ve saat damgası var; veri yoksa kart boş kalıyor.',
    tags: ['Next.js 16', 'React 19', 'Tailwind v4', 'Drizzle', 'Neon', 'next-auth v5'],
    link: 'https://aciliszili.com',
    github: 'https://github.com/ahmetakyapi/acilis-zili',
    accent: '#0d74c4',
    tint: '#0d74c4',
    badge: 'Canlı',
    featured: true,
    postSlug: 'acilis-zili-nasil-yapildi',
    stats: [
      { value: '31', label: 'Postgres Tablosu' },
      { value: '53', label: 'Sayfa' },
      { value: '9', label: 'Veri Kaynağı' },
    ],
  },
  {
    category: 'Klinik SaaS',
    title: 'Mimio',
    slug: 'mimio',
    group: 'platform',
    description:
      'Ergoterapistlerin danışanlarını, seanslarını ve terapi oyunlarını tek panelde yönettiği klinik uygulama. Danışan profilleri, haftalık terapi programı, seansta tarayıcıdan açılan yedi terapi oyunu, seans notları ve ilerleme raporu aynı yerde. Oyunlar ergoterapi literatüründeki ölçeklere dayanıyor ve her oyunun skoru doğrudan danışanın dosyasına düşüyor; zamanla o dosyadan bir ilerleme çizgisi çıkıyor.',
    detail:
      'Seans notları serbest metin ya da mesleğin kendi biçimi olan SOAP notu olarak tutuluyor; kendi alanlarımı uydurmak yerine mesleğin zaten kullandığı formatı aldım. Panelde klinik veri durduğu için hiçbir yere analitik, hata izleme ya da üçüncü taraf script koymadım.',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind v4', 'Neon', 'Framer Motion'],
    link: 'https://mimios.vercel.app',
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
      'One Piece evrenini Türkçe ve spoiler yemeden gezmek için yaptığım fan sitesi. Otuz altı ark on saga altında ve filler bölümler ayıklanmış sırada; altmış altı karakter, şeytan meyveleri, büyük savaşlar, karakter ilişkileri haritası, her ark için quiz ve ⌘K ile açılan arama. İzlediğin bölümleri işaretleyip kaldığın yeri hatırlayabiliyorsun.',
    detail:
      'Spoiler perdesi var: hangi arkta olduğunu söylüyorsun, sonrasına ait kartlar bulanıklaşıyor ve istersen tek tek açıyorsun. İçeriğin tamamı tipli TypeScript dosyalarında duruyor; veritabanı yalnızca izleme ilerlemesini ve quiz skorlarını tutuyor.',
    tags: ['Next.js 14', 'TypeScript', 'Drizzle', 'Neon', 'JWT'],
    link: 'https://onepiece-hub.vercel.app',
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
      'Her gün saat 09:00\'da üç yeni Türkçe kare bulmaca yayınlayan günlük oyun. 6×6 kolay, 8×8 orta ve 10×10 zor; süre bazlı liderlik tablosu, seri takibi ve geçmiş günlere dönebildiğin bir arşiv var.',
    detail:
      'Cevaplar istemciye hiç gitmiyor, süre sunucu saatiyle ölçülüyor. Bulmaca havuzu kelime bankasından toplu üretiliyor.',
    tags: ['Next.js', 'TypeScript', 'Drizzle', 'Neon', 'Vitest'],
    link: 'https://harfiyen.vercel.app',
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
      '16 arkadaşın aynı ligde yarıştığı Türkçe futbol menajerlik oyunu. Davet koduyla katılıyorsun, boş kalan yerleri bot dolduruyor, kadronu ve taktiğini kuruyorsun; maçlar ligi kuran kişinin seçtiği saatte simüle ediliyor ve canlı anlatımla izleniyor.',
    detail:
      'Maç motoru deterministik: fikstür kimliğinden üretilen tohum, aynı maçı tekrar oynattığında aynı skoru veriyor. Transfer pazarında iyimser kilitleme var: on alıcıdan yalnızca biri kazanıyor.',
    tags: ['Next.js 16', 'React 19', 'Drizzle', 'TypeScript', 'Cron'],
    link: 'https://elevenforge.vercel.app',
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
      'İzlediğin film ve dizileri, oynadığın oyunları, okuduğun kitapları ve gezdiğin yerleri not ettiğin kişisel bir arşiv. Her kayda yarım puanlık adımlarla 5 üzerinden puan, izlendi ya da izlenecek gibi bir durum, etiketler ve zengin metinli bir inceleme ekleniyor. Başka kullanıcıları takip edip akışlarını görebiliyor, notlarını koleksiyonlara ayırıp bir istek listesi tutabiliyorsun.',
    detail:
      'Kayıt açarken adını yazman yetiyor; kapak, yönetmen, yazar ya da geliştirici ve yıl her türün kendi kaynağından doluyor. Film ve dizi TMDB\'den (önce Türkçe aranıyor, sonuç yoksa İngilizce), oyun RAWG\'den, kitap Open Library\'den, gezi yerleri OpenStreetMap\'ten geliyor.',
    tags: ['Next.js 14', 'TypeScript', 'Prisma', 'Neon', 'NextAuth', 'Tailwind CSS'],
    link: 'https://digy-notes.vercel.app',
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
      'Kayıt olmadan, bir bağlantıyla arkadaşlarınla oynadığın Türkçe çizim ve tahmin oyunu. Sırası gelen kelimesini seçip çiziyor, ötekiler sohbete tahmin yazıyor; süre azaldıkça kelimenin iki harfi ipucu olarak açılıyor ve erken bilen daha çok puan alıyor. Havuzda 18 kategoride 1.071 kelime var, oda kurucusu kendi kelimelerini ekleyebiliyor, kişi azsa lobiye bot çağırabiliyor.',
    detail:
      'Oyunun durumu Railway\'de çalışan ayrı bir Socket.io sunucusunda, arayüz Vercel\'de. Tahmin edenlerin tarayıcısına kelimenin kendisi hiç gitmiyor, yalnız harf sayısı ve ipucu gidiyor. Bir iki harfle ıskalayan tahmini sunucu sohbete düşürmüyor, yalnız yazana "çok yaklaştın" diyor; yoksa ötekilere hazır ipucu olurdu.',
    tags: ['Next.js 14', 'Socket.io', 'Zustand', 'TypeScript', 'Monorepo'],
    link: 'https://karalama.vercel.app',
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
      'Tarayıcıda tek başına, bot yoldaşlarla ya da oda koduyla en fazla dört kişi birlikte oynanan bir zindan oyunu. Altı sınıftan birini seçip Zephara\'nın on katına iniyorsun; yolda dört Bekçi ve beş hikâye boss\'u, en dipte Kral Karanmir bekliyor. Her kat yeniden üretiliyor; tılsımlarla build kuruyor, bulmaca ve gizli odalar buluyor, telefonda da aynı oyunu oynuyorsun. Sefer dışında Sonsuz Derinlik, Boss Koşusu, Kuşatma, Günlük ve Haftalık sefer, antrenman ve 1v1 / 2v2 düello dahil on iki mod var.',
    detail:
      'Dövüşün bütün sonucu Node sunucusunda saniyede 20 kez hesaplanıyor; tarayıcı girdiyi gönderip durum farkından çiziyor, kendi kahramanını yerel tahminle anında oynatıyor. Durum keyframe ve delta olarak akıyor. Kahramanlar Canvas\'ta vektör çiziliyor, canavarlar açık lisanslı boyama görseller; sesin ve müziğin hiçbiri dosya değil, Web Audio ile o an üretiliyor. Denge sayıları botların oynadığı tohumlu boss dövüşü benzetimleriyle ölçülüyor.',
    tags: ['Next.js 14', 'Socket.io', 'Canvas', 'WebAudio', 'TypeScript'],
    link: 'https://dungeon-mates.vercel.app',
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
      'Tek kişilik bir klinik pratiğin bütün yönetimini tek sakin arayüzde toplayan panel. Gelir-gider, danışan ve seans takibi, fatura, ödeme ve vergi; serbest meslek makbuzu, KDV ve stopaj hesapları panelin içinde, danışanla ilgilenmek dışında her şey tek yerde.',
    detail:
      'Grafikler ana pakete girmiyor; Recharts ayrı bir lazy katmandan yükleniyor. Varsayılan tema açık.',
    tags: ['Next.js 14', 'Drizzle', 'Neon', 'Recharts', 'next-auth v5'],
    link: 'https://derinay.vercel.app',
    github: 'https://github.com/ahmetakyapi/derinay',
    accent: '#0ea5e9',
    tint: '#2f7a6d',
    badge: 'Canlı',
    featured: true,
  },
  {
    category: 'Finans',
    title: 'Keşke Alsaydım',
    slug: 'keskealsaydim',
    group: 'arac',
    description:
      'İki hisseyi aynı tarih aralığında ve aynı tutarla karşılaştırıp "onu değil de bunu alsaydım ne olurdu?" sorusunu sayıyla cevaplayan bir yatırım aracı. Sonuçta gün gün değer eğrisi, iki hissenin oynaklığı, aralarındaki korelasyon ve en sert düşüş var. Yanında komisyonlu alış-satış kaydeden bir portföy, izleme listesi ve fiyat alarmları duruyor; kaydettiğin bir karşılaştırmayı giriş gerektirmeyen bir bağlantıyla paylaşabiliyorsun.',
    detail:
      'Bütün toplamlar Türk lirası. ABD hissesi gibi dövizle işlem gören bir varlık bugünkü kurla değil, her işlem gününün kuruyla çevriliyor; sonuca hem hisse hem kur hareketi yansıyor. Arka uç Vercel\'de çalışan Go fonksiyonları, fiyat ve kur verisi Yahoo Finance\'tan geliyor ve Upstash Redis\'te önbelleğe alınıyor.',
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
      'Her yeni projeye sıfırdan başlamamak için kurduğum geliştirme altyapısı. İçinde üç hazır Next.js şablonu (full-stack uygulama, tanıtım sayfası, yapay zeka sohbet arayüzü), 141 kopyalanıp kullanılabilen arayüz bileşeni ve on iki adımlık bir rehber var. Bütün parçalar 781 hikayelik bir Storybook kataloğunda açık ve koyu temada, on renk paletiyle canlı olarak gezilebiliyor; her bileşen tek komutla bir projeye kuruluyor.',
    detail:
      'Tasarım dili sakin bir yüzey ve renkli veri üzerine kurulu: beyaz sayfa, gri kuyu, içinde beyaz karolar; renk yalnızca veride ve tek birincil eylemde. Tokenlar ve bileşenler iki ayrı npm paketi (@ahmetakyapi/theme, @ahmetakyapi/ui); on palet aynı token adlarını kullandığı için bir projenin rengini değiştirmek tek satır ve her paletin kontrastı testte ölçülüyor. Katalogdaki “Pusula” örnek uygulaması 141 bileşenin hepsini pano, gelen kutusu, görevler, takvim, asistan ve raporlarıyla tek bir üründe, tutarlı örnek veriyle bir arada gösteriyor. Her görsel değişiklikten sonra 781 hikayenin etkileşim testi, kontrast ve hizalama ölçümleri koşuyor. Yanında Claude Code için uzman ajanlar (strateji, tasarım denetimi, metin editörü, kalite kapısı) ve projelerde yaşanmış hataların tutulduğu bir bilgi tabanı duruyor.',
    tags: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Storybook 10', 'Claude Code'],
    link: 'https://dev-starter-storybook.vercel.app',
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
      "Sahur ve iftar vakitlerini, vakte kalan süreyi saniye saniye sayarak gösteren bir Ramazan uygulaması. Türkiye'nin 81 ili ve ilçeleri için Diyanet vakitlerini getiriyor; istersen imsak ile iftarın yanında günün altı vaktini de görüyorsun. Ramazan'ın kaçıncı günü olduğunu yazıyor, Kadir Gecesi'ni ayrıca işaretliyor, bildirime izin verirsen imsaktan ve iftardan 15 dakika önce hatırlatıyor.",
    detail:
      "Vakitler Diyanet verisini yayımlayan ezanvakti.emushaf.net'ten geliyor ve tarayıcıda saklanıyor; bağlantı koparsa son alınan liste gösteriliyor. Ramazan'ın kaçıncı günü olduğu sabit bir tarih tablosundan değil, tarayıcının Hicri takviminden hesaplanıyor. API'nin ilçe listesinde eksik kalan Kadıköy, Üsküdar gibi İstanbul ilçeleri il merkezinin vaktine bağlanıp listeye ekleniyor.",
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
      'Şu an gezdiğin site. Projelerim, her birinin nasıl yapıldığını anlatan yazılar ve kim olduğum tek bir adreste. Projeleri ekran görüntüleriyle gezebiliyor, yazılara yorum bırakabiliyor, ⌘K ile her yere klavyeden ulaşabiliyorsun.',
    detail:
      'Bütün sayfalar derleme anında hazırlanıyor ve CDN\'den statik olarak geliyor; tema bile sayfayı dinamik yapmadan, ilk boyamadan önce çalışan küçük bir betikle seçiliyor. Sayfa geçişleri ve proje kapağının detay sayfasına dönüşmesi View Transitions ile, kaydırma animasyonları JavaScript\'siz CSS ile. Ana sayfadaki küre kütüphanesiz bir canvas, başlıktaki imza yazı tipi değil SVG.',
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
