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
  // Projeler ve yapay zeka paragrafları kendi isteğiyle yenilendi (23 Aralık 2026).
  intro: 'Web ürünlerini uçtan uca geliştiriyorum: arayüzünü ve sistemini tasarlıyor, yayına kadar götürüyorum. Kurumsal enerji sistemlerinden kendi ürünlerime kadar hepsinde aynı şeyin peşindeyim: hızlı açılan, kolay anlaşılan ve doğru çalışan işler.',
  role: JOB_TITLE,
  selectedWork: [
    {
      slug: 'acilis-zili',
      summary:
        'ABD borsalarını Türkiye saatiyle takip etmek için geliştirdiğim site. Seansın kaçta açılacağını, bugün hangi şirketlerin bilanço açıklayacağını ve günün bültenini tek yerden görebiliyorsun.',
    },
    {
      slug: 'sek-sek',
      summary:
        'Tarayıcıda oynanan 146 şehirlik bir platform oyunu. Fizik motorunu TypeScript ile kendim yazdım. Her değişiklikten sonra bölümleri benim yerime bir bot oynuyor, oyuncunun takılıp kalacağı bir yer var mı diye bakıyor.',
    },
    {
      slug: 'digynotes',
      summary:
        'İzlediğin filmleri, okuduğun kitapları, oynadığın oyunları ve gezdiğin yerleri kaydedebileceğin kişisel bir arşiv. Notlarına puan ve etiket verebilir, kendi koleksiyonlarını oluşturabilirsin.',
    },
  ],
  about: {
    /* Başlıkta sonda nokta yok (sahibinin kuralı, 10 Ekim 2026: başlık ve
       imza noktasız; soru işareti kalır). */
    title: 'Merhaba, Ben Ahmet',
    paragraphs: [
      'Bir fikri alıp tasarımından geliştirmesine, oradan da yayına almasına kadar uçtan uca kendim götürmeyi seviyorum. Bana göre iyi bir ürün kendini anlatmak zorunda kalmaz. Hızlı açılır, rahat okunur, kullanana ne yapacağını söyler ve doğru bilgi verir. Ben de tam olarak bunu yapmaya çalışıyorum.',
      "Nar Sistem Teknoloji'de enerji sektörüne yönelik Thor ve Lena gibi iki büyük projede görev aldım. Thor, iş emirlerinin, faturaların ve tahakkukların oluşturulup takip edildiği bir sistem. Lena ise akıllı sayaçlardan gelen veriyi toplayıp yöneten bir platform. Bunların dışında Ar-Ge ve TÜBİTAK projelerinde de görev aldım.",
      "Öne çıkan projelerim Açılış Zili, Sek-Sek ve DigyNotes. Açılış Zili, ABD borsalarını Türkiye saatiyle takip edebildiğin Türkçe bir site. Sek-Sek, Türkiye'nin 81 iliyle başlayıp başka ülkelere uzanan bir platform oyunu. DigyNotes'ta da izlediğin filmleri, okuduğun kitapları ve gezdiğin yerleri not alabiliyorsun. Bunların yanında psikologlar için Derinay adında bir klinik paneli, arkadaşlarımla oynamak için de Dungeon Mates'i yaptım. Çoğunu Next.js, TypeScript ve PostgreSQL ile yazıyorum.",
      "Bir süredir işin büyük kısmını yapay zeka ajanlarıyla birlikte yapıyorum. Araştırma, test, tasarım kontrolü ve metin düzeltme gibi işleri kendi kurduğum ajanlara veriyorum, ne yapılacağına ve neyin yayına çıkacağına ben karar veriyorum. Açılış Zili'nde her gün çıkan bültenleri ve bilanço analizlerini de bu ajanlar yazıyor.",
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
