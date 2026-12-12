import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bilmedigim-meslege-arac-yazmak',
  tag: 'Ürün',
  title: 'Mimio ile Ergoterapi Seanslarını Takip Etmek',
  excerpt:
    'Mimio’da her oyunun sonucu danışanın dosyasına kaydediliyor. Oyun sonuçlarıyla seans notlarını nasıl bir araya getirdiğimi anlattım.',
  date: '2026-08-06',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Mimio’yu çocuklarla ve yetişkinlerle çalışan ergoterapistler için geliştirdim. Terapist aynı panelde haftalık programını hazırlıyor, seans sırasında bir oyun açıyor ve oyun bittiğinde sonucu danışanın dosyasında görebiliyor.',
    },
    {
      type: 'p',
      text: 'Fikir bir ergoterapistle konuşurken ortaya çıktı. Seansta kullanılan oyunların sonuçlarını her seferinde elle kaydetmek yerine doğrudan danışanın dosyasına aktarmak istiyorduk. Benim için işin en önemli kısmı, terapistin bir sonraki seansa hazırlanırken bu kayıtlardan nasıl yararlandığını anlamaktı.',
    },

    { type: 'h2', text: 'Panelde neler var?' },
    {
      type: 'p',
      text: 'Terapist her danışan için bir profil oluşturuyor. Bu profile yaş grubunu, çalışmak istediği becerileri ve danışanın hangi işleri ne kadar yardımla yapabildiğini yazıyor. Haftalık planda etkinlikleri günlere dağıtıyor. Oyunları da aynı dosyadan açıyor.',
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
      text: 'Örneğin Sıra Hafızası’nda ekrandaki bloklar sırayla yanıyor. Oyuncu aynı sırayı tekrarlamaya çalışıyor. Oyun, oyuncunun ne kadar uzun bir diziyi doğru tekrarladığını kaydediyor. Terapist de danışanın o sırada yardım alıp almadığını seans notuna ekleyebiliyor.',
    },

    { type: 'h2', text: 'Nasıl kurdum?' },
    {
      type: 'p',
      text: 'Paneli Next.js 15 ve TypeScript ile yazdım. Arayüzde Tailwind CSS 4 ve Framer Motion kullandım. Danışan profillerini, seans notlarını ve oyun sonuçlarını Neon üzerinde çalışan PostgreSQL veri tabanında tutuyorum.',
    },
    {
      type: 'p',
      text: 'Formlarda danışan adları ve seans notları yer alıyor. Bir hata raporuna form içeriğinin de eklenmesi ihtimalini göz önünde bulundurarak bu sürümde üçüncü taraf analiz ve hata izleme araçları kullanmadım.',
    },

    { type: 'h2', id: 'meslegin-kendi-dili-vardi-soap', text: 'SOAP formatında seans notları' },
    {
      type: 'p',
      text: 'İlk sürümde seans notu için tek bir metin kutusu vardı. Terapistin notlarını nasıl tuttuğunu öğrenince panele SOAP formatını da ekledim. Bu formatta bir seans kaydı dört bölümden oluşuyor.',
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
      text: 'Örneğin aile, çocuğun evde bir etkinliği artık tek başına yapabildiğini söylüyorsa terapist bunu ilk alana yazıyor. Seansta aynı etkinliği kaç denemede tamamladığını ise ikinci alana kaydediyor. Bir ay sonra dosyayı açtığında ailenin aktardıklarıyla kendi gözlemlerini ayrı ayrı okuyabiliyor.',
    },
    {
      type: 'p',
      text: 'Kısa bir hatırlatma yazmak için dört alanı da açmaya gerek yok. Terapist isterse ilk sürümdeki serbest metin alanını kullanabiliyor.',
    },

    { type: 'h2', id: 'her-oyun-bir-kayit-birakiyor', text: 'İlerleme raporunu nasıl hazırlıyorum?' },
    {
      type: 'p',
      text: 'Bir danışanın dosyasında her oyun için en iyi puanı, son puanı, toplam seans sayısını ve oyunun en son ne zaman oynandığını gösteriyorum. Sunucudan gelen bu özetin TypeScript’teki karşılığı `RemoteScoreSummary`.',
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
      text: 'Raporu hazırlarken her oyunun kendi puanlama sistemini dikkate almam gerekti. Örneğin Kart Eşle’de 280, Sıra Hafızası’nda 9 puan alınabiliyor. Grafiği çizerken her oyunun sonucunu kendi ölçeğine göre 100 üzerinden hesaplıyorum.',
    },
    {
      type: 'p',
      text: 'Seçilen dönemde en az üç kayıt varsa raporda ilk ve son puanı karşılaştırıyorum. Aradaki artış 4 puanı geçtiğinde grafik yukarı yönlü bir ok gösteriyor.',
    },
    {
      type: 'p',
      text: 'Bu hesabın bir sınırı var. Üç seansta sırasıyla 60, 85 ve 70 puan alan birinin son puanı ilkine göre 10 puan yüksek, bir önceki seansa göre ise 15 puan düşük. Ok yalnızca dönemin başıyla sonunu karşılaştırıyor. Aradaki değişimi görmek için tek tek seanslara bakmak gerekiyor.',
    },

    { type: 'h2', id: 'sema-her-hafta-degisti-migration-yazmadim', text: 'Veri tabanına yeni alanlar eklemek' },
    {
      type: 'p',
      text: 'İlk haftalarda danışan tablosuna doğum tarihi, etiketler, zorluk düzeyi ve arşivleme tarihi gibi alanlar ekledim. Yeni bir veri tabanı kurarken de mevcut bir kurulumu güncellerken de çalıştırabileceğim SQL komutlarını tek listede topladım.',
    },
    {
      type: 'p',
      text: 'Terapist profilindeki uzmanlık alanı (`specialty`) bu yüzden aşağıdaki listede iki kez geçiyor. Yeni bir tablo oluştururken bu sütunu baştan ekliyorum. Son satır ise önceki sürümden kalan bir tabloda sütun eksikse onu ekliyor.',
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
      text: 'Mimio’yu yazarken oyun sonuçlarını kaydetmek kadar seans notlarını o sonuçlarla ilişkilendirmenin de önemli olduğunu öğrendim. Bir danışan aynı oyundan iki hafta üst üste aynı puanı almış olabilir. İkinci seferde oyunu yardım almadan tamamladıysa bu farkı ancak o günün notunu okuyunca görebiliyorum.',
    },
  ],
}

export default post
