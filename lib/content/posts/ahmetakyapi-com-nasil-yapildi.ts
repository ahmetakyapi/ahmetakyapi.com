import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'ahmetakyapi-com-nasil-yapildi',
  tag: 'Ürün',
  title: 'Tıklamadığım Kapak da Uçuyordu',
  excerpt:
    'Bir projeye tıklayınca kapağı büyüyüp yeni sayfaya yerleşsin istedim, listedeki başka bir kapak da onunla birlikte hareket etti. Bu siteyi yaparken karşılaştığım bu ve benzeri şeyleri anlattım.',
  date: '2026-10-04',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'Proje listesinde bir kapağa tıkladığında görsel büyüyüp yeni sayfanın başına yerleşiyor. Bunu tarayıcıların View Transitions özelliği yapıyor, bana pek iş düşmüyor. İlk denememde tıkladığım kapak yerine oturdu ama hiç dokunmadığım başka bir kapak da sayfanın altına doğru uçup gitti.',
    },
    {
      type: 'p',
      text: 'Siteyi kendim yazmamın bir sebebi de bunları deneyebilmek. İş projesinde yeni çıkmış bir tarayıcı özelliğini alıp böyle kurcalama şansın pek olmuyor.',
    },

    { type: 'h2', text: 'Hazır Şablon Neden Olmadı?', id: 'neden-kendim-yazdim' },
    {
      type: 'p',
      text: 'Bir projeyi merak eden onu hemen açıp deneyebilsin, nasıl yapıldığını merak eden de aynı sayfadan yazısına geçebilsin istedim. Hazır şablonlarda blog ile proje listesi genelde birbirinden kopuk duruyor, ben ikisini birlikte tasarladım. Şablonla daha çabuk biterdi, orası kesin.',
    },

    { type: 'h2', text: 'Siteye Yeni Bir Proje Eklemek', id: 'sitede-neler-var' },
    {
      type: 'steps',
      items: [
        {
          title: 'Proje listesi',
          text: 'Kayda projenin başlığını, açıklamasını ve kullandığım teknolojileri yazıyorum. Proje arşivindeki arama da komut paleti de bu bilgilere bakıyor.',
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
    {
      type: 'p',
      text: 'Kayıttaki kısa ad (`slug`) her yerde aynı, sayfanın adresi, görsel klasörü ve paylaşım kartı ondan çıkıyor. Yanlış yazarsam site yine derleniyor ama ekran görüntüsünün yerinde yalnızca projenin adını görüyorum.',
    },

    { type: 'h2', text: 'Kullandığım Teknolojiler' },
    {
      type: 'features',
      items: [
        {
          title: 'Arayüz',
          tools: 'Next.js 16, React 19, TypeScript',
          text: 'Sayfaların çoğunu derleme sırasında hazırlıyorum.',
        },
        {
          title: 'Tasarım',
          tools: 'Tailwind CSS v4',
          text: 'İki temanın renklerini tek dosyadan yönetiyorum.',
        },
        {
          title: 'Geçişler',
          tools: 'View Transitions',
          text: 'Proje önizlemesi sayfa değişirken büyüyüp kapağa yerleşiyor.',
        },
        {
          title: 'Animasyon',
          tools: 'CSS',
          text: 'Hareketi öğenin ekrandaki konumuna bağlıyorum.',
        },
        {
          title: 'İçerik',
          tools: 'TypeScript',
          text: 'Yazılarda ve proje bilgilerinde unuttuğum alanları editörde görebiliyorum.',
        },
        {
          title: 'Paylaşım görselleri',
          tools: 'Satori',
          text: 'Her yazının ve projenin görselini siteyi derlerken oluşturuyorum.',
        },
        {
          title: 'Yayın',
          tools: 'Vercel',
          text: 'Ana dala gönderdiğim değişiklikler otomatik olarak yayımlanıyor.',
        },
      ],
    },

    { type: 'h2', text: 'Sayfalar Neden Statik?', id: 'sayfalar-neden-statik' },
    {
      type: 'p',
      text: 'Bir projenin açıklaması kimin baktığına göre değişmediği için sayfaları derleme sırasında bir kez hazırlıyorum, herkese aynı HTML gidiyor.',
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
      text: 'Bu düzeni bir tek tema bozdu. Başta seçtiğin temayı sunucuda çerezden okuyordum. Tek satırlık bir koddu ama onun yüzünden sitedeki bütün sayfalar statik olmaktan çıktı. Next.js çerez okuduğunu görünce sayfanın kişiye özel olduğunu varsayıyor ve her istekte yeniden üretiyor.',
    },
    {
      type: 'p',
      text: 'Şimdi temayı sayfanın başındaki küçük bir betik okuyor. Sitede tek satıra sıkıştırılmış duruyor, okunur hali şöyle.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/theme.ts',
      text: `const match = document.cookie.match(/(?:^|; )theme=(dark|light)/)
document.documentElement.dataset.theme = match ? match[1] : 'light'`,
    },
    {
      type: 'p',
      text: 'Betik tarayıcıda, sayfa ekrana çizilmeden önce çalıştığı için yanlış temayı bir an bile görmüyorsun.',
    },

    { type: 'h2', text: 'Kapak Neden Uçuyordu?', id: 'gecisler-sayfa-degisirken-kopukluk-olmasin' },
    {
      type: 'p',
      text: 'Tarayıcı iki sayfada aynı adı taşıyan görselleri eşleştirip aradaki hareketi kendisi çiziyor.',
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
      text: 'Mimio’nun geçiş adı `project-mimio`. Ben listedeki bütün kapaklara adlarını baştan vermiştim. Proje sayfasının altında sıradaki projenin kapağı da olduğu için Mimio’ya tıkladığımda tarayıcı listedeki One Piece Hub’ı da yeni sayfanın dibindeki One Piece Hub ile eşleştiriyor, onu da oraya taşıyordu. Yani tarayıcı kendisine söyleneni yapıyordu.',
    },
    {
      type: 'p',
      text: 'Bunu `ArmedMorph` adında bir bileşenle çözdüm. Adı sen tıkladığın anda ve yalnızca tıkladığın kapağa veriyor. Projeyi yeni sekmede açıyorsan hiç vermiyor.',
    },

    { type: 'h2', text: 'Animasyon Kütüphanesini Silmek', id: 'animasyonlar-neden-css' },
    {
      type: 'p',
      text: 'İlk sürümde animasyonlar için framer-motion kullanıyordum ve ana sayfanın indirdiği JavaScript’in yarısına yakını bu kütüphaneydi. Kütüphanenin yaptığı işleri tek tek yazdım. Çoğu CSS ile oluyordu, kalanı için de birkaç satır JavaScript yetti.',
    },
    {
      type: 'bars',
      label: 'Sayfanın İndirdiği JavaScript',
      legend: ['Önce', 'Sonra'],
      rows: [
        { title: 'Ana sayfa', bars: [{ value: 181, text: '181 KB' }, { value: 104, text: '104 KB' }] },
        { title: 'Projeler', bars: [{ value: 179, text: '179 KB' }, { value: 99, text: '99 KB' }] },
        { title: 'Yazı sayfası', bars: [{ value: 146, text: '146 KB' }, { value: 104, text: '104 KB' }] },
      ],
    },
    {
      type: 'p',
      text: 'Bu rakamlar o günün ölçümü. Aynı gün ana sayfaya boşuna giden yazı metinlerini de çıkardığım için farkın tamamını kütüphaneye yazmak doğru olmaz. Kaydırdıkça uzayan çizgi gibi hareketler artık `animation-timeline: view()` ile çalışıyor. Tarayıcın bunu desteklemiyorsa ya da hareketi azaltmayı seçtiysen içerik doğrudan görünüyor.',
    },

    { type: 'h2', text: 'Küçük Parçalar', id: 'kucuk-ama-benim-icin-onemli-parcalar' },
    { type: 'h3', text: 'Ana Sayfadaki Küre' },
    {
      type: 'p',
      text: 'Küre için harita kütüphanesi kullanmadım, düz bir Canvas’a şehirlerin enlem ve boylamını biraz trigonometriyle nokta olarak çiziyorum. Bir şehir seçtiğinde küre oraya kısa yoldan dönüyor. Bunun için o anki açıya da bakmak gerekiyor, yoksa yandaki şehre gitmek için dünyanın etrafını dolaşabiliyor.',
    },
    { type: 'h3', text: 'Kod Örnekleri' },
    {
      type: 'p',
      text: 'Kodları sunucuda çalışan küçük bir bileşen renklendiriyor, tarayıcıya hazır HTML iniyor. Bir kütüphane çok daha fazla dil tanırdı ama bu blogda geçen diller zaten bir elin parmaklarını geçmiyor.',
    },
    { type: 'h3', text: 'Ekran Görüntüleri' },
    {
      type: 'p',
      text: 'Aynı kapak listede küçücük, proje sayfasında tam genişlikte duruyor. O yüzden her görselin birkaç boyda kopyası var ve tarayıcı ekranına uygun olanı indiriyor. Görseli değiştirip kopyaları yenilemeyi unutursam derleme hata veriyor.',
    },

    { type: 'h2', text: 'Yazı ile Projeyi Bağlamak', id: 'icerik-nasil-yaziliyor' },
    {
      type: 'p',
      text: 'Yazının `project` alanına projenin kısa adını yazıyorum, kapak görseli ve proje bağlantısı oradan geliyor. Bir projenin birden çok yazısı olabildiği için proje sayfasında hangisinin duracağını da `postSlug` ile seçiyorum.',
    },

    { type: 'h2', text: 'Telefonda Tablo ve Küre', id: 'telefonda-da-rahat-olsun' },
    {
      type: 'p',
      text: 'Yazılardaki tabloları telefonda yana kaydırman gerekmiyor, her satır kendi başlığıyla alt alta diziliyor.',
    },
    {
      type: 'p',
      text: 'Küre biraz daha uğraştırdı. Telefonda ekranın büyük kısmını kapladığı için sayfayı kaydırmak isterken parmağın çoğu zaman kürenin üstüne geliyor. Ben de hareketin yönüne bakıyorum, hızlı ve dikeyse sayfa kayıyor, yataysa küre dönüyor.',
    },

    { type: 'h2', text: 'Eski Bağlantılar Kırılmasın', id: 'sirada-ne-var' },
    {
      type: 'p',
      text: 'Bu yazının son bölümünün adı eskiden “Sırada ne var?” idi. Başlıkların adresi metinden üretildiği için başlığı değiştirince daha önce paylaşılmış bağlantılar bozuluyor. Başlığa sabit bir `id` yazınca adres aynı kalıyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      text: `const section: Block = {
  type: 'h2',
  text: 'Eski Bağlantılar Kırılmasın',
  id: 'sirada-ne-var',
}`,
    },
    {
      type: 'p',
      text: 'Bu bölümün bağlantısını kopyalarsan sonunda hala `#sirada-ne-var` yazdığını görürsün.',
    },
  ],
}

export default post
