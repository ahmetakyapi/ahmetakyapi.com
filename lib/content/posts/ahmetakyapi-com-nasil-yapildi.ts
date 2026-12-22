import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'ahmetakyapi-com-nasil-yapildi',
  tag: 'Ürün',
  title: 'Tıklamadığım Kapak da Uçuyordu',
  excerpt:
    'Bir projeye tıklayınca kapağının büyüyüp sayfaya yerleşmesini istedim. Listedeki başka bir kapak da onunla birlikte uçtu. Bu siteyi nasıl kurduğumu o hatadan başlayarak anlattım.',
  date: '2026-10-04',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: 'Proje listesinde bir kapağa tıklıyorsun, görsel büyüyüp yeni sayfanın başına yerleşiyor. Tarayıcıların View Transitions özelliği bunu neredeyse bedavaya yapıyor. İlk denememde tıkladığım kapak yerine güzelce oturdu. Tıklamadığım bir kapak da sayfanın altına doğru uçup gitti.',
    },
    {
      type: 'p',
      text: 'Bu siteyi kendim yazmamın bir sebebi de bu tür şeyler. İş projesinde yeni bir tarayıcı özelliğini deneyip kapakları uçuramıyorsun.',
    },

    { type: 'h2', text: 'Hazır Şablon Neden Olmadı?', id: 'neden-kendim-yazdim' },
    {
      type: 'p',
      text: 'Bir projeyi denemek isteyen doğrudan açabilsin, nasıl çalıştığını merak eden de aynı sayfadan yazısına geçebilsin istedim. Hazır şablonlarda blog ile proje listesi genelde iki ayrı dünya. Ben ikisini birlikte tasarladım. Bir şablon daha kısa sürerdi, karşılığında aşağıdaki hataların hiçbirini yapmamış olurdum.',
    },

    { type: 'h2', text: 'Siteye Yeni Bir Proje Eklemek', id: 'sitede-neler-var' },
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
    {
      type: 'p',
      text: 'Kayıttaki kısa ad (`slug`) her yerde aynı. Sayfanın adresi, görsel klasörü ve paylaşım kartı ondan türüyor. Yanlış yazarsam site yine derleniyor ama ekran görüntüsünün yerinde yalnızca projenin adı çıkıyor.',
    },

    { type: 'h2', text: 'Kullandığım Teknolojiler' },
    {
      type: 'table',
      head: ['Bölüm', 'Kullandığım araçlar', 'Sitedeki işlevi'],
      rows: [
        ['Arayüz', 'Next.js 16, React 19, TypeScript', 'Sayfaların çoğunu derleme sırasında hazırlıyorum.'],
        ['Tasarım', 'Tailwind CSS v4', 'İki temanın renklerini tek dosyadan yönetiyorum.'],
        ['Geçişler', 'View Transitions', 'Proje önizlemesi sayfa değişirken büyüyüp kapağa yerleşiyor.'],
        ['Animasyon', 'CSS', 'Hareketi öğenin ekrandaki konumuna bağlıyorum.'],
        ['İçerik', 'TypeScript', 'Yazılarda ve proje bilgilerinde unuttuğum alanları editörde görebiliyorum.'],
        ['Paylaşım görselleri', 'Satori', 'Her yazının ve projenin görselini siteyi derlerken oluşturuyorum.'],
        ['Yayın', 'Vercel', 'Ana dala gönderdiğim değişiklikler otomatik olarak yayımlanıyor.'],
      ],
    },

    { type: 'h2', text: 'Herkese Aynı Dosya', id: 'sayfalar-neden-statik' },
    {
      type: 'p',
      text: 'Bir projenin açıklaması sana göre değişmiyor. Sayfaları derleme sırasında bir kez hazırlayıp herkese aynı HTML’i gönderiyorum.',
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
      text: 'Bunu bozan tek şey tema oldu. Başta seçimini sunucuda çerezden okuyordum. Çok makul bir satırdı ve sitedeki bütün sayfaları statik olmaktan çıkardı. Next.js çerez okunan yerde sayfanın kişiye özel olduğunu varsayıyor, her istekte yeniden üretiyor.',
    },
    {
      type: 'p',
      text: 'Gerçek betik tek satıra sıkıştırılmış halde. Okunur hali şöyle.',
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
      text: 'Şimdi çerezi tarayıcı okuyor. Bu iki satır, sayfa ekrana çizilmeden önce çalıştığı için yanlış temayı bir an bile görmüyorsun.',
    },

    { type: 'h2', text: 'Kapağı Kim Uçuruyor?', id: 'gecisler-sayfa-degisirken-kopukluk-olmasin' },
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
      text: 'Mimio’nun geçiş adı `project-mimio`. Hatam, listedeki her kapağa adını baştan vermekti. Proje sayfasının altında sıradaki projenin kapağı da var. Mimio’ya tıkladığımda tarayıcı listedeki One Piece Hub’ı yeni sayfanın dibindeki One Piece Hub ile eşleştirip onu da taşıyordu. Ben ne istediysem onu yapmış.',
    },
    {
      type: 'p',
      text: '`ArmedMorph` bileşeni adı ancak tıkladığın anda, yalnızca tıkladığın kapağa veriyor. Yeni sekmede açıyorsan hiç vermiyor.',
    },

    { type: 'h2', text: 'Animasyon Kütüphanesini Silmek', id: 'animasyonlar-neden-css' },
    {
      type: 'p',
      text: 'İlk sürümde animasyonlar için framer-motion kullanıyordum. Ana sayfanın indirdiği JavaScript’in yarısına yakını oydu. Yaptığı işleri tek tek yazınca çoğunun CSS ile, kalanının birkaç satır JavaScript ile yapılabildiğini gördüm.',
    },
    {
      type: 'stats',
      label: 'Sayfanın İndirdiği JavaScript, Önce ve Sonra (KB)',
      items: [
        { value: '181 → 104', note: 'Ana sayfa' },
        { value: '179 → 99', note: 'Projeler' },
        { value: '146 → 104', note: 'Yazı sayfası' },
      ],
    },
    {
      type: 'p',
      text: 'Bu rakamlar o günün ölçümü. Aynı gün ana sayfaya boşuna giden yazı metinlerini de çıkarmıştım, farkın tamamı kütüphaneden gelmiyor. Kaydırdıkça uzayan çizgi gibi hareketler artık `animation-timeline: view()` ile çalışıyor. Desteklemeyen tarayıcıda ve hareketi azaltmayı seçen kişide içerik doğrudan görünüyor.',
    },

    { type: 'h2', text: 'Küçük Parçalar', id: 'kucuk-ama-benim-icin-onemli-parcalar' },
    { type: 'h3', text: 'Ana Sayfadaki Küre' },
    {
      type: 'p',
      text: 'Bir harita kütüphanesi değil, düz bir Canvas. Şehirlerin enlem ve boylamını ekrandaki noktaya çeviren biraz trigonometri. Bir şehir seçince küre oraya kısa yoldan dönüyor. Bunun için o anki açıya bakmak gerekiyor, yoksa yakındaki bir şehre dünyanın çevresini dolaşarak gidebilir.',
    },
    { type: 'h3', text: 'Kod Örnekleri' },
    {
      type: 'p',
      text: 'Renklendirmeyi sunucuda çalışan küçük bir bileşen yapıyor, tarayıcıya hazır HTML iniyor. Bir kütüphane daha fazla dil tanırdı. Bu blogda geçen diller bir elin parmaklarını geçmiyor.',
    },
    { type: 'h3', text: 'Ekran Görüntüleri' },
    {
      type: 'p',
      text: 'Aynı kapak listede küçücük, proje sayfasında tam genişlik. Her görselin birkaç genişlikte kopyası var, tarayıcı ekranına uygun olanı indiriyor. Görseli değiştirip kopyaları yenilemeyi unutursam site derlenmiyor.',
    },

    { type: 'h2', text: 'Yazı ile Projeyi Bağlamak', id: 'icerik-nasil-yaziliyor' },
    {
      type: 'p',
      text: 'Yazının `project` alanına projenin kısa adını yazıyorum. Kapak görseli ve proje bağlantısı oradan geliyor. Bir projenin birden çok yazısı olabiliyor, proje sayfasında hangisinin duracağını `postSlug` belirliyor.',
    },

    { type: 'h2', text: 'Telefonda Tablo ve Küre', id: 'telefonda-da-rahat-olsun' },
    {
      type: 'p',
      text: 'Yukarıdaki üç sütunlu tablo telefonda yana kaymıyor, her satırı ayrı bir karta dönüşüyor.',
    },
    {
      type: 'p',
      text: 'Küre daha inatçıydı. Telefonda ekranın büyük kısmını kapladığı için sayfayı kaydırmak isteyen parmak çoğu zaman kürenin üstüne denk geliyor. Bu yüzden hareketin yönüne bakıyorum. Hızlı ve dikeyse sayfa kayıyor, yataysa küre dönüyor.',
    },

    { type: 'h2', text: 'Eski Bağlantılar Kırılmasın', id: 'sirada-ne-var' },
    {
      type: 'p',
      text: 'Bu yazının son bölümünün adı bir zamanlar “Sırada ne var?” idi. Başlıkların adresi metinden üretildiği için başlığı değiştirmek, daha önce paylaşılmış bağlantıyı bozar. Başlığa sabit bir `id` yazınca adres yerinde kalıyor.',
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
      text: 'Adres çubuğuna bakarsan bölümün hala `#sirada-ne-var` olduğunu görürsün.',
    },
  ],
}

export default post
