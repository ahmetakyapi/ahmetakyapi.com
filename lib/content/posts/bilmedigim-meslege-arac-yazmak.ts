import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bilmedigim-meslege-arac-yazmak',
  tag: 'Ürün',
  title: 'Bilmediğim Bir Mesleğe Araç Yazmak',
  excerpt:
    'Mimio’yu yazmaya başladığımda ergoterapistin ne iş yaptığını tam bilmiyordum. İlk hatamı seans notunda yaptım, bir kararımdan ise hala emin değilim.',
  date: '2026-08-06',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: 'Mimio’nun ilk sürümünde seans notu için tek bir metin kutusu vardı. Bana yeterli görünüyordu. Altı gün sonra o kutunun yanına dört ayrı alan ekledim, çünkü ergoterapistlerin not tutarken kullandığı yerleşik bir biçim varmış ve ben bunu bilmeden araç yazmaya oturmuşum.',
    },
    {
      type: 'p',
      text: 'Fikir bir ergoterapistle sohbetten çıkmıştı. Seansta oynatılan küçük oyunların sonuçları deftere elle yazılıyordu. Sonuç doğrudan danışanın dosyasına düşse iyi olurdu. Kulağa basit bir kayıt işi gibi geliyordu.',
    },

    { type: 'h2', text: 'Terapistin Masasındaki İş', id: 'panelde-neler-var' },
    {
      type: 'p',
      text: 'Terapist her danışan için bir profil açıyor: yaş grubu, çalışılacak beceriler, hangi işi ne kadar yardımla yapabildiği. Haftalık planı bu dosyadan hazırlıyor, seansta oynatacağı oyunu da buradan açıyor. Yedi oyun var.',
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
      text: 'Sıra Hafızası’nda ekrandaki bloklar sırayla yanıyor, oyuncu aynı sırayı tekrarlıyor. Oyun ne kadar uzun bir diziyi doğru tekrarladığını kaydediyor. Danışanın o sırada yardım alıp almadığını ise bilemez. Onu ancak terapist yazabilir. Panelin asıl zor kısmı da burada başlıyor.',
    },

    { type: 'h2', text: 'Koymadığım Araçlar', id: 'nasil-kurdum' },
    {
      type: 'p',
      text: 'Panel Next.js 15 ve TypeScript ile yazıldı, veriler Neon üzerindeki PostgreSQL’de. İki şeyi bilerek koymadım: ziyaretçi analizi ve hata izleme.',
    },
    {
      type: 'p',
      text: 'Hata izleme araçları sayfada bir şey patladığında o anki verinin bir kısmını kendi sunucularına yollayabiliyor. Bu panelde o veri bir çocuğun adı ve seans notu olabilir. Hataları daha geç öğrenmeyi göze aldım.',
    },

    { type: 'h2', text: 'Hazır Bir Not Biçimi: SOAP', id: 'meslegin-kendi-dili-vardi-soap' },
    {
      type: 'p',
      text: 'SOAP dört harften oluşuyor ve terapistin düşünme sırasını izliyor.',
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
      text: 'Aile “evde artık tek başına giyinebiliyor” dediyse bu S’ye yazılıyor. Terapist seansta düğmeyi üçüncü denemede iliklediğini gördüyse O’ya. İkisi aynı şey değil. Benim tek kutumda ailenin anlattığı, terapistin gördüğü ve terapistin yorumu aynı cümlede birbirine karışabiliyordu. Bir ay sonra dosyayı açan biri hangisinin gözlem olduğunu ayıramazdı.',
    },
    {
      type: 'p',
      text: 'Eski kutuyu kaldırmadım. On dakikalık bir görüşmenin ardından dört alan doldurmak zorunda kalan biri büyük ihtimalle hiçbir şey yazmaz.',
    },
    {
      type: 'quote',
      text: 'Bir mesleğe araç yazıyorsan o meslek kavramlarına çoktan ad vermiştir. Önce o adları öğren.',
    },

    { type: 'h2', text: 'Emin Olmadığım Dört Puan', id: 'her-oyun-bir-kayit-birakiyor' },
    {
      type: 'p',
      text: 'Her oyun için en iyi ve son puanı, seans sayısını ve son oynanma tarihini tutuyorum.',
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
      text: 'Yalnızca en iyi puanı saklasam herkes sürekli iyileşiyor görünürdü. Yalnızca son puanı saklasam da kötü geçen bir gün bütün tabloyu bozardı. İkisi yan yana durunca “iyi gününde ne yapıyor, bugün ne yaptı” sorusu cevap buluyor. Oyunların puanları farklı ölçeklerde, Kart Eşle’de 280, Sıra Hafızası’nda 9 alınabiliyor. Grafikte hepsini 100 üzerinden gösteriyorum.',
    },
    {
      type: 'p',
      text: 'Raporda bir de ok var. Dönem içinde bir oyundan en az üç kayıt varsa ilk ve son puanı yine 100 üzerinden karşılaştırıyor. Fark 4 puanı geçerse “artıyor”, 4 puandan fazla düşmüşse “düşüyor”, arada kalırsa “stabil” yazıyor.',
    },
    {
      type: 'p',
      text: 'O dördü bir terapist belirlemedi, ben seçtim. Üç seansta 60, 85 ve 70 alan biri için ok yukarıyı gösteriyor, oysa son seansta 15 puan düşmüş. Ve bu rapor aileye gidebiliyor. Projede en az rahat olduğum satır bu. Doğrusu, eşiği bir terapistin belirlemesi ya da okun hiç olmaması.',
    },

    { type: 'h2', text: 'Migration Yazmadım', id: 'sema-her-hafta-degisti-migration-yazmadim' },
    {
      type: 'p',
      text: 'Alanı bilmediğim için tablolarla ilgili tahminlerim de tutmadı. İlk commit’in üstünden bir hafta geçtiğinde danışan tablosuna doğum tarihi, etiketler, zorluk düzeyi ve arşiv tarihi eklenmişti. Her değişiklikte ayrı bir migration dosyası üretmek yerine, kaç kez çalışırsa çalışsın aynı sonucu veren SQL komutlarını tek listede topladım.',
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
      text: '`specialty` iki kez geçiyor. Sıfırdan kurulan veri tabanı onu `CREATE TABLE` satırından alıyor. Eski kurulumda tablo zaten var, o satır atlanıyor ve sütunu son komut ekliyor.',
    },
    {
      type: 'p',
      text: 'Bu kolaylığın sınırı belli: `IF NOT EXISTS` sütunun yalnızca adına bakıyor. Tipi yanlışsa sessizce geçiyor. Sütun silmek ya da tip değiştirmek için elle SQL yazmam gerekiyor.',
    },
    {
      type: 'compare',
      label: 'Aynı Geliştirici, Aynı Veri Tabanı, İki Ayrı Karar',
      before: { label: 'Mimio, 6 tablo', value: 'Düz SQL' },
      after: { label: 'Açılış Zili, 61 tablo', value: 'Drizzle' },
      note: 'Açılış Zili’nde aynı tabloyu birçok yerden okuyorum, tipin tablodan gelmesi hatayı derlemede yakalıyor. Mimio’da tipleri elle yazıyorum. Sütun adını yanlış yazarsam bunu ancak sorgu çalışınca görüyorum, altı tabloda buna razıyım.',
    },

    { type: 'h2', text: 'Altı Gün Şanstı', id: 'ne-ogrendim' },
    {
      type: 'p',
      text: 'SOAP’u altıncı günde öğrendiğim için ucuz atlattım. Altı ay sonra öğrenseydim elimde gözlemle yorumun birbirine karıştığı yüzlerce not olurdu ve onları ayıracak bir komut yok.',
    },
    {
      type: 'p',
      text: 'Bir danışan iki hafta üst üste aynı puanı almış olabilir. İkinci hafta oyunu ilk kez yardımsız bitirdiyse bu büyük bir fark ve puanda görünmüyor. Bu farkı ancak terapistin o gün nota yazdığı cümle gösteriyor.',
    },
  ],
}

export default post
