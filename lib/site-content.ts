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
  // Açılış ve Hakkımda, Ahmet’in kendi metinleri. Editöryel düzenlemelerde aynen korunur.
  intro: 'Web ürünlerini uçtan uca geliştiriyorum: arayüzünü ve sistemini tasarlıyor, yayına kadar götürüyorum. Kurumsal enerji sistemlerinden kendi ürünlerime kadar hepsinde aynı şeyin peşindeyim: hızlı açılan, kolay anlaşılan ve doğru çalışan işler.',
  role: JOB_TITLE,
  selectedWork: [
    {
      slug: 'acilis-zili',
      summary:
        'ABD borsalarını Türkiye saatiyle takip etmek için geliştirdiğim platform. Şirketlerin bilanço tarihlerini, seans saatlerini ve günlük piyasa bültenini bir araya getirdim.',
    },
    {
      slug: 'sek-sek',
      summary:
        'Tarayıcıda tek başına veya bir arkadaşınla oynayabildiğin bir platform oyunu. Oyunun fizik motorunu TypeScript ile yazdım. Karakterleri ve parkurları Canvas ile çiziyorum.',
    },
    {
      slug: 'digynotes',
      summary:
        'İzlediğin filmleri, okuduğun kitapları, oynadığın oyunları ve gezdiğin yerleri kaydedebileceğin kişisel bir arşiv. Notlarına puan ve etiket ekleyebilir, kendi koleksiyonlarını oluşturabilirsin.',
    },
  ],
  about: {
    /* Başlıkta sonda nokta yok (sahibinin kuralı, 10 Ekim 2026: başlık ve
       imza noktasız; soru işareti kalır). */
    title: 'Merhaba, Ben Ahmet',
    paragraphs: [
      'Bir fikri alıp tasarımından geliştirmesine, oradan da yayına almasına kadar uçtan uca kendim götürmeyi seviyorum. Bana göre iyi bir ürün kendini anlatmak zorunda kalmaz. Hızlı açılır, rahat okunur, kullanana ne yapacağını söyler ve doğru bilgi verir. Ben de tam olarak bunu yapmaya çalışıyorum.',
      "Nar Sistem Teknoloji'de enerji sektörüne yönelik Thor ve Lena gibi iki büyük projede görev aldım. Thor, iş emirlerinin, faturaların ve tahakkukların oluşturulup takip edildiği bir sistem. Lena ise akıllı sayaçlardan gelen veriyi toplayıp yöneten bir platform. Bunların dışında Ar-Ge ve TÜBİTAK projelerinde de görev aldım.",
      "Kendi tarafımda da birkaç ürün geliştirdim. Açılış Zili, ABD borsalarını Türkçe takip eden bir site. Derinay, bir psikoloğun danışanlarını takip ettiği bir panel. Bir de Ramazan Vakitleri ve arkadaşlarımla oynamak için yaptığım çok oyunculu oyun Dungeon Mates var. Bunları çoğunlukla Next.js, TypeScript ve PostgreSQL ile yapıyorum.",
      "İşin büyük kısmını artık yapay zeka ajanlarıyla birlikte yürütüyorum. Araştırma, tasarım kontrolü, test ve metin düzeltme gibi işleri kendi kurduğum ajanlara bırakıyorum. Neyin yapılacağına ve neyin yayına çıkacağına ise ben karar veriyorum. Açılış Zili'ndeki bültenleri ve bilanço analizlerini de her gün bu ajanlar yazıyor.",
      'İş hayatı dışında saatlere meraklıyım. Bir kadranın neden kolay okunduğunu düşünmek, bir ekranın neden kolay okunduğunu düşünmekten pek farklı değil. Oyun oynamayı severim, Fenerbahçeliyim. Gezmeyi, yeni yerler görmeyi ve o gezileri önceden en ince ayrıntısına kadar planlamayı severim. İyi bir yemek için yol yapmaya da her zaman varım.',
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
