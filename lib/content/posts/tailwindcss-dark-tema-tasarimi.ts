import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'tailwindcss-dark-tema-tasarimi',
  tag: 'Tasarım',
  title: 'Koyu Temada Fazla Parlak Duran Çizgi',
  excerpt:
    'Koyu temada olması gerekenden parlak duran bir çizgi vardı. Sebebini ararken Tailwind’in bazı sınıflara hiç CSS üretmediğini gördüm, sonunda da sitenin bütün renklerini tek listeye taşıdım.',
  date: '2026-08-17',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'Bu sitenin ilk halinde ana sayfada iki bölümü ayıran ince bir çizgi vardı. Koyu temada yüzde sekiz opaklıkta, zor seçilen bir çizgi olması gerekiyordu ama ben parlak bir gri görüyordum. Kod doğru göründüğü için uzun süre “biraz açık kalmış” deyip geçtim.',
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
      text: 'O zaman Tailwind CSS v3 kullanıyordum ve ayarlarımda `/10` opaklığı vardı, `/8` yoktu. Tailwind tanımadığı bir sınıf görünce hata da uyarı da vermiyor. `dark:via-white/8` HTML’de duruyor ama derlenen CSS’te karşılığı olmadığı için tarayıcı onu görmezden geliyor.',
    },
    {
      type: 'p',
      text: 'Koyu tema sınıfının işi açık temanın rengini ezmek. O sınıf üretilmeyince açık temanın rengi geçerli kalıyor, yani koyu temada çizgi kaybolmuyor, yanlış renkle çiziliyor. Hiç görünmeseydi ilk gün fark ederdim.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: 'Eski v3 kurulumunda yüzde sekizlik opaklığı `dark:via-white/[0.08]` yazarak verebilirdim. Bu hata o zamanki ayarlarımla ilgili, bugün sitede v4 kullanıyorum.',
    },

    { type: 'h2', text: 'On Üç Ayrı Koyu', id: 'asil-sorun-daha-derindeydi' },
    {
      type: 'p',
      text: 'O çizginin peşine düşünce bileşenlere elle yazdığım koyu kart renklerini de saydım, on üç tane çıktı. Çoğu aynı seviyedeki kartlardı. Yan yana bakınca birinin farklı durduğunu seziyordum ama hangisi olduğunu söyleyemiyordum.',
    },
    {
      type: 'p',
      text: 'Renklere isim verirken nasıl göründüklerine değil, nerede kullanıldıklarına baktım. Sayfanın zemini `--page-bg`, kart `--surface`, görselin oturduğu çukur alan `--surface-sunken` oldu.',
    },
    {
      type: 'compare',
      label: 'Kartın Zemin Rengi',
      before: { label: 'Önce', value: 'bg-white dark:bg-[#0c0e17]' },
      after: { label: 'Sonra', value: 'bg-surface' },
      note: 'İkinci örnekte rengi sayfanın teması belirliyor.',
    },
    {
      type: 'p',
      text: 'Bir kartın rengini değiştirmek için artık tek satırı düzenliyorum. Yanında `dark:` ile başlayan ikinci bir renk olmadığı için onu güncellemeyi unutmam da mümkün değil.',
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
      text: 'İlk iki blok aynı adların iki temadaki değerleri. `@theme inline` bu adları Tailwind CSS v4 sınıflarına bağlıyor, ben de bileşende `bg-surface` yazıp geçiyorum.',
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
      text: 'Aynı temizlikte açık temaya da baktım ve kartların kenarının neredeyse görünmediğini fark ettim. Kenarlıkla zemin arasındaki kontrast 1,12’ye 1’di. Koyu temada güzel duran bir gri açık temada seçilmiyor.',
    },
    {
      type: 'p',
      text: 'Bugün açık temada sayfa hafif mavi, kart bir ton açık, görselin arkası bir ton koyu. Koyu temada kart yüzde dört buçuk opaklıkta beyaz. Saydam olduğu için altındaki zemine göre rengi değişiyor, bu yüzden kart rengine dokunursam hem ana sayfaya hem proje sayfasına bakmam gerekiyor.',
    },

    { type: 'h2', text: 'İlk Karede Doğru Tema', id: 'titremeyi-onlemek' },
    {
      type: 'p',
      text: 'Sayfalar derleme sırasında hazırlandığı için sunucu kimin hangi temayı seçtiğini bilmiyor, herkese açık temayı gönderiyor. Tercihi React çalıştıktan sonra okusam koyu temayı seçen biri her açılışta bir anlığına beyaz ekran görürdü. Gece telefona bakarken hiç hoş olmuyor.',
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
      text: 'Bu iki satır `<head>` içinde, tarayıcı ilk kareyi çizmeden önce çalışıyor. Tercih çerezde duruyor. Çerezi sunucuda okumak daha düzgün göründüğü için önce onu denedim ama Next.js o zaman her sayfayı her istekte yeniden üretmek zorunda kalıyordu.',
    },

    { type: 'h2', text: 'Bugün Olsa Ne Yapardım?', id: 'bastan-yapsam' },
    {
      type: 'p',
      text: 'Bu hatada beni ne derleyici ne tarayıcı uyardı, ben de ekranda bir renk gördüğüm için üstünde durmadım. Bugün başlasam iki temanın kontrastını rengi seçerken ölçerdim, tasarımın bitmesini beklemezdim.',
    },
    {
      type: 'p',
      text: 'v4’te `/8` artık çalışıyor. Yine de koyu temada garip bir renk görürsen önce o sınıfın derlenmiş CSS’te olup olmadığına bak, HTML’de yazıyor olması yetmiyor.',
    },
  ],
}

export default post
