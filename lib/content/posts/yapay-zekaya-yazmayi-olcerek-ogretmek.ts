import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'yapay-zekaya-yazmayi-olcerek-ogretmek',
  tag: 'Yapay Zeka',
  title: 'Yapay Zekaya Yazı Kuralı Eklemek Neden İşe Yaramadı?',
  excerpt:
    'Metinlerimi düzelten yapay zeka editörüne iki kural ekledim. Kurallar istediğim hataları düzeltti ama puan artmadı. Sorunun talimatta değil sınavda olduğunu nasıl fark ettiğimi anlattım.',
  date: '2026-12-22',
  updated: '2026-12-23',
  project: 'dev-starter',
  content: [
    {
      type: 'lead',
      text: 'Yazılarımı düzelten yapay zeka editörüne, bağlantı koptuğunda çıkan bir hata mesajı verdim. Mesajın sonundaki “sorun sürerse destek ekibimize yazın” cümlesini olduğu gibi bıraktı. Halbuki ürünün destek ekibi yok. Aynı metni üç kez denedim, üçünde de destek ekibi yerinde duruyordu.',
    },
    {
      type: 'p',
      text: 'Böyle bir şey görünce insanın ilk aklına gelen talimata bir cümle daha eklemek oluyor. O cümlenin gerçekten işe yarayıp yaramadığına ise çoğu zaman bakmıyoruz.',
    },

    { type: 'h2', text: 'Küçük Bir Sınav Hazırladım', id: 'hissetmek-yerine-saymak' },
    {
      type: 'p',
      text: 'Editör dediğim şey bir talimat dosyası. İçinde sevdiğim ve sevmediğim cümleler, yasak kalıplar, yazım kuralları var. Dosya büyüdükçe yeni bir kuralın eskilerini nasıl etkilediğini okuyarak anlayamaz hale geldim.',
    },
    {
      type: 'p',
      text: 'Ben de bir sınav hazırladım. Sekiz kısa metin seçtim, her birinin yanına beğeneceğim bir cevap yazdım. İçlerinde blog girişi, arayüz etiketi, çeviri kokan bir paragraf ve hata mesajı var. Üç metni de yalnızca en sonda bakmak üzere ayırdım.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Editör', text: 'Metni ve kısa bağlamını alıyor, düzeltilmiş halini yazıyor. Cevabı görmüyor.' },
        { title: 'Betik', text: 'Kesin olanı denetliyor: sayılar korunmuş mu, yasak kalıp geçiyor mu, metin uzamış mı.' },
        { title: 'Hakem', text: 'Başka bir model, altı soruya “geçti” ya da “kaldı” diyor. Emin değilse kaldı.' },
      ],
    },
    {
      type: 'p',
      text: 'Hakeme 1 ile 5 arasında puan verdirmedim, çünkü “3/5” bana neyi düzelteceğimi söylemiyor. “Bağlamda olmayan bir bilgi eklemiş mi” gibi bir sorunun cevabı söylüyor. Hakem olarak başka bir model kullanıyorum, modeller kendi yazdıklarını fazla beğenebiliyor.',
    },

    { type: 'h2', text: 'İlk İki Kural', id: 'iki-kural-sifir-ilerleme' },
    {
      type: 'p',
      text: 'Bu iki kuraldan önce puan yüzde 91’di. Hatalara bakıp en sık görüleni seçtim, talimata tek bir kural ekledim ve sınavı tekrar çalıştırdım. Sonra o kuralı geri alıp aynısını ikinci bir kuralla denedim.',
    },
    {
      type: 'range',
      label: 'Kuralı Ekleyince Toplam Puan',
      min: 80,
      max: 100,
      rows: [
        {
          title: '“Olgular olduğu gibi kalır”',
          from: 91,
          to: 84,
          detail: 'Hedeflediğim hata 4/6’dan 6/6’ya düzeldi ama toplam düştü, geri aldım.',
        },
        {
          title: '“Kısa metnin sonuna köprü cümlesi eklenmez”',
          from: 91,
          to: 91,
          detail: 'Hedeflediğim hata 3/6’dan 6/6’ya düzeldi, toplam yerinde saydı, bunu da geri aldım.',
        },
      ],
    },
    {
      type: 'p',
      text: 'İki kural da istediğim hatayı düzeltti ama toplam puan birinde düştü, birinde aynı kaldı. Çünkü hiç dokunmadığım örneklerin puanı da değişmişti. İlk bakışta kurallar birbirini bozuyor sandım.',
    },
    {
      type: 'p',
      text: 'Aynı metni aynı talimatla iki kez verince iki farklı cevap geliyormuş. Hiçbir şey değiştirmesem bile bir örneğin puanı altı üzerinden üç puan oynayabiliyordu. Bu kadar oynama varken kuralın etkisini göremiyordum.',
    },
    {
      type: 'quote',
      text: 'Tek denemeyle ölçtüğüm şey biraz da o günkü şansımmış.',
    },

    { type: 'h2', text: 'Sınavın Kendisi Bozuktu' },
    {
      type: 'p',
      text: 'Talimatı bırakıp sınavda iki şeyi düzelttim.',
    },
    {
      type: 'p',
      text: 'Önce her metni üç kez çalıştırmaya başladım. Biri iyi, biri kötü gelirse artık bunu görüyorum.',
    },
    {
      type: 'p',
      text: 'İkinci sorun örneklerden birindeydi. Gerçek bir projemin tanıtımını kullanmıştım, içinde gerçek sayılar vardı. Editör gidip projeye bakıyor, “burada 21 değil 22 komut var” diye not düşüyordu. Haklıydı da! Ama sınavda bunu sormuyordum ve puan, editörün o gün projeye bakıp bakmadığına göre değişiyordu. Örneği uydurma bir araç ve uydurma sayılarla değiştirdim.',
    },

    { type: 'h2', text: 'Bu Kez İşe Yarayan İki Kural' },
    {
      type: 'p',
      text: 'Üç tekrarla yeni başlangıç puanı yüzde 88,1 oldu. Sorulardan biri de değiştiği için eski 91’le birebir kıyaslanmaz, zaten o 91’e artık pek güvenmiyorum. Sonra aynı yöntemi baştan uyguladım, her seferinde tek bir hata seçip tek bir kural ekledim.',
    },
    {
      type: 'range',
      label: 'Her Kuraldan Sonra Toplam Puan',
      min: 80,
      max: 100,
      rows: [
        { title: 'Başlangıç', to: 88.1 },
        {
          title: 'Hata mesajı kuralı',
          from: 88.1,
          to: 92.3,
          detail: 'Bağlamda geçmeyen bir iletişim kanalı ya da söz mesaja yazılmıyor. Olmayan destek ekibi böyle gitti.',
        },
        {
          title: 'Yazara not kuralı',
          from: 92.3,
          to: 97.6,
          detail: 'Not ancak gerçekten gerekiyorsa yazılıyor, tek cümle oluyor ve metinden çıkarılanı tekrar etmiyor.',
        },
      ],
    },
    {
      type: 'p',
      text: 'En başta ayırdığım üç metin de yüzde 86’dan yüzde 92,1’e çıktı ama bu sayıya da biraz temkinli bakıyorum. İlk ölçümde betik “dört” diye yazılan 4’ü kayıp sayı sanmıştı, onu düzeltince başlangıç yüzde 90 ediyor. Üstelik ilk ölçüm tek denemeyle, ikincisi üç tekrarla yapıldı. Kalan iki puanın bir kısmı da şans olabilir.',
    },

    { type: 'h2', text: 'Yüzde 97,6 Alan Sıkıcı Yazılar' },
    {
      type: 'p',
      text: 'Birkaç gün sonra bu blogdaki yazıların hepsi aynı anlayışla elden geçti. Yanlış bilgi ve yasak kalıp kalmamıştı ama geri dönüp okuyunca yazıların tatsızlaştığını gördüm.',
    },
    {
      type: 'p',
      text: 'Sınava dönüp bakınca sebebi anlaşılıyordu. Altı sorunun beşi hata arıyordu, uydurma var mı, kalıp var mı, yazım yanlış mı diye. Altıncısı da düzeltmeden yayımlanıp yayımlanmayacağını soruyordu. Okurun yazıyı sonuna kadar okuyup okumayacağını soran yoktu. Temizlik sırasında yanıldığım anlar ve emin olmadığım kararlar da metinden çıkmış, geriye düzgün ama kimsenin aklında kalmayacak yazılar kalmıştı.',
    },
    {
      type: 'compare',
      label: 'Aynı Yazının Girişi',
      before: {
        label: 'Temizlenmiş hali',
        value: 'Rehberi kullanırken en çok dikkat ettiğim konu, henüz izlemediğim bir bölümde neler olacağını yanlışlıkla öğrenmemekti.',
      },
      after: {
        label: 'Şimdiki hali',
        value: '31 Ağustos’ta menüden bir hikaye seçip sayfayı yenilemeden baktığımda gizlenen kart sayısı sıfırdı.',
      },
      note: 'Spoiler koruması yazısından bir örnek. İki cümle de doğru ama ikincisinde ne olduğunu merak ediyorsun.',
    },
    {
      type: 'p',
      text: 'Bunun üzerine bütün yazılar yeniden yazıldı. Editörün talimatına da yeni bir bölüm ekledim. Yazı bir olayla başlayacak, yanıldığım yerler metinden çıkarılmayacak, düzgün ama tatsız metin de hata sayılacak.',
    },

    { type: 'h2', text: 'Kendi Editörünü Kuracaksan' },
    {
      type: 'p',
      text: 'Kendine böyle bir şey kuracaksan sekiz örnek yetiyor, yüz tane toplamaya çalışma. Ama her birini üç kez çalıştır. Kural eklemeden önce puanın kendi kendine ne kadar oynadığına da bak, yoksa belki işe yarayan bir kuralı benim gibi geri alırsın.',
    },
    {
      type: 'p',
      text: 'Sınavına “bunu sonuna kadar okur muydum” diye bir soru da koy. Ben talimatı değiştirdim ama bu soruyu kendi sınavıma henüz eklemedim, o yüzden yeni bölümün yazıları gerçekten daha okunur yapıp yapmadığını bilmiyorum.',
    },
  ],
}

export default post
