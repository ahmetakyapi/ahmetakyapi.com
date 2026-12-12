import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bilmedigim-meslege-arac-yazmak',
  tag: 'Ürün',
  title: 'Mimio’da Bir Not Kutusu Neden Dört Alana Dönüştü?',
  excerpt:
    '“Bu hafta daha kolay yaptı.” Bunu evde ailesi mi fark etti, seansta terapist mi? Bir ergoterapistle çalışırken, haftalar sonra yeniden okunacak bir notu nasıl saklayacağımı düşünmeye başladım.',
  date: '2026-08-06',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Mimio’nun ilk sürümünde seans notu için kocaman bir metin kutusu açmıştım. Veritabanında da tek sütun. Terapist ne kadar uzun yazarsa yazsın, notu rahatça saklayabilecektim.',
    },
    {
      type: 'p',
      text: 'Şimdi o kutuda “Bu hafta daha kolay yaptı” yazdığını düşün. Bunu evde ailesi mi fark etti, seansta terapist mi? Oyunu daha kısa sürede mi tamamladı, daha az yardım mı istedi? Notu yazarken cevabını bildiğin bu soruları, bir ay sonra aynı dosyayı açtığında yeniden sorman gerekebilir.',
    },
    {
      type: 'p',
      text: 'Bir ergoterapistle konuşup Mimio’yu yazmaya başladığımda mesleği hakkında çok az şey biliyordum. İlk hedefimiz, seansta oynanan oyunun sonucunu doğrudan danışanın dosyasına kaydetmekti. Not kutusuna dönmem, terapistin o dosyayı nasıl tuttuğunu öğrenince oldu.',
    },

    { type: 'h2', text: 'Panelde neler var?' },
    {
      type: 'p',
      text: 'Terapist, danışanın dosyasına yaş grubunu, hedeflerini ve hangi işleri ne kadar yardımla yapabildiğini yazıyor. Haftalık planda etkinlikleri günlere dağıtıyor. Bir oyun seçtiğinde de o dosyadan ayrılmadan seansı başlatabiliyor.',
    },
    {
      type: 'table',
      head: ['Oyun', 'Oyuncunun görevi'],
      rows: [
        ['Sıra Hafızası', 'Bloklara gösterilen sırayla dokunmak'],
        ['Kart Eşle', 'Kartların yerini hatırlayıp eşlerini bulmak'],
        ['Mavi Nabız', 'Hedeflere hızlı ve isabetli dokunmak'],
        ['Komut Rotası', 'Yönergeyi izleyip gerektiğinde durmak'],
        ['Fark Avcısı', 'İki görsel arasındaki farkları bulmak'],
        ['Hedef Tarama', 'Benzer şekiller arasından hedefi seçmek'],
        ['Dizi Mantık', 'Örüntünün eksik parçasını tamamlamak'],
      ],
    },
    {
      type: 'p',
      text: 'Sıra Hafızası’nı tasarlarken Corsi blok testinden esinlendim. Oyun, danışanın o turda hangi uzunluktaki diziyi tekrarlayabildiğini kaydedebiliyor. Bunu yaparken terapistten yardım isteyip istemediğini ise ekrana bakarak anlayamam. Seans notu tam burada işe yarıyor.',
    },

    { type: 'h2', text: 'Nasıl kurdum?' },
    {
      type: 'p',
      text: 'Paneli Next.js 15 ve TypeScript ile yazdım. Arayüzde Tailwind CSS 4 ve Framer Motion kullandım. Seansları Neon’daki PostgreSQL veritabanına kaydediyorum.',
    },
    {
      type: 'p',
      text: 'Bir hata olduğunda bana hangi bilgilerin ulaşacağını da düşünmem gerekti. Formun içeriği bir hata raporuna eklenirse danışanın adı ya da seans notu da o rapora girebilirdi. Bu sürüme üçüncü taraf analiz ve hata izleme araçları eklemedim.',
    },

    { type: 'h2', text: 'Mesleğin kendi dili vardı (SOAP)' },
    {
      type: 'p',
      text: 'Terapistin kullandığı SOAP biçimini öğrenince ilk kutuya sığdırmaya çalıştığım notu dört parçaya ayırdım. Her harf, notu okurken akla gelen başka bir soruya karşılık geliyor.',
    },
    {
      type: 'table',
      head: ['Alan', 'Notu okurken sorduğum soru'],
      rows: [
        ['S · Subjective', 'Danışan ya da ailesi ne anlattı?'],
        ['O · Objective', 'Terapist seansta ne gözlemledi, ne ölçtü?'],
        ['A · Assessment', 'Terapist bunları nasıl değerlendiriyor?'],
        ['P · Plan', 'Bir sonraki adım ne?'],
      ],
    },
    {
      type: 'p',
      text: 'Baştaki örneğe dönersek, oyunun evde daha kolay geldiğini aile söylediyse bu cümlenin yeri ilk alan. Terapistin seansta saydığı denemeler ikinci alana giriyor. Haftalar sonra dosyayı açınca hangi bilginin nereden geldiğini ayırt etmek kolaylaşıyor.',
    },
    {
      type: 'p',
      text: 'İlk kutuyu silmedim. Kendine kısa bir hatırlatma bırakmak isteyen terapist hâlâ serbestçe yazabiliyor. Daha ayrıntılı bir kayıt tutacağı zaman SOAP biçimine geçiyor.',
    },

    { type: 'h2', text: 'Her oyun bir kayıt bırakıyor' },
    {
      type: 'p',
      text: 'Bir oyunun sonuçlarını özetlerken son puanla en iyi puanı ayrı ayrı saklıyorum. Yanlarında oyunun kaç kez ve en son ne zaman oynandığı da var.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'src/lib/platform-data.ts',
      text: `export interface RemoteScoreSummary {
  label: string;
  best: number;
  last: number;
  sessions: number;
  lastPlayedAt: string | null;
}`,
    },
    {
      type: 'p',
      text: 'İlerleme raporunda ise oyunların farklı puan ölçekleriyle uğraşıyorum. Kart Eşle’de 280 puan alan biri bir sonraki seansta Sıra Hafızası’nda 9 puan alabilir. Bu iki sayıyı doğrudan karşılaştırırsam rapora yüzde 97 düşüş yazarım. Bu yüzden raporda her oyunun puanını önce kendi ölçeğine göre 100 üzerinden hesaplıyorum.',
    },
    {
      type: 'p',
      text: 'Diyelim ki bir danışan aynı oyundan üç seansta sırasıyla 60, 85 ve 70 puan aldı. En yüksek puan 85, son puan 70. Peki puanlar artıyor mu, düşüyor mu?',
    },
    {
      type: 'p',
      text: 'Rapora yazdığım kural, seçilen dönemde en az üç kayıt varsa ilk ve son puanı karşılaştırıyor. Aradaki artış 4 puanı geçiyorsa “artıyor” yazıyor. Örnekte 60’tan 70’e çıkıldığı için ok yukarıyı gösteriyor. Son iki seansa bakan biri ise 15 puanlık düşüş görüyor.',
    },
    {
      type: 'quote',
      text: '“İlk seanstan bu yana 10 puan arttı” desem hangi iki sayıyı karşılaştırdığım anlaşılırdı. “Artıyor” deyince aradaki 85’i de hesaba katmışım gibi okunuyor.',
    },

    { type: 'h2', text: 'Şema her hafta değişti, migration yazmadım' },
    {
      type: 'p',
      text: 'Danışan tablosuna daha ilk hafta doğum tarihi, etiketler, zorluk düzeyi ve arşivleme tarihi ekledim. Her değişiklik için ayrı bir geçiş dosyası hazırlamak yerine, şemayı kuran SQL komutlarını tekrar çalıştırabileceğim bir listede topladım.',
    },
    {
      type: 'p',
      text: 'Terapistin uzmanlık alanı iyi bir örnek. Aşağıdaki kodda `specialty` iki kez geçiyor. İlk satırlarda yeni bir tablo kuruyorum. Son satır ise eski sürümden kalan bir tabloda bu sütun eksikse onu ekliyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'src/lib/server/platform-db.ts',
      text: `const SCHEMA_QUERIES = [
  "CREATE EXTENSION IF NOT EXISTS pgcrypto",
  \`CREATE TABLE IF NOT EXISTS therapist_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    display_name TEXT NOT NULL UNIQUE,
    clinic_name TEXT,
    specialty TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )\`,
  "ALTER TABLE therapist_profiles ADD COLUMN IF NOT EXISTS specialty TEXT",
  // ...
];`,
    },
    {
      type: 'p',
      text: '`IF NOT EXISTS` yalnızca sütunun varlığına bakıyor. Sütun zaten varsa komut, veri tipi beklediğimden farklı olsa bile hiçbir şey yapmıyor. Eski kayıtların biçimini değiştirmem gerektiğinde ayrıca SQL yazmam gerekiyor.',
    },

    { type: 'h2', text: 'Ne öğrendim?' },
    {
      type: 'p',
      text: 'Bir sütunu sonradan ekleyebiliyorum. Aylar önce kaydettiğim “Bu hafta daha kolay yaptı” cümlesinin kime ait olduğunu ise hiçbir SQL sorgusu söyleyemez.',
    },
    {
      type: 'p',
      text: 'Bugün o ilk sohbete dönebilsem terapistle birlikte örnek bir seans notu okurdum. Sonra “Bir sonraki görüşmeye hazırlanırken bu sayfada ilk nereye bakıyorsun?” diye sorardım.',
    },
  ],
}

export default post
