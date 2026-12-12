import type { BlogPost } from '../types'

/*
 * 4 Ekim 2026'da baştan yazıldı (hata avından sitenin ne için var olduğuna);
 * 9 Ekim 2026'da dili yumuşatıldı ve "sitede ne var" bölümü genişletildi.
 * Eski adresler next.config.ts'te buraya yönleniyor.
 */
export const post: BlogPost = {
  slug: 'ahmetakyapi-com-nasil-yapildi',
  tag: 'Ürün',
  title: 'ahmetakyapi.com’u Nasıl Kurdum?',
  excerpt:
    'Mimio’yu açınca yanındaki proje niye sayfanın altına doğru uçuyordu? Kendi sitemi yazarken en çok uğraştığım ayrıntılardan biri bu geçiş oldu.',
  date: '2026-10-04',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: '“Bu aralar ne yapıyorsun?” diye soran birine cevap vermek için bazen GitHub’ı, bazen not defterimi, bazen de telefonun galerisini açıyordum. ahmetakyapi.com’u kurarken aklımda o kişiye tek bir adres gönderebilmek vardı.',
    },

    { type: 'h2', text: 'Neden kendim yazdım?' },
    {
      type: 'p',
      text: 'Sek-Sek’te Nevşehir bölümünden birkaç saniyelik bir kayıt göstersem balonun nasıl yükseldiğini görürsün. Peki oyuncu, balonu havalandırmak için sepette beklemesi gerektiğini nasıl anlıyor? Oyunu yaparken kafama takılan böyle soruları anlatabilmek için biraz daha yer lazım.',
    },
    {
      type: 'p',
      text: 'Bu sitede oyunun ekran görüntülerine bakıp oradan Nevşehir bölümünü nasıl tasarladığımı anlattığım yazıya geçebiliyorsun. Sayfayı kurcalamak da en az yazıyı yazmak kadar hoşuma gidiyor. Bir kartın tıklanınca nasıl genişleyeceğine, tablonun telefona nasıl sığacağına kendim karar verebiliyorum.',
    },

    { type: 'h2', text: 'Sitede neler var?' },
    {
      type: 'steps',
      items: [
        {
          title: 'Ana Sayfa',
          text: 'İstanbul’a dönük bir dünya küresiyle karşılaşıyorsun. Aşağıda seçtiğim projeler, çalıştığım yerler ve son yazılar var.',
        },
        {
          title: 'Projeler',
          text: 'Oyunları, platformları ve araçları ayrı ayrı inceleyebilirsin. Her projenin sayfasında nasıl göründüğünü ve hangi araçlarla yaptığımı anlatıyorum. Kaynak kodu açıksa bağlantısı da orada.',
        },
        {
          title: 'Yazılar',
          text: 'Bir başlığın yanındaki simgeden o bölümün bağlantısını kopyalayabilirsin. Uzun bir yazıyı yarıda bıraktığında bloga dönüp kaldığın bölümden devam edebilirsin.',
        },
        {
          title: 'Komut Paleti',
          text: '⌘K veya Ctrl+K ile açılıyor. Bir projenin adını hatırlamıyorsan kullandığım teknolojiyi yazarak da arayabilirsin.',
        },
        {
          title: 'Paylaşım Kartları',
          text: 'Birine yazı bağlantısı gönderdiğimde önizlemede yazının başlığı ve özeti çıkıyor. Her yazı için ayrı bir görsel hazırlamak zorunda kalmıyorum.',
        },
      ],
    },

    { type: 'h2', text: 'Kullandığım teknolojiler' },
    {
      type: 'table',
      head: ['Bölüm', 'Kullandığım araçlar', 'Neden seçtim?'],
      rows: [
        ['Arayüz', 'Next.js 16, React 19, TypeScript', 'Sayfaların çoğunu derleme sırasında hazırlıyorum.'],
        ['Tasarım', 'Tailwind CSS v4', 'Tema değişince kartların renklerini tek yerden ayarlayabiliyorum.'],
        ['Geçişler', 'View Transitions', 'Proje önizlemesi sayfa değişirken büyüyüp kapağa yerleşiyor.'],
        ['Animasyon', 'CSS', 'Kartların ekrana girişini kaydırma hızına bağlayabiliyorum.'],
        ['İçerik', 'TypeScript', 'Yazılarda ve proje bilgilerinde unuttuğum alanları editörde görebiliyorum.'],
        ['Paylaşım görselleri', 'Satori', 'Her yazının ve projenin görselini siteyi derlerken oluşturuyorum.'],
        ['Yorumlar', 'Giscus', 'Yorumları GitHub Discussions üzerinden takip edebiliyorum.'],
        ['Yayın', 'Vercel', 'Ana dala gönderdiğim değişiklikler otomatik olarak yayımlanıyor.'],
      ],
    },

    { type: 'h2', text: 'Sayfalar neden statik?' },
    {
      type: 'p',
      text: 'Sen bu yazıyı açık temada, ben koyu temada okuyabilirim. İkimizin de önünde aynı paragraflar, aynı kod örnekleri var. Bu yüzden sayfanın HTML’ini derleme sırasında bir kez hazırlıyorum.',
    },
    {
      type: 'p',
      text: 'İlk başta tema tercihini sunucuda, bütün sayfaların kullandığı ana bileşende çerezden okuyordum. Derleme çıktısına baktığımda her sayfanın yanında dinamik olarak üretildiğini gösteren `ƒ` işaretini gördüm. Sırf arka planın rengine karar vermek için her istekte yazının tamamını yeniden hazırlıyordum.',
    },
    {
      type: 'p',
      text: 'Çerez zaten tarayıcıdaydı. Sayfanın başına, tarayıcı henüz ekrana bir şey çizmeden çalışan kısa bir betik koydum. Tercihi okuyan kısmı şöyle.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/theme.ts',
      text: `const match = document.cookie.match(/(?:^|; )theme=(dark|light)/)
document.documentElement.dataset.theme = match ? match[1] : 'light'`,
    },

    { type: 'h2', text: 'Geçişler — sayfa değişirken kopukluk olmasın' },
    {
      type: 'p',
      text: 'Bir projeyi açarken küçük önizlemenin büyüyüp yeni sayfanın kapağına yerleşmesini istedim. React’in `ViewTransition` bileşenine iki sayfada da aynı adı verince tarayıcı hangi görselleri eşleştireceğini biliyor. Örneğin Mimio’nun kapağına `project-mimio` adını verdim.',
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
      text: 'Mimio’ya tıklayınca yanında duran One Piece Hub kartı da hareket ediyordu. Üstelik aşağı doğru kayıp ekrandan çıkıyordu. Açılan sayfanın sonunda, sıradaki proje olarak One Piece Hub’ın küçük bir görseli daha vardı. Tarayıcı aynı adı taşıyan o iki görseli de eşleştirmişti.',
    },
    {
      type: 'p',
      text: 'Artık proje listesindeki önizleme, geçişte kullanacağı adı ancak ona tıklandığında alıyor. Böylece Mimio’yu açarken yanındaki kart yerinde kalıyor.',
    },

    { type: 'h2', text: 'Animasyonlar neden CSS?' },
    {
      type: 'p',
      text: 'İlk sürümde ana sayfadaki hareketler için `framer-motion` kullanıyordum. Nerelerde çağırdığıma bakınca çoğu kez yaptığım işin bir kartı aşağıdan biraz yukarı kaydırıp görünür hâle getirmek olduğunu fark ettim.',
    },
    {
      type: 'p',
      text: 'Şimdi örneğin deneyimlerimi anlattığım kartlarda `animation-timeline: view()` kullanıyorum. Kartın ne kadarının ekrana girdiği, hareketin ne kadar ilerlediğini belirliyor. Yavaş kaydırınca hareket de yavaşlıyor.',
    },
    {
      type: 'p',
      text: 'Tarayıcı bu özelliği desteklemiyorsa ya da sistem ayarlarında hareketi azaltmayı seçtiysen kartlar baştan görünür. Bunun için yalnızca animasyonu `@supports` ve `@media` koşullarının içine aldım.',
    },

    { type: 'h2', text: 'Küçük ama benim için önemli parçalar' },
    { type: 'h3', text: 'Dünya küresi' },
    {
      type: 'p',
      text: 'Ana sayfadaki küreyi birkaç tur sağa çevirip listeden Tokyo’yu seç. Küre, çevirdiğin turları geri sarmak yerine Tokyo’ya en kısa yoldan gidecek. Bunun için hangi yönde daha az döneceğini hesaplıyorum. Şehri seçtiğin anda Tokyo’da saatin kaç olduğunu da görebiliyorsun.',
    },
    {
      type: 'p',
      text: 'Küreyi `<canvas>` üzerine çiziyorum. Şehirlerin enlem ve boylamlarını ekran koordinatlarına çevirip noktaları yaylarla birleştiriyorum. Küreyi bıraktığın yerde harita sabit kalıyor. Yayların üzerinde ilerleyen ışıkları ayrı çizdiğim için her karede karaları oluşturan noktaların yerini yeniden hesaplamam gerekmiyor.',
    },
    {
      type: 'p',
      text: 'Şehir adına ya da kürenin üzerindeki noktaya dokunarak da seçim yapabilirsin. Klavyeyle denemek istersen odağı küreye getir. Ok tuşları küreyi döndürüyor, Page Up ve Page Down şehirler arasında geçiş yapıyor. Home ile İstanbul’a dönüyorsun.',
    },
    { type: 'h3', text: 'İmza' },
    {
      type: 'p',
      text: 'Üst menüdeki imza küçük bir SVG çizimi. Böylece tek bir isim için fazladan yazı tipi yüklemeye gerek kalmıyor.',
    },
    { type: 'h3', text: 'Kod örneklerinin renkleri' },
    {
      type: 'p',
      text: 'Bu yazıda gördüğün kod örnekleri için küçük bir renklendirme aracı yazdım. Sunucuda metinleri, anahtar kelimeleri ve yorumları ayırıyorum. Hangi rengin kullanılacağını sayfanın teması belirliyor.',
    },
    { type: 'h3', text: 'Ekran görüntüleri' },
    {
      type: 'p',
      text: 'Açılış Zili’ni hem açık hem koyu temada görüntüleyip iki ayrı dosyaya kaydettim. Burada temayı değiştirince projenin kapağı da değişiyor. Küçük önizleme için aynı görselin daha düşük çözünürlüklü bir kopyası var.',
    },

    { type: 'h2', text: 'İçerik nasıl yazılıyor?' },
    {
      type: 'p',
      text: 'Bu yazının da bir TypeScript dosyası var. Giriş paragrafı, başlıklar, tablolar ve kod örnekleri dosyadaki sırayla karşına çıkıyor. Yukarıdaki teknoloji tablosuna `rows` eklemeyi unutursam editör hangi alanın eksik olduğunu gösteriyor.',
    },
    {
      type: 'p',
      text: 'Yazının başlığını bir kez giriyorum. Blog listesi, RSS akışı ve paylaşım görseli başlığı aynı dosyadan okuyor. Okuma süresini hesaplarken metindeki kelimeleri ve örneklerdeki kod satırlarını ayrı ayrı sayıyorum.',
    },

    { type: 'h2', text: 'Telefonda da rahat olsun' },
    {
      type: 'p',
      text: 'Yukarıdaki tabloda en sağdaki sütunu okumak için ekranı yana kaydırınca hangi araçtan söz ettiğimi unutuyordum. Telefonda her satırı ayrı bir kart hâline getirip sütun başlıklarını hücrelerin yanına taşıdım.',
    },
    {
      type: 'p',
      text: 'Küredeyse sorun parmağın nereye denk geldiğiydi. Sayfayı aşağı kaydırırken küreye dokununca bir anda dünyayı çevirmek istemiyorum. Bu yüzden hızlı bir dikey harekette sayfa kayıyor. Parmağını yana doğru sürüklersen küre dönüyor.',
    },

    { type: 'h2', text: 'Sırada ne var?' },
    {
      type: 'p',
      text: 'Bu yazıyı İngilizceye de çevirmek istiyorum. Önce bölüm bağlantılarını çözmem gerekiyor. Şu anda her bölümün adresini Türkçe başlığından türetiyorum. Diyelim ki birine doğrudan bu yazının son bölümünü gönderdim. Dili değiştirince “Sırada ne var?” başlığı da değişecek. Bağlantının yine buraya gelmesini istiyorum.',
    },
  ],
}

export default post
