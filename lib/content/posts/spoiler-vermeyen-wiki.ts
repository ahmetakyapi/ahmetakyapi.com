import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'spoiler-vermeyen-wiki',
  tag: 'Ürün',
  title: 'One Piece Hub’da React ile Spoiler Koruması',
  excerpt:
    'Okur nerede kaldığını seçtiğinde sonraki hikâyeleri gizliyorum. Seçimi tüm kartlarla paylaşmak için React Context kullandım.',
  date: '2026-09-01',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'One Piece Hub’ı bölümleri sırayla takip edebilmek, karakterlere ve aralarındaki ilişkilere Türkçe bir kaynaktan bakabilmek için geliştirdim. Rehberi kullanırken en çok dikkat ettiğim konu, henüz izlemediğim bir bölümde neler olacağını yanlışlıkla öğrenmemekti.',
    },
    {
      type: 'p',
      text: 'Bir sonraki hikâyenin adı ya da kapak görseli bile bazen kimin kiminle karşılaşacağını belli ediyor. Bu yüzden okurun nerede kaldığını seçebildiği bir menü ekledim. Seçimin ardından listedeki sonraki kartların başlıklarını, özetlerini ve görsellerini gizliyorum.',
    },

    { type: 'h2', text: 'Sitede neler var?' },
    {
      type: 'p',
      text: 'One Piece’te aynı hikâyeyi anlatan bölümlere topluca “ark”, birbirini tamamlayan birkaç arka da “saga” deniyor. Rehberde bölümleri bu sıraya göre düzenledim. Her arkın sonunda o kısımla ilgili bir de bilgi yarışması var.',
    },
    {
      type: 'p',
      text: 'Karakter sayfalarında her karakterin tayfasına, ödül geçmişine ve hikâyeye ilk kez nerede katıldığına yer verdim. Şeytan meyveleri, mekânlar ve önemli karşılaşmalar için ayrı sayfalar hazırladım. Hepsine ⌘K ya da Ctrl+K ile açılan arama kutusundan ulaşmak mümkün.',
    },

    { type: 'h2', text: 'Nasıl kurdum?' },
    {
      type: 'p',
      text: 'Siteyi Next.js 14 ve TypeScript ile yazdım. Arkları, karakterleri ve yarışma sorularını TypeScript dosyalarında tutuyorum. Böylece bir özette yaptığım değişiklikleri Git üzerinden takip edebiliyorum. Bir karaktere zorunlu bir alan eklemeyi unutursam derleme sırasında hata alıyorum.',
    },
    {
      type: 'p',
      text: 'Üye olmadan izlenen bölümleri işaretlemek mümkün. Bu durumda listeyi tarayıcıda saklıyorum. Hesabıyla giriş yapanların izleme geçmişini ve en iyi yarışma puanlarını Neon üzerindeki PostgreSQL veri tabanına kaydediyorum. Spoiler korumasını izleme geçmişinden ayrı tuttum. Bir bölümü işaretlemek hangi kartların gizleneceğini değiştirmiyor.',
    },

    { type: 'h2', id: 'okuyucuya-neredesin-diye-sormak', text: 'Okurun kaldığı yeri seçmesi' },
    {
      type: 'p',
      text: 'Son izlediğim bölümün numarasını her zaman hatırlamıyorum ama hangi hikâyede kaldığımı biliyorum. Menüde arkları saga başlıkları altında grupladım. Bir ark seçildiğinde koruma açılıyor. Okur seçimini kaybetmeden korumayı duraklatabiliyor.',
    },

    { type: 'h2', id: 'spoiler-nedir-kod-acisindan', text: 'Hangi kartların gizleneceğine nasıl karar veriyorum?' },
    {
      type: 'p',
      text: 'Arkları hikâyedeki sıralarına göre `ARCS` dizisinde tutuyorum. Her kart için ilgili arkın bu dizideki sırasını bulup okurun seçtiği arkın sırasıyla karşılaştırıyorum.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'hooks/useSpoilerGate.tsx',
      text: `const isSpoiler = useCallback((arcSlug: string | undefined) => {
  if (!active || !arcSlug) return false
  const targetIndex = ARCS.findIndex(a => a.slug === arcSlug)
  if (targetIndex === -1) return false
  return targetIndex > currentArcIndex
}, [active, currentArcIndex])`,
    },
    {
      type: 'p',
      text: 'Örneğin Alabasta’yı seçersem Alabasta ve öncesindeki kartlar açık kalıyor. Son satırda `>` kullandığım için yalnızca sonraki arklar gizleniyor. Bu da Alabasta’nın henüz ortasındaysam sonuyla ilgili bir ayrıntıyı görebileceğim anlamına geliyor.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: 'Bir kartta ark bilgisi eksikse ya da kayıtlı arkı listede bulamazsam fonksiyon `false` döndürüyor. Bu durumda kart açık kalıyor. O yüzden yeni içerik eklerken kartın doğru arkla eşleştiğini de kontrol etmek gerekiyor.',
    },

    { type: 'h2', text: 'React ile seçimi kartlar arasında paylaşmak', id: 'perde-aylarca-hicbir-seyi-ortmemis' },
    {
      type: 'p',
      text: 'İlk sürümde menüden bir ark seçtiğimde düğme güncelleniyor ama kartlar ancak sayfayı yenilediğimde gizleniyordu. Tarayıcıdaki `localStorage` kaydında yeni seçim görünüyordu.',
    },
    {
      type: 'p',
      text: 'Sorun `useSpoilerGate()` içinde kullandığım `useState` çağrısındaydı. Aynı hook’u hem menüde hem de 36 kartın her birinde çağırıyordum. React her çağrı için ayrı bir değer tutuyordu. Menüde seçimi değiştirince diğer 36 değer olduğu gibi kalıyordu.',
    },
    {
      type: 'p',
      text: 'Sayfayı yenileyince her kart ilk değerini `localStorage` üzerinden yeniden okuyordu. Menü ve kartlar ancak o zaman aynı seçimi gösteriyordu.',
    },
    {
      type: 'compare',
      label: 'Alabasta’yı seçtiğim anda',
      before: { label: 'Her kart kendi seçimini okuyor', value: 'Sonraki kartlar açık' },
      after: { label: 'Hepsi aynı seçimi okuyor', value: 'Sonraki kartlar gizli' },
      note: 'Sayfayı yenileyince iki sürümde de aynı sonuç görünüyordu.',
    },
    {
      type: 'p',
      text: 'Seçimi tek bir yerde, `SpoilerGateProvider` bileşeninde tutmaya başladım. Menü ve kartlar artık bu değeri React Context üzerinden okuyor. Menüdeki seçim değiştiği anda sayfayı yenilemeye gerek kalmadan kartlar da güncelleniyor.',
    },

    { type: 'h2', id: 'gizlenen-sey-nasil-gorunmeli', text: 'Gizli kartların tasarımı' },
    {
      type: 'p',
      text: 'İleride kaç ark kaldığı görülebilsin diye gizlenen kartları listede tuttum. Kartın başlığını, özetini ve görselini bulanıklaştırıyorum. Bölüm sayısını kaldırıp kartın üstüne “Spoiler” yazıyorum. Kartı açmak isteyen okur yalnızca o karta tıklayarak içeriğini görebiliyor.',
    },
    {
      type: 'p',
      text: 'Düzeltmem gereken bir ayrıntı hâlâ var. Kartın üzerinde gizlediğim saga adı, bağlantının `aria-label` metninde geçiyor. Ekran okuyucu bu adı seslendirebiliyor. Bağlantıya “Gizli kartı göster” gibi bir etiket vermek bu sorunu çözer.',
    },

    { type: 'h2', id: 'karakter-iliskileri-neden-cember', text: 'Karakter ilişkilerini çember üzerinde göstermek' },
    {
      type: 'p',
      text: 'Karakter ilişkileri sayfasında aile bağlarını, dostlukları ve rekabetleri ayrı ayrı incelemek mümkün. Filtreyi değiştirdiğimde aynı karakteri şemada tekrar aramak istemiyordum. Bu yüzden karakterlerin yerlerini sabit tuttum.',
    },
    {
      type: 'p',
      text: 'Masaüstünde karakterleri bir çember üzerine eşit aralıklarla dizdim. Filtre değiştiğinde yalnızca aralarındaki çizgiler değişiyor. Telefonda çemberi küçülttüğümde isimleri okumak zorlaştığı için seçilen karakterin ilişkilerini alt alta gösteriyorum.',
    },

    { type: 'h2', text: 'Korumanın kapsamı', id: 'ne-ogrendim' },
    {
      type: 'p',
      text: 'Spoiler koruması şu anda ark listesinde çalışıyor. Karakter sayfaları ve ilişki şeması için daha ayrıntılı bir kayda ihtiyacım var. İki karakterin ilk göründükleri bölümleri bilsem bile akraba olduklarını çok daha sonra öğrenmiş olabiliriz. İlişkiyi ne zaman göstereceğime karar verebilmek için bu bilginin açıklandığı bölümü de kaydetmem gerekiyor.',
    },
  ],
}

export default post
