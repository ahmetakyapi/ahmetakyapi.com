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
  intro: 'Web uygulamaları ve oyunlar geliştiriyorum. Enerji sektöründe akıllı sayaçlardan gelen verilerle çalışıyorum. Kendi projelerimde ise borsa takibinden oyun tasarımına uzanan farklı alanları keşfediyorum.',
  role: JOB_TITLE,
  selectedWork: [
    {
      slug: 'acilis-zili',
      summary:
        'New York’ta açıklanacak bir bilanço İstanbul’da saat kaça denk geliyor? ABD piyasalarını Türkçe ve Türkiye saatiyle takip etmek için Açılış Zili’ni kurdum.',
    },
    {
      slug: 'digynotes',
      summary:
        'Bir filmden aklında kalan sahneyi, bitirdiğin kitaptaki bir cümleyi ya da bir sonraki gezinde uğramak istediğin yeri saklayabileceğin kişisel bir defter.',
    },
    {
      slug: 'sek-sek',
      summary:
        'Nevşehir’de balona bin, Mardin’de damdan dama atla. Gezgin’in yarım kalan defterini tamamlamak için İstanbul’dan Semerkant’a uzanan bir yolculuğa çık.',
    },
  ],
  about: {
    title: 'Merhaba, Ben Ahmet',
    paragraphs: [
      'Bir kol saatine baktığımda ilk dikkat ettiğim şey kadranı. Saati bir bakışta okuyabiliyor muyum? Yazılım geliştirirken de sık sık aynı soruya dönüyorum. Ekrana bakan kişi aradığı bilgiyi ne kadar çabuk bulabiliyor?',
      '2021’den beri Nar Sistem Teknoloji’de enerji sektörüne yönelik yazılımlar geliştiriyorum. Thor’da iş emirleri, faturalar ve tahakkuklar üzerinde çalıştım. Bugün Lena’da akıllı sayaçlardan gelen verilerle çalışıyorum. Bu süreçte Ar-Ge ve TÜBİTAK destekli projelerde de görev aldım.',
      'Kendi ürünlerimde bir fikrin ilk çiziminden yayına kadar her aşamasıyla ilgileniyorum. Açılış Zili’nde bir şirketin bilançosunu, Derinay’da bir danışanın seans geçmişini okumayı kolaylaştırmaya çalıştım. Arkadaşlarımla oynamak için Dungeon Mates’i yaptım. Seyahat merakımın izlerini de Sek-Sek’in şehirlerinde bulabilirsin.',
      'Araştırma, tasarım incelemesi, test ve metin düzenleme işlerinde kendi kurduğum yapay zekâ ajanlarıyla çalışıyorum. Açılış Zili’nin günlük bültenlerini ve bilanço analizlerini de bu ajanlar hazırlıyor. Ne geliştireceğime ve neyi yayımlayacağıma ben karar veriyorum.',
      'Fenerbahçeliyim. Oyun oynamayı, yeni şehirler görmeyi ve daha yola çıkmadan o şehirlerin sokaklarında harita üzerinde gezinmeyi seviyorum. İyi bir yemek için yolumu uzatmaya da her zaman varım.',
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
    text: 'Üzerinde çalıştığın bir fikri konuşmak ya da bir yazım hakkında soru sormak istersen bana e-posta gönderebilirsin.',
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
