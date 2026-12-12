import { blogPosts as defaultBlogPosts, projects as defaultProjects } from '@/lib/data'
import type { BlogPost, Project } from '@/lib/data'
import { JOB_TITLE } from '@/lib/nav'

/**
 * Ana sayfanın metni. Tek kaynak burası; bileşenler metin yazmaz.
 *
 * Eski giriş ("Fullstack Developer", "Angular, React ve TypeScript ile…")
 * hem eskimişti hem de site metadata'sıyla çelişiyordu: başlıkta
 * başka bir unvan yazarken ana sayfa başka bir
 * kimlik anlatıyordu. Son işlerin tamamı Next.js + TypeScript + Postgres;
 * metin ona göre. Uydurma rakam, müşteri ya da ödül yok: buradaki her
 * cümle depodaki bir projeyle doğrulanabilir.
 */
export type HomeContent = {
  firstName: string
  lastName: string
  /** Girişin ilk cümlesi kalın dizilir. */
  intro: string
  /** İsmin altındaki unvan satırı. */
  role: string
  /** Ana sayfada gösterilecek projeler ve kısa özetleri. */
  selectedWork: readonly { slug: string; summary: string }[]
  /** Hakkımda: sahibinin kendi metni. Son paragraf ekran dışı hayat. */
  about: { title: string; paragraphs: readonly string[] }
  experience: {
    company: string
    sector: string
    period: string
    roles: readonly {
      title: string
      period: string
      project: string
      text: string
      /** Birden çok proje tek rolde: her biri kendi satırında. */
      items?: readonly { name: string; text: string }[]
    }[]
    note: string
  }
  closing: { title: string; text: string }
}

export type SiteContent = {
  home: HomeContent
  projects: Project[]
  blogPosts: BlogPost[]
}

export const defaultHomeContent: HomeContent = {
  firstName: 'Ahmet',
  lastName: 'Akyapı',
  intro: 'Web uygulamaları ve oyunlar geliştiriyorum. İşimde akıllı sayaç verileriyle çalışıyorum. Kendi projelerimde ise bazen bir borsa takvimi hazırlıyor, bazen İstanbul’un çatılarında geçen bir oyun tasarlıyorum.',
  role: JOB_TITLE,
  selectedWork: [
    {
      slug: 'acilis-zili',
      summary:
        'New York’ta açıklanacak bir bilanço İstanbul’da saat kaça denk geliyor? Açılış Zili’nde şirketlerin bilanço takvimini, seans saatlerini ve günlük piyasa haberlerini bir araya getirdim.',
    },
    {
      slug: 'sek-sek',
      summary:
        'Gezgin’in yarım kalan defterini tamamlamak için 105 şehri dolaşıyorsun. Nevşehir’de bir balonun sepetine biniyor, Mardin’de damdan dama atlıyorsun.',
    },
    {
      slug: 'digynotes',
      summary:
        'Bir filmden aklında kalan sahneyi, bir kitapta altını çizdiğin satırları ya da yeniden görmek istediğin bir şehri not edebileceğin kişisel bir arşiv.',
    },
  ],
  about: {
    title: 'Merhaba, Ben Ahmet',
    paragraphs: [
      'Kol saatlerinde önce kadrana bakarım. Üzerinde ne kadar çok ayrıntı olursa olsun, saati bir bakışta okuyabilmek isterim. Bir ekran tasarlarken de aynı şeyi düşünüyorum. O ekranı her sabah açan biri ilk olarak neyi görmek ister?',
      '2021’de Nar Sistem Teknoloji’ye katıldım. Önce sayaç takibi ve enerji yönetimi için arayüzler geliştirdim. Ardından Thor’da iş emirleri, faturalama ve tahakkuk üzerine çalıştım. Şimdi Lena’da akıllı sayaçlardan gelen verilerle ilgileniyorum.',
      'Kendi projelerimin çoğu günlük bir ihtiyaçtan çıkıyor. ABD borsalarının Türkiye saatiyle ne zaman açıldığını takip etmek için Açılış Zili’ni, Mac’te sık yaptığım işleri birkaç tuşla halletmek için Nimbstia’yı geliştirdim. Arkadaşlarımla oynamak için de Dungeon Mates’i yaptım.',
      'Araştırma yaparken, tasarımları gözden geçirirken ve test yazarken kendi kurduğum yapay zekâ ajanlarından yararlanıyorum. Açılış Zili’nin günlük bültenlerini ve bilanço analizlerini de Claude’da zamanladığım görevlerle hazırlıyorum.',
      'Fenerbahçeliyim. Oyun oynamayı ve yeni şehirler görmeyi seviyorum. Yolculuk daha başlamadan haritayı açıp sokak sokak gezerim. Sek-Sek’in şehirlerinde de bu merakın payı var. İyi bir yemek içinse yolumu uzatmaya her zaman varım.',
    ],
  },
  experience: {
    company: 'Nar Sistem Teknoloji',
    sector: 'Enerji',
    period: '2021 – Günümüz',
    roles: [
      { title: 'AI Developer', period: '2026 – Günümüz', project: 'Lena', text: 'Akıllı sayaç verisini toplayıp yöneten platform.' },
      { title: 'Full-Stack Developer', period: '2024 – 2026', project: 'Thor', text: 'İş emri, fatura ve tahakkuk yönetim sistemi.' },
      {
        title: 'Frontend Developer',
        period: '2021 – 2023',
        project: 'MDM, Revenue ve OYS',
        text: 'Sayaç takibi, kayıp kaçak tespiti ve OSB enerji yönetimi.',
        items: [
          { name: 'MDM', text: 'Sayaç takibi.' },
          { name: 'Revenue', text: 'Kayıp ve kaçak tespiti.' },
          { name: 'OYS', text: 'OSB enerji yönetimi.' },
        ],
      },
    ],
    /* Sahibinin Hakkımda metninden (4 Ekim 2026). */
    note: 'Ar-Ge çalışmalarına ve TÜBİTAK destekli projelere de katkıda bulundum.',
  },
  closing: {
    title: 'İletişim',
    text: 'Birlikte çalışmak, bir fikri paylaşmak ya da bir yazım hakkında konuşmak istersen bana yazabilirsin.',
  },
}

export const defaultSiteContent: SiteContent = {
  home: defaultHomeContent,
  projects: defaultProjects,
  blogPosts: defaultBlogPosts,
}

/**
 * Sitenin bütün içeriği, saf TypeScript'ten.
 *
 * Eskiden `data/site-content.json` okunuyor ve yönetim paneli oraya
 * yazıyordu; Vercel'in dosya sistemi salt okunur olduğu için üretimde o
 * yol hiç çalışmadı (EROFS) ve içerik zaten bu dosyadan geliyordu. Panel
 * kaldırıldı, tek kaynak kaldı; fonksiyon artık eşzamanlı.
 */
export function getSiteContent(): SiteContent {
  return defaultSiteContent
}
