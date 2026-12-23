import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'spoiler-vermeyen-wiki',
  tag: 'Ürün',
  title: 'Spoiler Koruması Dört Ay Boyunca Yarım Çalışmış',
  excerpt:
    'One Piece Hub’daki düğme korumanın açık olduğunu söylüyordu ama sayfa yenilenene kadar kartların hepsi okunuyordu. Sebebi aynı React hook’unun 37 ayrı kopyasıydı.',
  date: '2026-09-01',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'One Piece Hub’a 18 Nisan’da bir spoiler koruması ekledim. Kaldığın yeri seçiyorsun, düğme açılıyor, sonraki hikayelerin kartları bulanıklaşıyor. Dört ay boyunca böyle çalıştığını sandım. 31 Ağustos’ta menüden bir hikaye seçip sayfayı yenilemeden baktığımda gizlenen kart sayısı sıfırdı.',
    },
    {
      type: 'p',
      text: 'Düğme bütün bu süre boyunca korumanın açık olduğunu yazıyormuş. Sitede en çok canımı sıkan hata bu oldu. Hiç koruma olmasa okur en azından kendi dikkat ederdi.',
    },

    { type: 'h2', text: 'Bir Wiki Neden Spoiler Verir?', id: 'sitede-neler-var' },
    {
      type: 'p',
      text: 'One Piece bin bölümü geçmiş bir seri. Yan yana duran bölümlere topluca “ark”, birbirini tamamlayan arklara “saga” deniyor, rehberde 36 ark ve 10 saga var. Alabasta’yı izleyen biri listede biraz aşağı inince yıllar sonra kimin kiminle karşılaşacağını bir kapak görselinden öğrenebiliyor.',
    },
    {
      type: 'p',
      text: 'Bunları siteden çıkarmak da çözüm değil. Karakterin tayfası, ödülü, ilk göründüğü yer bir rehberde zaten olması gereken bilgiler. Seriyi bitirmiş biri bunlara hatırlamak için bakıyor, yeni başlayanın ise tadı kaçıyor.',
    },

    { type: 'h2', text: 'Kaldığın Yeri Sormak', id: 'okuyucuya-neredesin-diye-sormak' },
    {
      type: 'p',
      text: 'Okura kaçıncı bölümde olduğunu sormadım, çünkü ben de her zaman hatırlamıyorum. Ama Alabasta’yı bitirip bitirmediğimi biliyorum. Bu yüzden menüde arklar var, saga başlıkları altında gruplanmış duruyor.',
    },

    { type: 'h2', text: 'Spoiler’ın Koddaki Tanımı', id: 'spoiler-nedir-kod-acisindan' },
    {
      type: 'p',
      text: '“Önemli olayları gizle” diye bir kural yazsam neyin önemli olduğuna her kart için ayrı ayrı karar vermem gerekirdi. Hikaye sırayla ilerlediği için daha basit bir tanım yetti, seçtiğin arktan sonra gelen her şeyi spoiler sayıyorum.',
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
      text: 'Burada `>` kullandım ki Alabasta’yı seçtiğinde Alabasta’nın kendisi açık kalsın. Arkın ortasındaysan sonuyla ilgili bir şey görebilirsin ama `>=` kullansaydım bu kez de izlediğin arkın kartına bakamazdın.',
    },
    {
      type: 'p',
      text: 'Arkı belli olmayan içerikte fonksiyon `false` dönüyor, yani kart açık kalıyor. Emin olamadığımda gizlemek daha güvenliydi ama tek bir eksik kayıt yüzünden sayfanın sebepsiz yere kararmasını istemedim. Buna karşılık yeni içerik eklerken arkı yazmayı unutursam spoiler’ı ben vermiş oluyorum.',
    },

    { type: 'h2', text: 'Aynı Hook’un 37 Kopyası', id: 'perde-aylarca-hicbir-seyi-ortmemis' },
    {
      type: 'p',
      text: 'Hatayı bulmak zor oldu, çünkü kodun mantığında bir yanlış yoktu. `localStorage` içinde doğru ark yazıyordu. İlk arkı seçip sayfayı yenilediğimde sonraki 35 kart gizleniyor, yenilemeden baktığımda hiçbiri gizlenmiyordu.',
    },
    {
      type: 'p',
      text: '`useSpoilerGate()` içinde `useState` kullanmıştım ve bu hook’u hem menüde hem de listedeki 36 kartın her birinde çağırıyordum. React her çağrı için ayrı bir değer tuttuğundan menüden ark seçtiğimde yalnızca menünün kopyası değişiyordu. Kartlardaki 36 kopya, sayfa yenilenip `localStorage` tekrar okunana kadar eski seçimle kalıyordu.',
    },
    {
      type: 'compare',
      label: 'Koruma Açıldı, Sayfa Yenilenmedi',
      before: { label: 'Her bileşen kendi kopyasını tutuyor', value: '0 kart gizli' },
      after: { label: 'Hepsi tek kopyayı okuyor', value: '35 kart gizli' },
      note: 'Sayfayı yenileyince ilk sürümde de 35 kart gizleniyordu, hatayı fark etmek bu yüzden uzun sürdü.',
    },
    {
      type: 'p',
      text: 'Düzeltmesi kısa sürdü. Değeri `SpoilerGateProvider` içine aldım, menü ve kartlar artık React Context üzerinden aynı değeri okuyor. Sitede tema ve oturum zaten böyle çalışıyordu, spoiler korumasını da baştan öyle yazabilirmişim.',
    },
    {
      type: 'p',
      text: 'Aynı gün düğmenin yazısını da değiştirdim. Eskiden ark seçmemişken bile koruma açık diyebiliyordu. Şimdi o durumda “Arc Seç” yazıyor, açılan pencerede de “Bu arc’tan sonraki 22 arc gizleniyor” gibi bir cümle var. Sayıda bir gariplik olursa artık gözüme çarpar.',
    },

    { type: 'h2', text: 'Gizli Kart Nasıl Görünmeli?', id: 'gizlenen-sey-nasil-gorunmeli' },
    {
      type: 'p',
      text: 'Gizlenen kartları listeden tamamen kaldırabilirdim ama o zaman liste ortasından kesilir, site bozuk sanılırdı. Bir arkın var olduğunu bilmek kimsenin tadını kaçırmıyor, içinde ne olduğunu bilmek kaçırıyor. Bu yüzden kart yerinde duruyor, başlığı, özeti ve görseli bulanıklaşıyor, üstünde de “Spoiler” yazıyor. Tıklarsan yalnızca o kart açılıyor.',
    },
    {
      type: 'callout',
      variant: 'warning',
      text: 'Bulanıklığı tarayıcıda CSS ile yapıyorum, yani sayfanın kaynağına bakan biri her şeyi okuyabilir. Bu koruma, gözü yanlışlıkla kaymasın isteyen okur için.',
    },
    {
      type: 'p',
      text: 'Henüz kapatmadığım bir açık daha var. Kartın altındaki iki tema etiketi bulanıklaşmıyor. Başlığını ve özetini gizlediğim bir kartın dibinde “Savaş ve Ölüm” yazabiliyor.',
    },

    { type: 'h2', text: 'İçerik Neden Veri Tabanında Değil?', id: 'nasil-kurdum' },
    {
      type: 'p',
      text: 'Arkları, karakterleri ve yarışma sorularını TypeScript dosyalarında tutuyorum. Site Next.js ile yazıldı ve bu sayfalar derleme sırasında hazırlanıyor. Bir karaktere zorunlu bir alan eklemeyi unutursam site derlenmiyor, bir yazım hatasını düzelttiğimde de Git’te yalnızca o satır değişiyor.',
    },
    {
      type: 'p',
      text: 'Veri tabanında yalnızca okura ait bilgiler var, yani hesabı, izlediği bölümler, yarışma puanları, favorileri ve yorumları. Üye olmayanların izleme listesi kendi tarayıcısında kalıyor.',
    },

    { type: 'h2', text: 'Karakterleri Çembere Dizmek', id: 'karakter-iliskileri-neden-cember' },
    {
      type: 'p',
      text: 'Karakter ilişkileri sayfasında kimin kiminle akraba, dost ya da düşman olduğu görünüyor. Böyle şemalarda genelde fizik benzetimi kullanılır, düğümler birbirini iter ve zamanla bir yere oturur. Ben karakterleri bir çembere eşit aralıkla dizdim.',
    },
    {
      type: 'p',
      text: 'Bu düzende Luffy her açılışta aynı yerde duruyor. “Yalnızca düşmanlıklar” dediğimde karakterler yerinde kalıyor, sadece çizgiler değişiyor, iki görünümü karşılaştırmak da kolaylaşıyor. Telefonda çember küçülünce isimler okunmuyordu, orada seçtiğin karakterin ilişkilerini alt alta yazıyorum.',
    },

    { type: 'h2', text: 'Korumanın Çalışmadığı Sayfalar', id: 'ne-ogrendim' },
    {
      type: 'p',
      text: 'Koruma bugün yalnızca ark listesinde çalışıyor. Karakter sayfaları ve ilişki şeması hala her şeyi gösteriyor.',
    },
    {
      type: 'p',
      text: 'Orada tek bir ark numarası yetmiyor. İki karakterin ilk göründüğü bölümü bilsem bile akraba olduklarını yüzlerce bölüm sonra öğrenmiş olabiliriz. Her ilişkinin hangi bölümde ortaya çıktığını elle girmem gerekiyor. Bunu yapmadan korumayı oraya taşırsam yine açık yazan ama işe yaramayan bir düğmem olur.',
    },
  ],
}

export default post
