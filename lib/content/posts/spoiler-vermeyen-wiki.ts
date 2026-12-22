import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'spoiler-vermeyen-wiki',
  tag: 'Ürün',
  title: 'Spoiler Koruması Dört Ay Boyunca Çalışmıyormuş',
  excerpt:
    'One Piece Hub’ın köşesindeki düğme “koruma açık” diyordu, kartlar ise her şeyi göstermeye devam ediyordu. Bir React hook’unun 37 ayrı kopyasını nasıl fark ettiğimi anlattım.',
  date: '2026-09-01',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: 'One Piece Hub’a 18 Nisan’da bir spoiler koruması ekledim. Okur kaldığı yeri seçiyor, düğme açılıyor, sonraki hikayelerin kartları bulanıklaşıyordu. En azından ben öyle sanıyordum. 31 Ağustos’ta menüden bir hikaye seçip sayfayı yenilemeden baktığımda gizlenen kart sayısı sıfırdı.',
    },
    {
      type: 'p',
      text: 'Düğme bu süre boyunca korumanın açık olduğunu söylemiş. Sitedeki en can sıkıcı hatam bu oldu, çünkü koruma hiç olmasaydı okur en azından dikkatli davranırdı.',
    },

    { type: 'h2', text: 'Bir Wiki Neden Spoiler Verir?', id: 'sitede-neler-var' },
    {
      type: 'p',
      text: 'One Piece bin bölümü geçmiş bir seri. Yan yana duran bölümlere topluca “ark”, birbirini tamamlayan arklara “saga” deniyor. Rehberde 36 ark ve 10 saga var. Alabasta’yı izleyen biri listede biraz aşağı indiğinde yıllar sonra kimin kiminle karşılaşacağını bir kapak görselinden öğrenebiliyor.',
    },
    {
      type: 'p',
      text: 'Üstelik bunu yapan içerik kötü niyetli değil. Karakterin tayfası, ödülü, ilk göründüğü yer, hepsi bir rehberde olması gereken bilgiler. Aynı bilgi bir okur için hatırlatma, bir başkası için sürprizin sonu.',
    },

    { type: 'h2', text: 'Kaldığın Yeri Sormak', id: 'okuyucuya-neredesin-diye-sormak' },
    {
      type: 'p',
      text: 'İlk aklıma gelen bölüm numarası sormaktı. Vazgeçtim, çünkü ben de kaçıncı bölümde olduğumu hatırlamıyorum. Ama Alabasta’yı bitirip bitirmediğimi biliyorum. Bu yüzden menüde arklar var, saga başlıkları altında gruplanmış halde.',
    },

    { type: 'h2', text: 'Spoiler’ın Koddaki Tanımı', id: 'spoiler-nedir-kod-acisindan' },
    {
      type: 'p',
      text: '“Önemli olayları gizle” diye bir kural yazamazdım. Neyin önemli olduğuna her kart için ayrı ayrı karar vermem gerekirdi. Hikaye sırayla ilerlediği için daha basit bir tanım yetti: seçtiğin arktan sonra gelen her şey spoiler.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'hooks/useSpoilerGate.tsx',
      text: `const isSpoiler = useCallback((arcSlug: string | undefined) => {
  if (!active || !arcSlug) return false
  const targetIndex = ARCS.findIndex(a => a.slug === arcSlug)
  if (targetIndex === -1) return false
  return targetIndex > currentArcIndex
}, [active, currentArcIndex])`,
    },
    {
      type: 'p',
      text: '`>` işareti bilinçli. Alabasta’yı seçersen Alabasta’nın kendisi açık kalıyor. Arkın ortasındaysan sonuyla ilgili bir şey görebilirsin. `>=` kullansaydım bu kez de izlediğin arkın kartına bakamazdın.',
    },
    {
      type: 'p',
      text: 'Arkı belli olmayan içerikte fonksiyon `false` dönüyor, yani kart açık kalıyor. Emin olamadığımda gizlemek daha güvenli görünüyordu ama tek bir eksik kayıt yüzünden sayfanın sebepsiz yere kararmasını istemedim. Karşılığında yeni içerik eklerken arkı unutursam spoiler’ı ben vermiş oluyorum.',
    },

    { type: 'h2', text: '37 Kopya, Tek Düğme', id: 'perde-aylarca-hicbir-seyi-ortmemis' },
    {
      type: 'p',
      text: 'Hatayı bulmak zor oldu, çünkü mantıkta bir yanlış yoktu. `localStorage` içinde doğru ark yazıyordu. Sayfayı yenilediğimde 35 kart gizleniyordu. Yenilemeden baktığımda sıfır.',
    },
    {
      type: 'p',
      text: '`useSpoilerGate()` içinde `useState` kullanmıştım ve bu hook’u hem menüde hem de listedeki 36 kartın her birinde çağırıyordum. React her çağrı için ayrı bir değer tutar. Menüden ark seçtiğimde yalnızca menünün kopyası değişiyordu. Kartlardaki 36 kopya, sayfa yenilenip `localStorage` tekrar okunana kadar eski seçimle duruyordu.',
    },
    {
      type: 'compare',
      label: 'Koruma Açıldı, Sayfa Yenilenmedi',
      before: { label: 'Her bileşen kendi kopyasını tutuyor', value: '0 kart gizli' },
      after: { label: 'Hepsi tek kopyayı okuyor', value: '35 kart gizli' },
      note: 'Sayfayı yenileyince ilk sürümde de 35 kart gizleniyordu. Hatanın fark edilmesini zorlaştıran da buydu.',
    },
    {
      type: 'p',
      text: 'Düzeltme kısa sürdü: değeri `SpoilerGateProvider` içine aldım, menü ve kartlar artık React Context üzerinden aynı değeri okuyor. Sitede tema ve oturum bu şekilde çalışıyordu. Doğru örnek zaten aynı projede duruyormuş.',
    },
    {
      type: 'p',
      text: 'Aynı gün düğmenin ne söylediğini de değiştirdim. Eskiden ark seçilmemişken bile koruma açık diyebiliyordu. Şimdi “Bu arc’tan sonraki 22 arc gizleniyor” gibi bir cümle yazıyor. Sayı yanlışsa bunu artık görebiliyorum.',
    },
    {
      type: 'quote',
      text: 'Görünüp çalışmayan bir koruma, hiç olmayandan daha kötü. Okur ona güvenip dikkatini bırakıyor.',
    },

    { type: 'h2', text: 'Gizli Kart Nasıl Görünmeli?', id: 'gizlenen-sey-nasil-gorunmeli' },
    {
      type: 'p',
      text: 'Gizlenen kartları listeden tamamen kaldırabilirdim. O zaman liste ortasından kesilirdi ve site bozuk görünürdü. Bir arkın var olduğunu bilmek spoiler değil, içinde ne olduğunu bilmek spoiler. Bu yüzden kart yerinde duruyor. Başlığı, özeti ve görseli bulanık, üstünde “Spoiler” yazıyor. Tıklayınca yalnızca o kart açılıyor.',
    },
    {
      type: 'callout',
      variant: 'warning',
      text: 'Bulanıklık tarayıcıda, CSS ile yapılıyor. Sayfanın kaynağına bakan biri her şeyi okuyabilir. Bunu bir kilit olarak tasarlamadım, kendi gözünü korumak isteyen okur için bir perde.',
    },
    {
      type: 'p',
      text: 'Perdenin bir açığı daha var ve onu henüz kapatmadım. Gizli kartın `aria-label` metninde saga adı geçiyor. Ekrana bakan okurdan sakladığım adı, ekran okuyucu kullanan okura sesli söylüyorum.',
    },

    { type: 'h2', text: 'İçerik Neden Veri Tabanında Değil?', id: 'nasil-kurdum' },
    {
      type: 'p',
      text: 'Arkları, karakterleri ve yarışma sorularını TypeScript dosyalarında tutuyorum. Site Next.js 14 ile yazıldı ve bu sayfalar derleme sırasında hazırlanıyor. Bir karaktere zorunlu bir alan eklemeyi unutursam site derlenmiyor. Yazım düzelttiğimde de Git’te bir satır değişiyor.',
    },
    {
      type: 'p',
      text: 'Veri tabanında yalnızca okura ait olanlar var: izlediği bölümler ve en iyi yarışma puanları. Üye olmayanların listesi tarayıcısında kalıyor.',
    },

    { type: 'h2', text: 'Karakterleri Çembere Dizmek', id: 'karakter-iliskileri-neden-cember' },
    {
      type: 'p',
      text: 'Karakter ilişkileri sayfasında kimin kiminle akraba, dost ya da düşman olduğu görünüyor. Böyle şemalar genelde fizik benzetimiyle çizilir, düğümler birbirini iter ve sistem kendi dengesini bulur. Ben karakterleri bir çembere eşit aralıkla dizdim.',
    },
    {
      type: 'p',
      text: 'Böylece Luffy her açılışta aynı yerde. “Yalnızca düşmanlıklar” dediğimde karakterler yerinde kalıyor, sadece çizgiler değişiyor. İki görünümü ancak böyle karşılaştırabiliyorum. Telefonda çember küçülünce isimler okunmuyordu, orada seçilen karakterin ilişkilerini alt alta yazıyorum.',
    },

    { type: 'h2', text: 'Perdenin Örtmediği Yer', id: 'ne-ogrendim' },
    {
      type: 'p',
      text: 'Koruma bugün yalnızca ark listesinde çalışıyor. Karakter sayfaları ve ilişki şeması hala her şeyi gösteriyor.',
    },
    {
      type: 'p',
      text: 'Orada tek bir ark numarası yetmiyor. İki karakterin ilk göründüğü bölümü bilsem bile akraba olduklarını yüzlerce bölüm sonra öğrenmiş olabiliriz. Her ilişki için “bu bilgi hangi bölümde açıklandı” sorusunun cevabını da elle girmem gerekiyor. O bilgi olmadan korumayı oraya taşırsam yine çalışıyormuş gibi görünen bir düğme yapmış olurum.',
    },
  ],
}

export default post
