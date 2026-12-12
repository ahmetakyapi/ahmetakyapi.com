import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'bilmedigim-meslege-arac-yazmak',
  tag: 'Ürün',
  title: 'Mimio’da Bir Not Kutusu Neden Dört Alana Dönüştü?',
  excerpt:
    'Bir ergoterapist için seans paneli yazarken bir notun neleri ayırması gerektiğini ve oyun skoruna “artıyor” demenin neden içime sinmediğini öğrendim.',
  date: '2026-08-06',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Mimio’nun ilk sürümünde seans notu için kocaman bir metin kutusu vardı. Veritabanında da tek sütun. Danışan ne anlattı, terapist ne gözlemledi, bir sonraki seansta ne yapacaklar? Bu üç sorunun da cevabını aynı kutuya sığdırmışım.',
    },
    {
      type: 'p',
      text: 'İşe bir ergoterapistle sohbet ettikten sonra başladım. Seansta oynanan oyunun sonucu doğrudan danışanın dosyasına gitsin istiyorduk. O zamanlar ergoterapi hakkında çok az şey biliyordum. Not kutusundaki eksiği de ancak terapistin kayıtları nasıl tuttuğunu öğrenince fark ettim.',
    },

    { type: 'h2', text: 'Panelde Neler Var' },
    {
      type: 'steps',
      items: [
        {
          title: 'Danışanlar',
          text: 'Terapist profil açarken danışanın yaş grubunu, hedefini ve bağımsızlık düzeyini kaydediyor. Etiketlerle benzer kayıtları bir arada görebiliyor.',
        },
        {
          title: 'Haftalık Plan',
          text: 'Terapist her danışan için o hafta uygulayacağı etkinlikleri ve oyunları günlere dağıtıyor.',
        },
        {
          title: 'Terapi Oyunları',
          text: 'Oyun bittiğinde puan, süre ve hata sayısı danışanın dosyasına ekleniyor.',
        },
        {
          title: 'Seans Notları',
          text: 'Terapist seans gözlemlerini serbest metin olarak yazabiliyor ya da SOAP biçiminde kaydedebiliyor.',
        },
        {
          title: 'İlerleme Raporu',
          text: 'Rapor bir oyunun son puanını ve o ana kadarki en yüksek puanı yan yana gösteriyor.',
        },
      ],
    },
    {
      type: 'table',
      head: ['Oyun', 'Oyunda ne yapılıyor?'],
      rows: [
        ['Sıra Hafızası', 'Görülen sırayı tekrar etmek'],
        ['Kart Eşle', 'Aynı kartların yerlerini hatırlamak'],
        ['Mavi Nabız', 'Hedeflere hızlı ve isabetli dokunmak'],
        ['Komut Rotası', 'Yönergeyi takip etmek, gerektiğinde durmak'],
        ['Fark Avcısı', 'Görseldeki farkları bulmak'],
        ['Hedef Tarama', 'Kalabalık bir alanda hedefi seçmek'],
        ['Dizi Mantık', 'Örüntüyü tamamlamak'],
      ],
    },
    {
      type: 'p',
      text: 'Örneğin Sıra Hafızası’nı tasarlarken Corsi blok görevinden esinlendim. Oyunda kaydettiğim puan, danışanın o turda ne yaptığını anlatıyor. Bu puanın seans açısından ne anlama geldiğini terapist kendi gözlemleriyle değerlendiriyor.',
    },

    { type: 'h2', text: 'Nasıl Kurdum' },
    {
      type: 'p',
      text: 'Arayüzü Next.js 15 ve TypeScript ile yazdım. Stiller için Tailwind CSS v4, hareketler için Framer Motion kullandım. Veriler Neon üzerinde PostgreSQL’de duruyor. Sunucudaki sorguları HTTP sürücüsüyle gönderiyorum.',
    },
    {
      type: 'p',
      text: 'Hata ayıklarken kullanacağım araçları da düşünmem gerekti. Bir hata raporuna yanlışlıkla danışanın adı veya seans notu girebilirdi. Panelin bu sürümüne üçüncü taraf analiz ve hata izleme betiği eklemedim.',
    },

    { type: 'h2', text: 'Mesleğin Kendi Dili Vardı: SOAP' },
    {
      type: 'p',
      text: 'SOAP biçimiyle tanışınca kutunun neden yetmediğini anladım. Bir notun içinde kimin ne söylediğini ve terapistin bundan nasıl bir sonuç çıkardığını sonradan ayırt edebilmek gerekiyordu.',
    },
    {
      type: 'table',
      head: ['Harf', 'Ne Yazılır', 'Kim Söylüyor'],
      rows: [
        ['S · Subjective', 'Danışanın ya da ailesinin anlattıkları', 'Danışan veya ailesi'],
        ['O · Objective', 'Seansta gözlenen ve ölçülenler', 'Terapist'],
        ['A · Assessment', 'Bu ikisinden çıkan değerlendirme', 'Terapist'],
        ['P · Plan', 'Bir sonraki adım', 'Terapist'],
      ],
    },
    {
      type: 'p',
      text: 'Örneğin aile evde oyunun daha kolay geldiğini anlatabilir. Terapist de seansta kaç deneme yapıldığını kaydedebilir. Bunları iki ayrı yerde görünce yorumun hangi gözleme dayandığını takip etmek kolaylaşıyor. Kısa not bırakmak isteyenler için serbest metin alanını da korudum.',
    },
    {
      type: 'quote',
      text: 'Ben notun uzunluğunu düşünmüşüm. Terapistin ise aynı notu haftalar sonra nasıl okuyacağını sormam gerekiyormuş.',
    },

    { type: 'h2', text: 'Her Oyun Bir Kayıt Bırakıyor' },
    {
      type: 'p',
      text: 'Oyun bittikten sonra raporda o oyunun kaç kez oynandığını, son oynanma tarihini, en iyi puanı ve son puanı birlikte gösteriyorum.',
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
      text: 'Bir oyuncunun art arda 60, 85 ve 70 puan aldığını düşün. Yalnızca en iyi puanı göstersem son seansı atlamış olurum. Sadece 70 yazsam daha önce 85 aldığını göremezsin.',
    },
    {
      type: 'p',
      text: 'İlk sürümde en az üç seansı olan birinin ilk ve son puanını karşılaştırıp “artıyor”, “düşüyor” ya da “sabit” yazdırdım. Bu örnekte sonuç “artıyor” olacaktı. Oysa son iki tur arasında 15 puanlık düşüş var. Üstelik değişim eşiğini ben seçmiştim. Bir arayüz kararının raporda bu kadar kesin görünmesi hâlâ içime sinmiyor.',
    },

    { type: 'h2', text: 'Şema Her Hafta Değişti, Migration Yazmadım' },
    {
      type: 'p',
      text: 'Danışan tablosunu tasarlarken hangi alanlara ihtiyaç duyacağımı kestiremedim. Zorluk düzeyi, arşivleme tarihi, etiketler ve doğum tarihi daha ilk hafta içinde eklendi. O aşamada her değişiklik için ayrı bir geçiş dosyası hazırlamadım.',
    },
    {
      type: 'p',
      text: 'Her yayımdan önce aynı SQL komutlarını sırayla çalıştırıyordum. Örneğin aşağıdaki listenin son satırı, tablo daha önce oluşturulmuş olsa bile eksik uzmanlık sütununu ekliyor.',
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
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )\`,
  // Tablo zaten varsa CREATE atlanır, kolon eklemesi yine de çalışır.
  "ALTER TABLE therapist_profiles ADD COLUMN IF NOT EXISTS specialty TEXT",
  // ...
]`,
    },
    {
      type: 'p',
      text: 'Sorguları yer tutucularla yazdım, dönen satırların tiplerini elle tanımladım. Bunun bir bedeli var. Sütun adındaki yazım hatasını sorguyu çalıştırana kadar göremeyebiliyorum. Üstelik `IF NOT EXISTS` var olan bir sütunun tipini kontrol etmiyor. Tip değiştirmek veya eski veriyi taşımak için ayrıca SQL yazmam gerekiyor.',
    },
    {
      type: 'compare',
      label: 'İki projede veritabanı tercihleri',
      before: { label: 'Mimio', value: 'Düz SQL' },
      after: { label: 'Açılış Zili', value: 'Drizzle' },
      note: 'Açılış Zili’nde aynı tabloyu daha çok ekranda okuyorum. Dönüş tiplerinin şemadan türemesi, bir alan değiştiğinde nerelere bakacağımı bulmayı kolaylaştırıyor.',
    },

    { type: 'h2', text: 'Ne Öğrendim' },
    {
      type: 'p',
      text: 'Bir sütun eklemek birkaç satır SQL. Aylar önce yazılmış tek parça bir notu sonradan okuyup hangi cümleyi ailenin, hangisini terapistin söylediğini ayırmak çok daha zor.',
    },
    {
      type: 'p',
      text: 'Bugün o ilk sohbete dönebilsem bir örnek seans notunu açıp terapistle birlikte okurdum. Hangi alanı ekleyeceğimi düşünmeden önce, bir sonraki seansa hazırlanırken ilk nereye baktığını sorardım.',
    },
  ],
}

export default post
