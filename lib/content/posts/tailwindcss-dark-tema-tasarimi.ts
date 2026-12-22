import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'tailwindcss-dark-tema-tasarimi',
  tag: 'Tasarım',
  title: 'Koyu Temada Parlayan Çizgi ve Tailwind’in Sessizliği',
  excerpt:
    'Sınıf HTML’de duruyordu, CSS’te karşılığı yoktu, kimse de uyarmadı. Bu sitenin iki temasını tek renk listesine taşımam o çizgiyle başladı.',
  date: '2026-08-17',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: 'Bu sitenin ilk halinde ana sayfada iki bölümü ayıran ince bir çizgi vardı. Koyu temada yüzde sekiz opaklıkta, güç bela seçilen bir çizgi olmalıydı. Onun yerine ekranın ortasında neredeyse bembeyaz parlıyordu. Kod doğruydu. En azından öyle görünüyordu.',
    },

    { type: 'h2', text: 'Hiç CSS Üretmeyen Sınıf', id: 'hata-hic-css-uretmeyen-siniflar' },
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
      text: 'O zaman Tailwind CSS v3 kullanıyordum ve ayarlarımda `/10` opaklığı vardı, `/8` yoktu. Tailwind tanımadığı sınıf için ne hata veriyor ne uyarı. `dark:via-white/8` HTML’de duruyor, derlenen CSS’te karşılığı yok, tarayıcı da onu görmezden geliyor.',
    },
    {
      type: 'p',
      text: 'Asıl tuzak bundan sonrası. Koyu tema sınıfı, açık temanın rengini ezmek için var. Ezecek bir şey üretilmeyince açık temanın rengi geçerli kalıyor. Yani koyu tema boş kalmıyor, yanlış renkle çiziliyor. Boş kalsa ilk gün fark ederdim.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: 'Eski v3 kurulumunda yüzde sekizlik opaklığı `dark:via-white/[0.08]` yazarak verebilirdim. Burada anlattığım hata o zamanki ayarlarıma özgü. Bugün sitede v4 kullanıyorum.',
    },

    { type: 'h2', text: 'On Üç Ayrı Koyu', id: 'asil-sorun-daha-derindeydi' },
    {
      type: 'p',
      text: 'O çizginin peşine düşünce bileşenlere elle yazdığım koyu kart renklerini saydım. On üç tane çıktı. Çoğu aynı seviyedeki kartlardı. Yan yana bakınca birinin farklı durduğunu seziyordum, hangisi olduğunu söyleyemiyordum.',
    },
    {
      type: 'p',
      text: 'Renkleri nasıl göründüklerine göre değil, nerede durduklarına göre adlandırdım. Sayfanın zemini `--page-bg`, kart `--surface`, görselin oturduğu çukur alan `--surface-sunken`.',
    },
    {
      type: 'compare',
      label: 'Kartın zemin rengi',
      before: { label: 'Önce', value: 'bg-white dark:bg-[#0c0e17]' },
      after: { label: 'Sonra', value: 'bg-surface' },
      note: 'İkinci örnekte renk seçimini sayfanın teması belirliyor.',
    },
    {
      type: 'p',
      text: 'Bir kartın rengini değiştirmek için artık bir satırı düzenliyorum. `dark:` ile başlayan ikinci bir renk olmadığı için onu unutma ihtimalim de kalmadı.',
    },

    { type: 'h2', text: 'Renklerin Tek Listesi', id: 'tema-bugun-nasil-calisiyor' },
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
      text: 'İlk iki blok aynı adların iki temadaki değerleri. `@theme inline` bu adları Tailwind CSS v4 sınıflarına bağlıyor, ben bileşende `bg-surface` yazıyorum.',
    },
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

    { type: 'h2', text: 'Açık Tema Koyunun Tersi Değil', id: 'acik-temada-kenarlar-kaybolmustu' },
    {
      type: 'p',
      text: 'Aynı temizlikte açık temaya da baktım, orada kartların kenarı kaybolmuştu. Kenarlıkla zemin arasındaki kontrast bire bir buçuğu bulmuyordu. Koyu temada zarif duran bir gri, açık temada yok oluyor.',
    },
    {
      type: 'quote',
      text: 'Koyu temanın tersini alıp açık tema yapamazsın. İkisini de ayrı ayrı çizmen gerekiyor.',
    },
    {
      type: 'p',
      text: 'Bugün açık temada sayfa hafif mavi, kart bir ton açık, görselin arkası bir ton koyu. Koyu temada ise kart, yüzde dört buçuk opaklıkta beyaz. Saydam olduğu için altındaki zemine göre değişiyor, o yüzden bir karta karar verirken onu hem ana sayfada hem proje sayfasında görmem gerekiyor.',
    },

    { type: 'h2', text: 'İlk Karede Doğru Tema', id: 'titremeyi-onlemek' },
    {
      type: 'p',
      text: 'Sayfalar derleme sırasında hazırlandığı için sunucu kimin hangi temayı seçtiğini bilmiyor, herkese açık temayı gönderiyor. Tercihi React çalıştıktan sonra okusam koyu temayı seçen biri her açılışta bir anlık beyaz görürdü. Gece telefonla bakıyorsan bunun ne demek olduğunu biliyorsun.',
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
      text: 'Bu iki satır `<head>` içinde, tarayıcı ilk kareyi çizmeden önce çalışıyor. Tercih çerezde duruyor. Çerezi sunucuda okumak daha düzgün görünüyordu, denedim de. Next.js o zaman her sayfayı her istekte yeniden üretmek zorunda kalıyordu.',
    },

    { type: 'h2', text: 'Çizgiyi Kim Yakalardı?', id: 'bastan-yapsam' },
    {
      type: 'p',
      text: 'Derleyici uyarmadı, tarayıcı uyarmadı, ben de ekranda bir renk gördüğüm için üstünde durmadım. Bugün başlasam iki temanın kontrastını tasarım bitince değil, rengi seçerken ölçerdim.',
    },
    {
      type: 'p',
      text: 'v4’te `/8` artık çalışıyor. Yine de koyu temada garip bir renk görürsen önce derlenmiş CSS’te o sınıfı ara. HTML’de durması, var olduğu anlamına gelmiyor.',
    },
  ],
}

export default post
