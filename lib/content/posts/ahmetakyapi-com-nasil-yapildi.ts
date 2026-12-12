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
    'Bir proje kartının kapağı sayfa değişince seninle birlikte hareket ediyor. Biraz CSS, birkaç satır React ve bu portfolyoyu yazarken öğrendiklerim.',
  date: '2026-10-04',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Biri “Bu aralar ne yapıyorsun?” diye sorduğunda cevabı birkaç yerden topluyordum. Kod GitHub’da, notlar defterde, ekran görüntüleri telefonun galerisindeydi. ahmetakyapi.com’u tek bir adres gönderebilmek için kurdum.',
    },

    { type: 'h2', text: 'Neden Kendim Yazdım' },
    {
      type: 'p',
      text: 'Bir portfolyo şablonuyla başlayabilirdim. Ama yazı tipini seçmek, bir kartın hangi noktada sayfaya dönüştüğünü ayarlamak, telefonda tablonun nasıl okunacağını düşünmek bu işin sevdiğim kısmı.',
    },
    {
      type: 'p',
      text: 'Kendi sitemde bir fikri sonuna kadar deneme şansım da var. Örneğin bir proje kartının kapağını, sayfa değişirken gözden kaybetmeden yeni yerine taşımak istiyordum. Bunun için iki ekranda da aynı görsele nasıl ad vereceğimi çözmem gerekti.',
    },

    { type: 'h2', text: 'Sitede Neler Var' },
    {
      type: 'steps',
      items: [
        {
          title: 'Ana Sayfa',
          text: 'Kısa bir tanıtımın yanında döndürebileceğin bir dünya küresi var. Aşağıda seçtiğim projeleri, deneyimlerimi ve son yazılarımı bulabilirsin.',
        },
        {
          title: 'Projeler',
          text: 'Platform, oyun ve araçlar arasında gezip projelerin ekran görüntülerine, kullandığım teknolojilere ve varsa kaynak koduna ulaşabiliyorsun.',
        },
        {
          title: 'Yazılar',
          text: 'Bir projeyi yaparken aklıma takılanları burada anlatıyorum. İçindekiler bölümünden doğrudan aradığın başlığa gidebilir, kodu kopyalayabilir ve GitHub hesabınla yorum bırakabilirsin.',
        },
        {
          title: 'Komut Paleti',
          text: '⌘K veya Ctrl+K ile açılıyor. Bir proje adı ya da teknoloji yazarak ilgili sayfayı bulabiliyorsun. Tema değiştirmek için de kullanıyorum.',
        },
        {
          title: 'Paylaşım Kartları',
          text: 'Her proje ve yazı için bağlantı önizlemesi otomatik çiziliyor. Başlığı değiştirdiğimde kart da kendiliğinden güncelleniyor.',
        },
      ],
    },

    { type: 'h2', text: 'Kullandığım Teknolojiler' },
    {
      type: 'table',
      head: ['Parça', 'Ne Kullandım', 'Neden'],
      rows: [
        ['Arayüz', 'Next.js 16, React 19, TypeScript', 'Sayfaların çoğunu derleme sırasında hazırlıyorum.'],
        ['Stil', 'Tailwind CSS v4', 'Açık ve koyu temada aynı renk değişkenlerinin değerlerini değiştiriyorum.'],
        ['Geçişler', 'View Transitions', 'Sayfa değişirken içerik kayarak geliyor, proje kartı detay sayfasının kapağına dönüşüyor.'],
        ['Animasyon', 'CSS kaydırma zaman çizelgesi', 'Kartların belirme hareketini sayfadaki konumlarına bağlıyorum.'],
        ['İçerik', 'TypeScript dosyaları', 'Yazı ve proje alanlarını derlemeden önce denetleyebiliyorum.'],
        ['Paylaşım Görseli', 'Satori', 'Her proje ve yazı için kendi bağlantı önizlemesi derlemede üretiliyor.'],
        ['Yorumlar', 'Giscus', 'Yorumlar GitHub Discussions’ta duruyor.'],
        ['Yayın', 'Vercel', 'Ana dala gönderdiğim değişiklikler yeni bir dağıtım başlatıyor.'],
      ],
    },

    { type: 'h2', text: 'Sayfalar Neden Statik' },
    {
      type: 'p',
      text: 'Bu yazıyı ben değiştirmedikçe sayfanın içeriği aynı kalacak. Her okur için baştan hazırlamak yerine derleme sırasında HTML’e çeviriyorum. Böylece aynı sayfayı önbellekten sunabiliyorum.',
    },
    {
      type: 'p',
      text: 'Tema seçimi bu planı az kalsın bozuyordu. Tercihi çerezden okumak için sunucudaki ana yerleşime bir satır eklediğimde bütün sayfalar dinamik hâle geldi. Çerez zaten tarayıcıdaydı. Ben de okumayı ilk çizimden önce çalışan kısa bir betiğe taşıdım.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/theme.ts',
      text: `// <head> içinde, her şeyden önce çalışır (sadeleştirilmiş hali).
const m = document.cookie.match(/(?:^|; )theme=(dark|light)/)
document.documentElement.dataset.theme = m ? m[1] : 'light'`,
    },

    { type: 'h2', text: 'Geçişler: Sayfa Değişirken Kopukluk Olmasın' },
    {
      type: 'p',
      text: 'Destekleyen tarayıcılarda bir projeye tıkladığında kartın görseli büyüyüp proje sayfasının kapağına yerleşiyor. React’in `ViewTransition` bileşenine her iki sayfada da aynı adı veriyorum. Adı proje adresindeki `slug` alanından türettim.',
    },
    {
      type: 'code',
      lang: 'tsx',
      file: 'ProjectCover.tsx',
      text: `<ViewTransition name={\`project-\${slug}\`} share="morph" default="none">
  <div className="aspect-[16/10] overflow-hidden rounded-card">
    <ThemedImage {...shot} alt={title} />
  </div>
</ViewTransition>`,
    },
    {
      type: 'p',
      text: 'Tarayıcı ilk ve son konumu ölçüp aradaki hareketi çiziyor. Geçişi desteklemeyen bir tarayıcıda da bağlantı aynı sayfayı açıyor.',
    },

    { type: 'h2', text: 'Animasyonlar Neden CSS' },
    {
      type: 'p',
      text: 'İlk sürümde `framer-motion` kullanıyordum. Ana sayfada nerelerde çağırdığıma baktım. Büyük kısmı, kartın ekranın altından içeri girerken hafifçe belirip yerine oturması içindi.',
    },
    {
      type: 'p',
      text: 'Bu hareketi artık `animation-timeline: view()` ile kartın görünür alandaki konumuna bağlıyorum. Kuralı `@supports` içine aldım. Tarayıcı özelliği tanımıyorsa kart baştan görünür durumda.',
    },
    {
      type: 'p',
      text: 'Hareketi azaltma tercihi açıksa belirme animasyonunu atlıyorum. Böylece kartı görmek için kaydırmayı sürdürmek gerekmiyor.',
    },

    { type: 'h2', text: 'Küçük Ama Benim İçin Önemli Parçalar' },
    { type: 'h3', text: 'Dünya Küresi' },
    {
      type: 'p',
      text: 'Küreyi `<canvas>` üzerine çiziyorum. Şehirlerin enlem ve boylamlarını ekran koordinatlarına çevirip aralarına yaylar yerleştirdim. Açılışta İstanbul’a bakıyor. Fareyle, parmağınla veya ok tuşlarıyla döndürebilirsin. Odağı küreye getirip Home tuşuna bastığında yeniden İstanbul’a dönüyor.',
    },
    { type: 'h3', text: 'İmza' },
    {
      type: 'p',
      text: 'Üst menüdeki el yazısı imzayı SVG olarak kullanıyorum. Böylece yalnızca adımı göstermek için ayrı bir yazı tipi yüklemiyorum.',
    },
    { type: 'h3', text: 'Kod Boyayıcı' },
    {
      type: 'p',
      text: 'Örneklerde sık kullandığım diller için küçük bir söz dizimi renklendiricisi yazdım. Kod sunucuda işleniyor, renkleri ise sayfanın teması belirliyor.',
    },
    { type: 'h3', text: 'Ekran Görüntüleri' },
    {
      type: 'p',
      text: 'İki teması olan projelerin ekran görüntülerini ayrı ayrı kaydettim. Hangisinin görüneceğine CSS karar veriyor. Küçük kartla geniş kapak aynı görüntünün farklı boyutlarını kullanabiliyor.',
    },

    { type: 'h2', text: 'İçerik Nasıl Yazılıyor' },
    {
      type: 'p',
      text: 'Her yazıyı bir TypeScript dosyasında bloklar hâlinde tutuyorum. Paragrafın metni, tablonun başlıkları ve kod örneğinin dili aynı `Block` tipinin farklı dalları. Örneğin tabloyu ekleyip satırları unutursam TypeScript eksik alanı gösteriyor.',
    },
    {
      type: 'p',
      text: "Başlık ve özet aynı dosyadan sitede, RSS'te ve paylaşım görselinde kullanılıyor. Okuma süresi de elle yazılmıyor, içerikten hesaplanıyor.",
    },

    { type: 'h2', text: 'Telefonda da Rahat Olsun' },
    {
      type: 'p',
      text: 'Uzun bir tablonun üçüncü sütununa gelince satırın başını unutuyordum. Dar ekranda satırları kartlara ayırıp her hücrenin yanına sütun adını koydum. Kürede de benzer bir ayrıntı vardı. Parmağınla sayfayı aşağı kaydırmak isterken bir anda dünyayı döndürmeye başlamaman gerekiyor.',
    },

    { type: 'h2', text: 'Sırada Ne Var' },
    {
      type: 'p',
      text: 'Bu yazının İngilizce sürümünü eklemek istiyorum. Önce kendi yazımda denemem gereken bir ayrıntı var. Başlıklar çevrildiğinde, birine gönderdiğim bölüm bağlantısı aynı yere gitmeye devam etmeli.',
    },
  ],
}

export default post
