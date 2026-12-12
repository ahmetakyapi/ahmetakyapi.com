import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'ahmetakyapi-com-nasil-yapildi',
  tag: 'Ürün',
  title: 'ahmetakyapi.com’u Nasıl Geliştirdim?',
  excerpt:
    'Kişisel sitemi Next.js ve TypeScript ile yazdım. Bir projeyi siteye eklerken izlediğim adımlardan başlayıp sayfaları nasıl oluşturduğumu ve blogla nasıl ilişkilendirdiğimi anlatıyorum.',
  date: '2026-10-04',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Kendi sitemde bir projeyi hem kullanacak kişiye hem de nasıl çalıştığını merak eden bir geliştiriciye anlatmak istedim. Proje sayfasına uygulamanın kısa bir tanıtımını ve ekran görüntülerini koydum. Teknik kararları ve kod örneklerini ise o sayfadan bağlantı verdiğim blog yazısında ele alıyorum.',
    },

    { type: 'h2', text: 'Neden kendim yazdım?' },
    {
      type: 'p',
      text: 'Bir uygulamayı denemek isteyen biri doğrudan projeyi açabilsin, nasıl çalıştığını merak eden biri de aynı sayfadan ilgili yazıya geçebilsin istedim. Bu yüzden proje arşivini ve blogu birlikte tasarladım.',
    },
    {
      type: 'p',
      text: 'Siteyi kendim geliştirmek bana yeni tarayıcı özelliklerini gerçek sayfalarda deneme imkânı da verdi. Örneğin bir projeyi açarken önizlemenin büyüyüp yeni sayfanın kapağına yerleşmesi için View Transitions API’yi kullandım.',
    },

    { type: 'h2', text: 'Siteye yeni bir proje eklemek', id: 'sitede-neler-var' },
    {
      type: 'p',
      text: 'Yeni bir proje için önce `lib/content/projects.ts` dosyasına bir kayıt ekliyorum. Kaydın `slug` alanı hem sayfanın adresinde hem ekran görüntülerinin bulunduğu klasörün adında geçiyor. Örneğin bu sitenin proje adresi `/projeler/ahmetakyapi-com`.',
    },
    {
      type: 'steps',
      items: [
        {
          title: 'Proje listesi',
          text: 'Kayda projenin başlığını, açıklamasını ve kullandığım teknolojileri ekliyorum. Böylece hem proje arşivinde hem komut paletinde uygulamanın adına ya da bir teknolojiye göre arama yapılabiliyor.',
        },
        {
          title: 'Ekran görüntüleri',
          text: 'Masaüstü ve telefon görüntülerini projenin klasörüne kaydediyorum. Uygulama iki temayı da destekliyorsa açık ve koyu temada ayrı görüntüler hazırlıyorum.',
        },
        {
          title: 'Ana sayfa',
          text: 'Projeyi ana sayfada göstermek istersem kısa adını ve özetini `selectedWork` listesine ekliyorum. Arşivde üst sıralarda görünmesi için de proje kaydında `featured` alanını işaretliyorum.',
        },
      ],
    },

    { type: 'h2', text: 'Kullandığım teknolojiler' },
    {
      type: 'table',
      head: ['Bölüm', 'Kullandığım araçlar', 'Sitedeki işlevi'],
      rows: [
        ['Arayüz', 'Next.js 16, React 19, TypeScript', 'Sayfaların çoğunu derleme sırasında hazırlıyorum.'],
        ['Tasarım', 'Tailwind CSS v4', 'Tema değişince kartların renklerini tek yerden ayarlayabiliyorum.'],
        ['Geçişler', 'View Transitions', 'Proje önizlemesi sayfa değişirken büyüyüp kapağa yerleşiyor.'],
        ['Animasyon', 'CSS', 'Hareketi öğenin ekrandaki konumuna bağlıyorum.'],
        ['İçerik', 'TypeScript', 'Yazılarda ve proje bilgilerinde unuttuğum alanları editörde görebiliyorum.'],
        ['Paylaşım görselleri', 'Satori', 'Her yazının ve projenin görselini siteyi derlerken oluşturuyorum.'],
        ['Yorumlar', 'Giscus', 'Yorumlar etkin olduğunda onları GitHub Discussions üzerinden takip edebiliyorum.'],
        ['Yayın', 'Vercel', 'Ana dala gönderdiğim değişiklikler otomatik olarak yayımlanıyor.'],
      ],
    },

    { type: 'h2', text: 'Sayfalar neden statik?' },
    {
      type: 'p',
      text: 'Bir projenin açıklaması ve ekran görüntüleri ziyaretçiye göre değişmiyor. Bu yüzden proje ve yazı sayfalarını derleme sırasında bir kez hazırlayıp herkese aynı HTML dosyasını gönderiyorum.',
    },
    {
      type: 'p',
      text: 'Proje sayfası için kullandığım `generateStaticParams` fonksiyonu Next.js’e hangi adresleri hazırlayacağını bildiriyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'app/(site)/projeler/[slug]/page.tsx',
      text: `export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export const dynamicParams = false`,
    },
    {
      type: 'p',
      text: '`dynamicParams` değerini `false` yaptığım için listede olmayan bir proje adresi 404 döndürüyor. Blogda da aynı yöntemi kullanıyorum. Orada adresleri yazı listesinden alıyorum.',
    },
    {
      type: 'p',
      text: 'Ziyaretçiye göre değişen bilgilerden biri tema tercihi. Önce bu tercihi bütün sayfaların ortak düzeninde, sunucuda çerezden okuyordum. Bu durumda Next.js her istekte çereze bakmak zorunda kalıyordu. Şimdi `<head>` içine eklediğim kısa bir betik, tarayıcı sayfayı ekrana çizmeden önce çalışıyor. Tercihi okuyan kısmı sadeleştirince geriye iki satır kalıyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/theme.ts',
      text: `const match = document.cookie.match(/(?:^|; )theme=(dark|light)/)
document.documentElement.dataset.theme = match ? match[1] : 'light'`,
    },

    { type: 'h2', text: 'Proje listesinden detay sayfasına geçiş', id: 'gecisler-sayfa-degisirken-kopukluk-olmasin' },
    {
      type: 'p',
      text: 'Proje listesindeki küçük görselle detay sayfasının başındaki büyük görseli aynı `ProjectCover` bileşeniyle gösteriyorum. React’in `ViewTransition` bileşenine iki sayfada da aynı adı verdiğimde tarayıcı bu iki görseli eşleştirebiliyor.',
    },
    {
      type: 'code',
      lang: 'tsx',
      file: 'components/projects/ProjectCover.tsx',
      text: `<ViewTransition name={name} share="morph" default="none">
  {children}
</ViewTransition>`,
    },
    {
      type: 'p',
      text: 'Örneğin Mimio için geçiş adı `project-mimio`. Listede yan yana birkaç projenin görseli bulunabiliyor. Detay sayfasının altında da komşu projelerin kapakları var. Listedeki bütün görsellere baştan ad verdiğimde tıklamadığım projelerin kapakları da eşleşip sayfanın altına doğru hareket ediyordu.',
    },
    {
      type: 'p',
      text: 'Bunu `ArmedMorph` bileşeninde çözdüm. Proje bağlantısına tıklandığında önizleme görünüyorsa yalnızca o görsele geçiş adını veriyorum. Bağlantı yeni sekmede açılıyorsa bu adımı atlıyorum.',
    },

    { type: 'h2', text: 'Kaydırmaya bağlı animasyonlar', id: 'animasyonlar-neden-css' },
    {
      type: 'p',
      text: 'Deneyim bölümünde görevleri birbirine bağlayan çizginin uzunluğu sayfayı kaydırdıkça değişiyor. Bu hareketi CSS ile tanımlayıp `animation-timeline: view()` kullanarak görev listesinin ekrandaki konumuna bağladım. Sayfa sabitken animasyon da aynı noktada kalıyor.',
    },
    {
      type: 'p',
      text: 'Bu kuralı yalnızca tarayıcı özelliği desteklediğinde ve ziyaretçi hareketi azaltmayı seçmediğinde uyguluyorum. Diğer durumlarda listeyi ve çizgiyi doğrudan gösteriyorum.',
    },

    { type: 'h2', text: 'Küre, kod örnekleri ve ekran görüntüleri', id: 'kucuk-ama-benim-icin-onemli-parcalar' },

    { type: 'h3', text: 'Ana sayfadaki küre' },
    {
      type: 'p',
      text: 'Küreyi Canvas ile çiziyorum. Şehirlerin enlem ve boylamlarını küre üzerindeki noktalara dönüştürüyorum. Seçilen şehri öne getirmek için kürenin o anki açısına bakıp en kısa dönüş yönünü hesaplıyorum.',
    },
    {
      type: 'p',
      text: 'Karaları oluşturan noktaları ve bağlantılar üzerinde ilerleyen ışıkları ayrı katmanlarda çiziyorum. Küreyi döndürmeyi bıraktığımda ışıklar hareket etmeye devam edebiliyor. Bu sırada haritadaki bütün noktaların konumunu tekrar hesaplamam gerekmiyor.',
    },

    { type: 'h3', text: 'Kod örnekleri' },
    {
      type: 'p',
      text: 'Kod örneklerini renklendiren `CodeHighlight` bileşeni sunucuda çalışıyor. Metni, anahtar kelimeleri ve yorumları ayırıp sayfanın HTML’ine ekliyorum. Tema değiştiğinde renkleri CSS belirliyor.',
    },

    { type: 'h3', text: 'Ekran görüntüleri' },
    {
      type: 'p',
      text: 'Bir projenin masaüstü görüntüsünü listede küçük bir önizleme, detay sayfasında ise tam genişlikte bir kapak olarak gösteriyorum. Bu yüzden aynı dosyanın farklı genişliklerde kopyalarını hazırlıyorum. Tarayıcı `srcset` ve `sizes` bilgilerini kullanarak ekran için uygun dosyayı seçiyor.',
    },

    { type: 'h2', text: 'Proje ve yazı bağlantıları', id: 'icerik-nasil-yaziliyor' },
    {
      type: 'p',
      text: 'Yazının `project` alanına ilgili projenin kısa adını giriyorum. Örneğin Sek-Sek yazısındaki `project` değeri `sek-sek`. Böylece blogdaki kapak görselini ve proje bağlantısını aynı kayıttan alabiliyorum.',
    },
    {
      type: 'p',
      text: 'Bir proje hakkında birden fazla yazı yazabiliyorum. Proje sayfasında hangisine bağlantı vereceğimi projenin `postSlug` alanında belirliyorum. Bu alan, kendi `project` değeri olmayan eski yazılarda ilgili projeyi bulmak için de kullanılıyor.',
    },

    { type: 'h2', text: 'Telefon ekranına uyarladığım iki ayrıntı', id: 'telefonda-da-rahat-olsun' },
    {
      type: 'p',
      text: 'Yukarıdaki teknoloji tablosu masaüstünde üç sütundan oluşuyor. Telefonda satırları ayrı kartlar olarak gösterip sütun başlıklarını ilgili değerlerin yanına taşıyorum. Böylece bir satırın tamamını okumak için tabloyu yana kaydırmak gerekmiyor.',
    },
    {
      type: 'p',
      text: 'Ana sayfadaki küre de telefonda sayfanın geniş bir bölümünü kaplıyor. Bu alanın üzerinden başlayan hızlı bir dikey hareketle sayfayı kaydırabilmek için sürüklemenin yönünü kontrol ediyorum. Yatay harekette küreyi döndürüyorum.',
    },

    { type: 'h2', text: 'Başlık değişince bağlantıyı korumak', id: 'sirada-ne-var' },
    {
      type: 'p',
      text: 'Yazının içindekiler bölümünü ve ara başlıkların bağlantılarını aynı `postSections` fonksiyonuyla hazırlıyorum. Türkçe karakterleri dönüştürüp kelimeleri tireyle birleştiriyorum. Örneğin “Kullandığım teknolojiler” başlığının bağlantısı `#kullandigim-teknolojiler` oluyor.',
    },
    {
      type: 'p',
      text: 'Bir başlığı düzenlerken eski bağlantının çalışmaya devam etmesi için başlığa sabit bir `id` verebiliyorum. Bu son bölümün önceki başlığı “Sırada ne var?” idi. Şimdi başlık değişti, ancak adresi aynı kaldı.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `const section: Block = {
  type: 'h2',
  text: 'Başlık değişince bağlantıyı korumak',
  id: 'sirada-ne-var',
}`,
    },
    {
      type: 'p',
      text: 'Böylece daha önce paylaştığım `#sirada-ne-var` bağlantısı yine bu bölüme geliyor. Aynı sekmede blog arşivine dönüldüğünde okumaya devam edilebilsin diye son okunan bölümün adresini de `sessionStorage` içinde saklıyorum.',
    },
  ],
}

export default post
