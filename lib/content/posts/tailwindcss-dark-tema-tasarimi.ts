import type { BlogPost } from '../types'

/*
 * 9 Ekim 2026: yazı yalnız eski bir Tailwind v3 hatasını anlatıyordu ve
 * sitenin bugünkü tema düzeniyle (çerez + data-theme, v4 tokenları)
 * çelişiyordu. Şimdi önce temanın bugün nasıl çalıştığını anlatıyor, hata
 * ise "neden böyle kurdum"un hikayesi olarak kalıyor.
 */
export const post: BlogPost = {
  slug: 'tailwindcss-dark-tema-tasarimi',
  tag: 'Tasarım',
  title: 'Koyu Temada Bembeyaz Bir Çizginin Peşinde',
  excerpt:
    'Koyu temada belli belirsiz görünmesi gereken bir çizgi gözüme batıyordu. HTML’de doğru yere bakıyordum. Asıl ipucu tarayıcıya giden CSS dosyasındaydı.',
  date: '2026-08-17',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Ana sayfada iki bölümün arasına, ortası biraz aydınlık, uçları saydam bir çizgi koymuştum. Koyu temaya geçince çizginin ortası bembeyaz parlıyordu. Tarayıcıda öğeyi seçip sınıflarına baktım. Beyazı yüzde sekiz opaklıkta gösteren `dark:via-white/8` tam bıraktığım yerdeydi.',
    },

    { type: 'h2', text: 'Tema bugün nasıl çalışıyor?' },
    {
      type: 'p',
      text: 'Şimdi aynı ayırıcıyı yazsam rengi iki tema için tek bir yerden ayarlarım. Nasıl çalıştığını görmek için bu sayfanın temasını değiştirip yenilemek yeterli.',
    },
    {
      type: 'steps',
      items: [
        {
          title: 'Tema tercihi',
          text: 'Üst menüdeki düğmeyle koyu temaya geçtiğinde seçimin tarayıcıda bir çereze kaydediliyor.',
        },
        {
          title: 'Sayfayı yeniden açtığında',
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
      text: 'İlk iki bölümde tema renklerini, sondaki `@theme inline` içinde de Tailwind CSS v4’te kullanacağım adları tanımlıyorum. Böylece karta `bg-surface`, açıklamasına `text-body` yazabiliyorum. Koyu temada metni biraz açmak istersem değiştireceğim yer `--text-body` satırı.',
    },

    { type: 'h2', text: 'Hata — hiç CSS üretmeyen sınıflar' },
    {
      type: 'p',
      text: 'O beyaz çizgi sitenin ilk sürümünden, Tailwind CSS v3 kullandığım dönemden kalma. O zamanlar koyu temada rengi değişecek her öğeye ayrı bir `dark:` sınıfı yazıyordum.',
    },
    {
      type: 'p',
      text: 'Çizgiyi seçtiğimde HTML’de gördüğüm `dark:via-white/8` için tarayıcının stil panelinde tek satır bulamadım. Derlenmiş CSS dosyasını açtım. Orada da yoktu.',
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
      text: 'Kullandığım ayarlarda `bg-white/10` için yüzde onluk bir opaklık değeri tanımlıydı. `bg-white/8` içinse karşılığı yoktu. Tailwind aynı nedenle `dark:via-white/8` kuralını da üretmemişti. Geriye yalnızca açık temadaki `via-slate-200` kalmıştı. Koyu zeminde bembeyaz gördüğüm şey aslında o açık griydi.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: 'Eski v3 kurulumunda yüzde sekizlik opaklığı `dark:via-white/[0.08]` yazarak verebilirdim. Burada anlattığım hata o zamanki ayarlarıma özgü. Bugün sitede v4 kullanıyorum.',
    },

    { type: 'h2', text: 'Asıl sorun daha derindeydi' },
    {
      type: 'p',
      text: 'Başka nerede aynı hatayı yaptığımı görmek için `dark:` ile başlayan sınıfları aradım. Birbirinin neredeyse aynısı olan kartlarda bile farklı lacivertler kullanmışım. Ana sayfadan bir yazıya geçince zemin de renk değiştiriyordu.',
    },
    {
      type: 'p',
      text: 'Bir kartı düzeltince diğerlerini tek tek hatırlamam gerekiyordu. O yüzden renkleri nerede kullandığıma göre adlandırdım. Sayfanın zemini `--page-bg`, kartın kendisi `--surface`, içine oturan görselin arkası `--surface-sunken` oldu.',
    },
    {
      type: 'compare',
      label: 'Kartın zemin rengi',
      before: { label: 'Önce', value: 'bg-white dark:bg-[#0c0e17]' },
      after: { label: 'Sonra', value: 'bg-surface' },
      note: 'İkinci örnekte renk seçimini sayfanın teması belirliyor.',
    },

    { type: 'h2', text: 'Açık temada kenarlar kaybolmuştu' },
    {
      type: 'p',
      text: 'Koyu temada biraz önce anlattığım çizgi gözüme batarken açık temada kartların nerede bittiğini güçlükle seçiyordum. Aynı sorun sayfanın sonundaki simgelerde de vardı. İki temada aynı opaklığı kullanınca arka planın rengi sonucu sandığımdan çok daha fazla etkiliyordu.',
    },
    {
      type: 'p',
      text: 'Açık temada sayfanın zeminine biraz mavi kattım. Kartları zeminden bir ton açık, görsellerin oturduğu alanı ise bir ton koyu yaptım. Bir kartın sınırlarını görmek için artık yalnızca incecik bir çizgiye bakmam gerekmiyor.',
    },

    { type: 'h2', text: 'Titremeyi önlemek' },
    {
      type: 'p',
      text: 'Koyu temayı seçip sayfayı yenilediğini düşün. Sitenin hazır HTML’inde açık tema seçili. Tercihini okumak için React’i beklersem tarayıcı açık renkli sayfayı çoktan çizmiş olabilir. Ekranda bir anlık parlama görürsün.',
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
      text: 'Bu yüzden betiği `<head>` içine yerleştirdim. Sayfa açıldıktan sonra da üst menüdeki düğme ve komut paleti aynı `data-theme` değerini okuyor. Birinden temayı değiştirirsen diğerinde de yeni seçimi görüyorsun.',
    },

    { type: 'h2', text: 'Baştan yapsam' },
    {
      type: 'p',
      text: 'Bir kartı, bir ayırıcıyı ve bir simgeyi iki zeminde yan yana denerdim. Önce kontrastlarını ölçer, sonra sayfaları kurmaya başlardım. Bir renk yine beklediğimden parlak çıkarsa sınıfın adını HTML’de aramadan önce tarayıcının o öğeye gerçekte hangi rengi verdiğine bakarım.',
    },
  ],
}

export default post
