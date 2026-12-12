import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'tailwindcss-dark-tema-tasarimi',
  tag: 'Tasarım',
  title: 'Tailwind CSS ile Açık ve Koyu Tema',
  excerpt:
    'Kartların ve metinlerin renklerini iki tema için de aynı CSS değişkenleriyle yönetiyorum. Sayfaların statik kalması için tema tercihini tarayıcıda, sayfa ekrana gelmeden önce okuyorum.',
  date: '2026-08-17',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Bu sitede temayı değiştirince kartların, metinlerin ve çizgilerin renkleriyle birlikte bazı projelerin ekran görüntüleri de değişiyor. Tüm sayfalarda aynı tercihi kullanmak için seçimi bir çerezde saklıyorum. Sayfa açılırken bu bilgiyi tarayıcı okuyor.',
    },

    { type: 'h2', text: 'Tema bugün nasıl çalışıyor?' },
    {
      type: 'steps',
      items: [
        {
          title: 'Tema tercihi',
          text: 'Üst menüdeki düğmeyle koyu temaya geçtiğinde seçimin tarayıcıda bir çereze kaydediliyor.',
        },
        {
          title: 'İlk görüntü',
          text: 'Tarayıcı sayfayı ekrana çizmeden önce kısa bir betik çerezi okuyup `<html>` etiketine `data-theme="dark"` yazıyor.',
        },
        {
          title: 'Renkler',
          text: '`data-theme` değişince sayfanın zemini, metinler ve çizgiler için tanımladığım CSS değişkenleri yeni değerlerini alıyor.',
        },
        {
          title: 'Proje görselleri',
          text: 'Projenin koyu temada da ekran görüntüsü varsa CSS onu gösteriyor. Tek görünümü olan projelerde ise kapak aynı kalıyor.',
        },
      ],
    },
    {
      type: 'code',
      lang: 'css',
      file: 'app/globals.css',
      text: `/* app/globals.css dosyasından seçilmiş satırlar */
:root {
  --page-bg: #e3e9f0;
  --surface: #edf1f6;
  --surface-sunken: #dce5ef;
  --line: rgb(16 32 52 / 0.11);
  --text-body: #3a4a5c;
}

:root[data-theme="dark"] {
  --page-bg: #050a14;
  --surface: rgb(255 255 255 / 0.045);
  --surface-sunken: rgb(0 0 0 / 0.3);
  --line: rgb(255 255 255 / 0.11);
  --text-body: #a8bacc;
}

@theme inline {
  --color-surface: var(--surface);
  --color-body: var(--text-body);
  --color-line: var(--line);
}`,
    },
    {
      type: 'p',
      text: 'İlk iki bölümde açık ve koyu temanın renklerini tanımlıyorum. `@theme inline` içinde bu değerleri Tailwind CSS v4 ile kullandığım sınıflara bağlıyorum. Örneğin karta `bg-surface`, açıklamasına `text-body` yazıyorum. Koyu temada metni biraz açmak istersem o temanın `--text-body` değerini değiştirmem yeterli.',
    },

    { type: 'h2', text: 'Tailwind’in üretmediği bir stil', id: 'hata-hic-css-uretmeyen-siniflar' },
    {
      type: 'p',
      text: 'Tailwind CSS v3 kullandığım ilk sürümde her öğenin koyu temadaki rengini `dark:` ile belirliyordum. İki bölüm arasına yerleştirdiğim çizginin ortası açık temada gri, koyu temada ise yüzde sekiz opaklıkta beyaz olacaktı.',
    },
    {
      type: 'code',
      lang: 'tsx',
      text: `<div className="
  h-px bg-gradient-to-r from-transparent to-transparent
  via-slate-200 dark:via-white/8
" />`,
    },
    {
      type: 'p',
      text: 'O zamanki ayarlarımda `/10` için bir opaklık değeri vardı, `/8` için yoktu. Bu yüzden HTML’de `dark:via-white/8` görünmesine rağmen derlenmiş CSS dosyasında karşılığı bulunmuyordu. Koyu temada da `via-slate-200` geçerli kalıyor ve çizgi beklediğimden parlak görünüyordu.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: 'Eski v3 kurulumunda yüzde sekizlik opaklığı `dark:via-white/[0.08]` yazarak verebilirdim. Burada anlattığım hata o zamanki ayarlarıma özgü. Bugün sitede v4 kullanıyorum.',
    },

    { type: 'h2', text: 'Renkleri kullanıldıkları yere göre adlandırmak', id: 'asil-sorun-daha-derindeydi' },
    {
      type: 'p',
      text: 'Ana sayfadaki proje kartıyla yazı listesindeki kartın zeminini aynı tutmak için ikisine de açık ve koyu tema renklerini ayrı ayrı yazıyordum. Sınıflardan birini değiştirdiğimde aynı renge sahip diğer kartları da bulup güncellemem gerekiyordu.',
    },
    {
      type: 'p',
      text: 'Şimdi sayfanın zemini için `--page-bg`, kartlar için `--surface`, görsellerin arkasındaki alan için de `--surface-sunken` kullanıyorum.',
    },
    {
      type: 'compare',
      label: 'Kartın zemin rengi',
      before: { label: 'Önce', value: 'bg-white dark:bg-[#0c0e17]' },
      after: { label: 'Sonra', value: 'bg-surface' },
      note: 'İkinci örnekte renk seçimini sayfanın teması belirliyor.',
    },

    { type: 'h2', text: 'Kartların sınırları', id: 'acik-temada-kenarlar-kaybolmustu' },
    {
      type: 'p',
      text: 'Açık temada sayfanın zeminini hafif mavi, kartları bir ton açık, görsellerin yerleştiği alanı da bir ton koyu tuttum. Böylece ince bir kenarlık kullanırken de kartın nerede başlayıp bittiği seçilebiliyor.',
    },
    {
      type: 'p',
      text: 'Koyu temada kartın zemininde düşük opaklıkta beyaz kullanıyorum. Saydam bir rengin ekrandaki görünümü altındaki renge de bağlı. Bu yüzden kartı kontrol ederken onu ana sayfada ve proje sayfasında kullandığım zeminlerin üzerinde ayrı ayrı inceliyorum.',
    },

    { type: 'h2', text: 'Sayfa açılırken doğru temayı göstermek', id: 'titremeyi-onlemek' },
    {
      type: 'p',
      text: 'Sitenin derleme sırasında hazırlanan HTML dosyalarında varsayılan tema açık. Koyu temayı seçmiş birinin tercihini React çalıştıktan sonra okursam tarayıcı o arada sayfayı açık temada gösterebilir. Bunu önlemek için `<head>` içine kısa bir betik ekledim.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/theme.ts',
      text: `// Betiğin tema tercihini okuyan kısmı
const match = document.cookie.match(/(?:^|; )theme=(dark|light)/)
document.documentElement.dataset.theme = match ? match[1] : 'light'`,
    },
    {
      type: 'p',
      text: 'Betik, çerezin değerini sayfa ekrana gelmeden önce `<html>` etiketine yazıyor. Tercih yoksa açık tema kalıyor. Sunucu, farklı tercihlere sahip ziyaretçilere aynı HTML dosyasını gönderebiliyor.',
    },

    { type: 'h2', text: 'Tema geçişi', id: 'bastan-yapsam' },
    {
      type: 'p',
      text: 'Üst menüdeki düğmeyle komut paleti aynı `switchTheme` fonksiyonunu çağırıyor. Bu fonksiyonda tercihi çereze kaydedip `data-theme` değerini ve tarayıcının adres çubuğu için kullandığı `theme-color` etiketini güncelliyorum.',
    },
    {
      type: 'p',
      text: 'Tarayıcı View Transitions API’yi destekliyorsa yeni tema düğmeye bastığım noktadan daire şeklinde yayılıyor. Hareketi azaltma tercihi açıksa veya tarayıcı bu özelliği desteklemiyorsa aynı güncellemeyi animasyon olmadan yapıyorum.',
    },
  ],
}

export default post
