import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bilmedigim-meslege-arac-yazmak',
  tag: 'Ürün',
  title: 'Bilmediğim Bir Mesleğe Araç Yazmak',
  excerpt:
    'Mimio’yu yazmaya başladığımda ergoterapistin ne iş yaptığını tam bilmiyordum. Seans notunu yanlış kurdum, altı gün sonra düzelttim. Bir kararımdan da hala emin değilim.',
  date: '2026-08-06',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'Mimio’nun ilk sürümünde seans notu için tek bir metin kutusu vardı ve bana yeterli görünüyordu. Meğer ergoterapistlerin not tutarken kullandığı yerleşik bir biçim varmış. Altı gün sonra o kutunun yanına dört ayrı alan ekledim.',
    },
    {
      type: 'p',
      text: 'Fikir bir ergoterapistle sohbet ederken çıkmıştı. Seansta oynatılan küçük oyunların sonuçları deftere elle yazılıyordu, doğrudan danışanın dosyasına düşse iyi olurdu. Ben de bunu basit bir kayıt işi sanmıştım.',
    },

    { type: 'h2', text: 'Terapistin Masasındaki İş', id: 'panelde-neler-var' },
    {
      type: 'p',
      text: 'Terapist her danışan için bir profil açıyor. Profilde yaş grubu, çalışılacak beceriler ve danışanın hangi işi ne kadar yardımla yapabildiği yazıyor. Haftalık planı bu dosyaya bakarak hazırlıyor, seansta oynatacağı oyunu da buradan açıyor. Şimdilik yedi oyun var.',
    },
    {
      type: 'features',
      items: [
        {
          title: 'Sıra Hafızası',
          text: 'Bloklara gösterilen sırayla dokunmak',
          glyph: 'sira',
        },
        {
          title: 'Kart Eşle',
          text: 'Kartların yerini hatırlayıp eşlerini bulmak',
          glyph: 'kart',
        },
        {
          title: 'Mavi Nabız',
          text: 'Hedeflere hızlı ve isabetli dokunmak',
          glyph: 'hedef',
        },
        {
          title: 'Komut Rotası',
          text: 'Yönergeyi izleyip gerektiğinde durmak',
          glyph: 'rota',
        },
        {
          title: 'Fark Avcısı',
          text: 'İki görsel arasındaki farkları bulmak',
          glyph: 'fark',
        },
        {
          title: 'Hedef Tarama',
          text: 'Benzer şekiller arasından hedefi seçmek',
          glyph: 'tarama',
        },
        {
          title: 'Dizi Mantık',
          text: 'Örüntünün eksik parçasını tamamlamak',
          glyph: 'dizi',
        },
      ],
    },
    {
      type: 'p',
      text: 'Sıra Hafızası’nda ekrandaki bloklar sırayla yanıyor, oyuncu da aynı sırayı tekrarlıyor. Oyun, doğru tekrarlanan dizinin uzunluğunu kaydedebiliyor ama danışanın o sırada yardım alıp almadığını bilemiyor. Onu terapistin yazması gerekiyor, dolayısıyla not kısmı en az oyunlar kadar önemli.',
    },

    { type: 'h2', text: 'Koymadığım Araçlar', id: 'nasil-kurdum' },
    {
      type: 'p',
      text: 'Panel Next.js 15 ve TypeScript ile yazıldı, veriler Neon üzerindeki PostgreSQL’de duruyor. Ziyaretçi analizi ve hata izleme araçlarını ise bilerek koymadım.',
    },
    {
      type: 'p',
      text: 'Hata izleme araçları sayfada bir şey patladığında o anki verinin bir kısmını kendi sunucularına yollayabiliyor. Bu panelde o veri bir çocuğun adı ya da seans notu olabilir. Hataları biraz geç öğrenmeyi buna tercih ettim.',
    },

    { type: 'h2', text: 'Hazır Bir Not Biçimi: SOAP', id: 'meslegin-kendi-dili-vardi-soap' },
    {
      type: 'p',
      text: 'SOAP adını dört bölümün baş harflerinden alıyor. Terapist notunu da bu sırayla yazıyor.',
    },
    {
      type: 'features',
      items: [
        {
          title: 'Subjective',
          text: 'Danışan ya da ailesi ne anlattı?',
          letter: 'S',
        },
        {
          title: 'Objective',
          text: 'Terapist seansta ne gözlemledi, ne ölçtü?',
          letter: 'O',
        },
        {
          title: 'Assessment',
          text: 'Terapist bunları nasıl değerlendiriyor?',
          letter: 'A',
        },
        {
          title: 'Plan',
          text: 'Bir sonraki adım ne?',
          letter: 'P',
        },
      ],
    },
    {
      type: 'p',
      text: 'Aile “evde artık tek başına giyinebiliyor” dediyse bu S’ye yazılıyor. Terapist seansta danışanın düğmeyi üçüncü denemede iliklediğini gördüyse bunu O’ya yazıyor. Benim tek kutumda ailenin anlattığı, terapistin gördüğü ve terapistin yorumu aynı cümlenin içinde karışabiliyordu. Bir ay sonra dosyayı açan biri de hangisinin gözlem olduğunu anlayamazdı.',
    },
    {
      type: 'p',
      text: 'Eski kutuyu kaldırmadım. On dakikalık bir görüşmeden sonra dört alan doldurmak zorunda kalan biri büyük ihtimalle hiç not yazmaz.',
    },
    {
      type: 'quote',
      text: 'Bir mesleğe araç yazacaksan önce o işi yapanların kullandığı kelimeleri öğren.',
    },

    { type: 'h2', text: 'Emin Olmadığım Dört Puan', id: 'her-oyun-bir-kayit-birakiyor' },
    {
      type: 'p',
      text: 'Her oyunun en iyi puanını, son puanını, kaç seans oynandığını ve en son ne zaman oynandığını tutuyorum.',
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
      text: 'Yalnızca en iyi puanı saklasam herkes sürekli iyileşiyormuş gibi görünürdü. Yalnızca son puanı saklasam da kötü geçen tek bir gün bütün tabloyu bozardı. İkisini yan yana koyunca danışanın iyi gününde ne yaptığını da bugün ne yaptığını da görebiliyorsun. Oyunların puanları farklı ölçeklerde, Kart Eşle’de 280, Sıra Hafızası’nda 9 alınabiliyor. Bu yüzden grafikte hepsini 100 üzerinden gösteriyorum.',
    },
    {
      type: 'p',
      text: 'Raporda bir de ok var. Dönem içinde bir oyundan en az üç kayıt varsa ilk ve son puanı yine 100 üzerinden karşılaştırıyor. Puan 4’ten fazla yükselmişse “artıyor”, 4’ten fazla düşmüşse “düşüyor”, arada kalmışsa “stabil” yazıyor.',
    },
    {
      type: 'p',
      text: 'O 4 sayısını bir terapiste sormadım, kendim seçtim. Üç seansta 60, 85 ve 70 alan biri için ok yukarıyı gösteriyor, halbuki son seansta 15 puan düşmüş. Üstelik bu rapor aileye de gidebiliyor. Projede içime en az sinen yer burası. Eşiği bir terapistin belirlemesi ya da okun hiç olmaması daha doğru olurdu.',
    },

    { type: 'h2', text: 'Migration Yazmadım', id: 'sema-her-hafta-degisti-migration-yazmadim' },
    {
      type: 'p',
      text: 'Alanı bilmediğim için tabloları da baştan doğru kuramadım. İlk commit’ten bir hafta sonra danışan tablosuna doğum tarihi, etiketler, zorluk düzeyi ve arşiv tarihi eklenmişti. Her değişiklikte ayrı bir migration dosyası üretmekle uğraşmadım, kaç kez çalışırsa çalışsın aynı sonucu veren SQL komutlarını tek bir listede topladım.',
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
      text: '`specialty` burada iki kez geçiyor. Veri tabanı sıfırdan kuruluyorsa sütun `CREATE TABLE` satırından geliyor. Eski kurulumda tablo zaten olduğu için o satır atlanıyor ve sütunu sondaki komut ekliyor.',
    },
    {
      type: 'p',
      text: 'Bu yöntem her işi görmüyor. `IF NOT EXISTS` sütunun yalnızca adına bakıyor, tipi yanlış olsa da bir şey demeden geçiyor. Sütun silmem ya da tip değiştirmem gerekirse elle SQL yazıyorum.',
    },
    {
      type: 'compare',
      label: 'Aynı Geliştirici, Aynı Veri Tabanı, İki Ayrı Karar',
      before: { label: 'Mimio, 6 tablo', value: 'Düz SQL' },
      after: { label: 'Açılış Zili, 61 tablo', value: 'Drizzle' },
      note: 'Açılış Zili’nde aynı tabloyu birçok yerden okuyorum, tip tablodan geldiği için hatayı derlerken görüyorum. Mimio’da tipleri elle yazıyorum, sütun adını yanlış yazarsam bunu ancak sorgu çalışınca öğreniyorum. Altı tablo için bu bana yetiyor.',
    },

    { type: 'h2', text: 'Erken Öğrenmem İyi Oldu', id: 'ne-ogrendim' },
    {
      type: 'p',
      text: 'SOAP’u altıncı günde öğrendiğim için ucuz atlattım. Altı ay sonra öğrenseydim gözlemle yorumun birbirine karıştığı yüzlerce not birikmiş olabilirdi ve onları sonradan ayırmanın kolay bir yolu yok.',
    },
    {
      type: 'p',
      text: 'Puanlar da her şeyi anlatmıyor zaten. Bir danışan iki hafta üst üste aynı puanı alır ama ikinci hafta oyunu ilk kez yardımsız bitirmiştir. Bu büyük bir gelişme ve grafikte görünmüyor, ancak terapist o gün nota yazdıysa haberin oluyor.',
    },
  ],
}

export default post
