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
    'Tailwind sınıfı HTML’de duruyordu, CSS dosyasında ise yoktu. İnce bir ayırıcıyı düzeltirken bu sitenin renklerini ve tema tercihini nasıl düzenledim?',
  date: '2026-08-17',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Koyu temada ana sayfayı açınca gözüme ilk çarpan şey ince, bembeyaz bir çizgiydi. Sayfanın iki bölümünü hafifçe ayırsın diye eklemiştim. Opaklığını azaltmak için yazdığım sınıf da yerli yerindeydi. En azından HTML’de.',
    },

    { type: 'h2', text: 'Tema Bugün Nasıl Çalışıyor' },
    {
      type: 'steps',
      items: [
        {
          title: 'Tema tercihi',
          text: 'Düğmeye bastığında tarayıcı hem sayfanın temasını değiştiriyor hem de tercihini bir çereze kaydediyor.',
        },
        {
          title: 'İlk çizim',
          text: 'Sayfanın başındaki küçük betik çerezi okuyup `<html>` etiketine `data-theme` değerini yazıyor.',
        },
        {
          title: 'Renkler',
          text: 'Zemin, kart, çizgi ve metin için ayrı CSS değişkenleri tanımladım. Temayı değiştirince her değişken karşılık gelen rengini alıyor.',
        },
        {
          title: 'Proje görselleri',
          text: 'Bir projenin iki temada da ekran görüntüsü varsa sayfada hangisinin görüneceğini CSS belirliyor. Tek temalı projelerde aynı görseli kullanıyorum.',
        },
      ],
    },
    {
      type: 'code',
      lang: 'css',
      file: 'app/globals.css',
      text: `:root {
  --page-bg: #e3e9f0;      /* zemin */
  --surface: #edf1f6;      /* kart: zeminden açık, masadaki kağıt */
  --surface-sunken: #dce5ef;
  --line: rgb(16 32 52 / 0.11);
  --text-strong: #0e1a28;
  --text-body: #3a4a5c;
}

:root[data-theme="dark"] {
  --page-bg: #050a14;
  --surface: rgb(255 255 255 / 0.045);
  --surface-sunken: rgb(0 0 0 / 0.3);
  --line: rgb(255 255 255 / 0.11);
  --text-strong: #eaf1f8;
  --text-body: #94a7ba;
}`,
    },
    {
      type: 'p',
      text: 'Kartta `bg-surface`, açıklamasında `text-body` yazıyorum. Örneğin koyu temadaki kartları biraz açacaksam `--surface` değerinin koyu temaya ait satırını değiştiriyorum.',
    },

    { type: 'h2', text: 'Hata: Hiç CSS Üretmeyen Sınıflar' },
    {
      type: 'p',
      text: 'Sitenin ilk sürümünü Tailwind v3 ile yazmıştım. O çizginin ortasındaki beyaz rengin yüzde sekiz opaklıkta görünmesi gerekiyordu. Derlenmiş CSS dosyasında ilgili kuralı arayınca neden görmediğimi anladım.',
    },
    {
      type: 'p',
      text: 'Kullandığım yapılandırmada `bg-white/10` için bir kural üretiliyordu. `bg-white/8` içinse tanımlı bir opaklık değeri yoktu. Derleme bu eksikliği bildirmeden tamamlanıyordu. Ayırıcıdaki `dark:via-white/8` sınıfının başına da bu gelmişti.',
    },
    {
      type: 'code',
      lang: 'tsx',
      text: `// Koyu tema sınıfı hiç CSS üretmiyordu
<div className="bg-gradient-to-r from-transparent dark:via-white/8 via-slate-200 to-transparent" />

// Sonuç: koyu temada via rengi açık temanın via-slate-200'üne düşüyor,
// yani neredeyse beyaz, tam opak bir çizgi.`,
    },
    {
      type: 'p',
      text: 'Degradenin ortasındaki rengi `via-slate-200` belirliyordu. Koyu temada onu değiştirecek kural hiç üretilmediğinden açık gri yerinde kalıyordu. Başka bileşenleri taradığımda benzer opaklık değerlerine tekrar rastladım.',
    },
    {
      type: 'callout',
      variant: 'info',
      text: 'Bu örnek sitenin eski Tailwind v3 kurulumundan kaldı. v4’e geçtikten sonra da renk beklediğim gibi görünmüyorsa önce tarayıcıya giden CSS’te ilgili sınıfı arıyorum.',
    },

    { type: 'h2', text: 'Asıl Sorun Daha Derindeydi' },
    {
      type: 'p',
      text: 'Diğer bileşenleri tararken neredeyse aynı işi yapan kartlara ayrı ayrı koyu renk kodları verdiğimi fark ettim. Ana sayfadan bir yazıya geçtiğinde sayfanın zemini bile değişiyordu.',
    },
    {
      type: 'p',
      text: 'Önce hangi yüzeylere ihtiyaç duyduğumu yazdım. Sayfanın zemini, kart, kartın üstünde duran küçük bir kutu ve kartın içine gömülü alan. Her birine iki temada da kullanabileceğim bir isim verdim.',
    },
    {
      type: 'compare',
      label: 'Bir Kartın Zemin Tanımı',
      before: { label: 'Önce', value: 'bg-white dark:bg-[#0c0e17]' },
      after: { label: 'Sonra', value: 'bg-surface' },
      note: '`bg-surface` kullanan kartlar aynı renk değişkenini izliyor.',
    },

    { type: 'h2', text: 'Açık Temada Kenarlar Kaybolmuştu' },
    {
      type: 'p',
      text: 'Koyu temadaki çizgiyi inceltmeye uğraşırken açık temada tam tersiyle karşılaştım. Kartın sınırı zeminle neredeyse birleşiyordu. Alt bilgideki simgeleri de seçmek zordu. Aynı opaklık değerinin iki zeminde ne kadar farklı göründüğünü en iyi bu simgelerde fark ettim.',
    },
    {
      type: 'p',
      text: 'Açık tema için zeminde soğuk bir kırık beyaz, kartlarda daha açık bir ton seçtim. Görsel çerçevelerini de hafifçe maviye çektim. Varsayılan tema olarak bu paleti kullanıyorum.',
    },

    { type: 'h2', text: 'Titremeyi Önlemek' },
    {
      type: 'p',
      text: 'Bir de renk değişiminin zamanlaması var. Derlemede hazırladığım HTML’de açık tema seçili. Koyu temayı tercih ettiysen ve ben bu tercihi React çalıştıktan sonra okursam önce açık sayfayı görebilirsin. O yüzden çerezi okuyan betiği `<head>` içine aldım.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'lib/theme.ts',
      text: `// <head> içinde, her şeyden önce çalışır (sadeleştirilmiş hali).
const m = document.cookie.match(/(?:^|; )theme=(dark|light)/)
document.documentElement.dataset.theme = m ? m[1] : 'light'`,
    },
    {
      type: 'p',
      text: 'Üst menüdeki düğme ve komut paleti aynı `data-theme` değerini izliyor. Birinden temayı değiştirince ötekinin de yeni seçimi göstermesi için iki ayrı durum tutmam gerekmiyor.',
    },

    { type: 'h2', text: 'Baştan Yapsam' },
    {
      type: 'p',
      text: 'Bugün bu siteye baştan başlasam ilk iş bir kart, bir ayırıcı ve bir simgeyi iki zeminde de yan yana koyardım. Bunları çoğaltmadan önce kontrastlarını ölçer, sonra renklerini ortak değişkenlere bağlardım. O beyaz çizgiyi bulmak için sitenin tamamını yazmış olmama gerek yoktu.',
    },
  ],
}

export default post
