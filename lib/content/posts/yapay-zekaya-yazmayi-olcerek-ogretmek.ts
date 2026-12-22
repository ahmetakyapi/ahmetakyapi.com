import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'yapay-zekaya-yazmayi-olcerek-ogretmek',
  tag: 'Yapay Zeka',
  title: 'Yapay Zekaya Yazı Kuralı Eklemek Neden İşe Yaramadı?',
  excerpt:
    'Metinlerimi düzelten yapay zeka editörüne iki kural ekledim, ikisi de düzeltmesi gereken hatayı düzeltti, puan ise artmadı. Sekiz örnekli küçük bir sınavla neyi yanlış ölçtüğümü anlattım.',
  date: '2026-12-22',
  project: 'dev-starter',
  content: [
    {
      type: 'lead',
      text: 'Yazılarımı düzelten yapay zeka editörü, bağlantı koptuğunda çıkan bir hata mesajını düzeltirken sonuna “sorun sürerse destek ekibimize yazın” cümlesini de bırakıyordu. Ürünün destek ekibi yok. Mesaj akıcı, kibar ve yanlıştı. Aynı metni üç kez verdim, üçünde de destek ekibi yerinde duruyordu.',
    },
    {
      type: 'p',
      text: 'Böyle bir hatayı görünce yapılacak iş belli gibi: talimata bir cümle daha eklersin. O cümlenin bir işe yarayıp yaramadığını ise çoğu zaman bilmezsin.',
    },

    { type: 'h2', text: 'Hissetmek Yerine Saymak' },
    {
      type: 'p',
      text: 'Editör dediğim şey bir talimat dosyası. İçinde sevdiğim ve sevmediğim cümleler, yasak kalıplar, yazım kuralları var. Dosya büyüdükçe yeni bir kuralın eskilerini nasıl etkilediğini okuyarak anlamak mümkün olmuyor.',
    },
    {
      type: 'p',
      text: 'Bir sınav hazırladım. Sekiz kısa metin, her birinin yanında benim beğeneceğim bir cevap. Blog girişi, arayüz etiketi, çeviri kokan bir paragraf, hata mesajı. Üç metni de sakladım, onlara yalnızca en sonda bakılacak.',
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
      text: 'Hakeme 1 ile 5 arasında puan verdirmedim. “3/5” bana neyi düzelteceğimi söylemiyor. “Bağlamda olmayan bir bilgi eklemiş mi” sorusunun cevabı söylüyor. Hakemin başka bir model olması da önemli, çünkü modeller kendi yazdıklarını fazla beğeniyor.',
    },

    { type: 'h2', text: 'İki Kural, Sıfır İlerleme' },
    {
      type: 'p',
      text: 'Bu iki denemeden önce puan yüzde 91’di. Hatalara bakıp en sık görüleni seçtim, talimata tek bir kural ekledim, sınavı tekrar çalıştırdım.',
    },
    {
      type: 'table',
      head: ['Deneme', 'Hedeflediği Hata', 'Toplam Puan', 'Sonuç'],
      rows: [
        ['“Olgular olduğu gibi kalır”', 'Düzeldi, 4/6’dan 6/6’ya', '%91 → %84', 'Geri aldım'],
        ['“Kısa metnin sonuna köprü cümlesi eklenmez”', 'Düzeldi, 3/6’dan 6/6’ya', '%91 → %91', 'Geri aldım'],
      ],
    },
    {
      type: 'p',
      text: 'İkisi de tam olarak istediğim hatayı düzeltti. Toplam ya düştü ya yerinde saydı, çünkü bu sırada hiç dokunmadığım örneklerin puanı değişmişti. İlk bakışta kurallar birbirini bozuyor gibi duruyor. Sebep başkaydı.',
    },
    {
      type: 'p',
      text: 'Aynı metni aynı talimatla iki kez verince iki farklı cevap geliyor. Örnek başına puan, hiçbir şey değişmeden altı üzerinden üç puan oynayabiliyordu. Benim kuralımın etkisi bu gürültünün altında kalıyordu.',
    },
    {
      type: 'quote',
      text: 'Tek denemeyle ölçtüğüm şey kuralım değil, o günkü şansımmış.',
    },

    { type: 'h2', text: 'Sınavın Kendisi Bozuktu' },
    {
      type: 'p',
      text: 'İki şeyi düzelttim, ikisi de talimatta değil sınavdaydı.',
    },
    {
      type: 'p',
      text: 'Her metni üç kez çalıştırmaya başladım. Biri iyi, biri kötü gelirse artık bunu görüyorum.',
    },
    {
      type: 'p',
      text: 'İkinci sorun örneklerden birindeydi: gerçek bir projemin tanıtımıydı ve içinde gerçek sayılar vardı. Editör gidip projeye bakıyor, “burada 21 değil 22 komut var” diye not düşüyordu. Haklıydı! Ama sınav bunu sormuyordu ve puan, editörün o gün projeye bakıp bakmadığına göre oynuyordu. Örneği uydurma bir araç ve uydurma sayılarla değiştirdim.',
    },

    { type: 'h2', text: 'Bu Kez İşe Yarayan İki Kural' },
    {
      type: 'p',
      text: 'Üç tekrarla yeni taban yüzde 88,1 oldu. Sorulardan biri de değiştiği için eski 91’le birebir kıyaslanmaz ama o 91’e artık pek güvenmiyorum. Sonra aynı yöntemi baştan uyguladım: bir hata, bir kural, bir sınav.',
    },
    {
      type: 'table',
      head: ['Talimattaki Değişiklik', 'Puan', 'Ne Düzeldi?'],
      rows: [
        ['Başlangıç', '%88,1', ''],
        ['Hata mesajına, bağlamın doğrulamadığı kanal ve söz taşınmaz', '%92,3', 'Olmayan destek ekibi'],
        ['Yazara not son çaredir, tek cümledir, çıkarılanı tekrar etmez', '%97,6', 'Gereksiz notlar'],
      ],
    },
    {
      type: 'p',
      text: 'En başta sakladığım üç metin de yüzde 86’dan yüzde 92,1’e çıktı. Burada kendimi kandırmam kolay, çünkü ilk ölçümde betik “dört” diye yazılan 4’ü kayıp sayı sanmıştı. O düzelince başlangıç yüzde 90 ediyor. İlk ölçüm tek, ikincisi üç tekrarla yapıldı. Kalan iki puanın bir kısmı da şans olabilir.',
    },

    { type: 'h2', text: 'Yüzde 97,6 Alan Sıkıcı Yazılar' },
    {
      type: 'p',
      text: 'Birkaç gün sonra bu blogdaki yazıların hepsi aynı anlayışla elden geçti. Yanlış bilgi yoktu, yasak kalıp yoktu, cümleler temizdi. Geri dönüp okuyunca yazıların tatsızlaştığını gördüm.',
    },
    {
      type: 'p',
      text: 'Sebebi sınavda duruyordu. Altı sorunun beşi bir hatayı arıyordu. Uydurma var mı, kalıp var mı, yazım yanlış mı. Altıncısı “düzeltmeden yayınlar mıydı” diyordu. Okurun yazıyı sonuna kadar okuyup okumayacağını soran yoktu. Temizlik hata sayılabilecek her şeyi ayıklarken bunları da götürmüştü: yanıldığım anları, emin olmadığım kararları. Elde kusursuz ve kimsenin hatırlamayacağı metinler kaldı.',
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
      note: 'Spoiler koruması yazısından. İki cümle de doğru, birinde bir şey oluyor.',
    },
    {
      type: 'p',
      text: 'Bu yazıyla birlikte bütün yazılar yeniden yazıldı. Editörün talimatına da yeni bir bölüm girdi: yazı bir olayla başlar, yanılgı ve bedel metinden çıkarılmaz, düzgün ama tatsız metin de hatadır.',
    },

    { type: 'h2', text: 'Kendi Editörünü Kuracaksan' },
    {
      type: 'p',
      text: 'Sekiz örnek yeter, yüz tane toplamaya çalışma. Ama her birini üç kez çalıştır. Kural eklemeden önce puanın kendi kendine ne kadar oynadığını ölç, yoksa belki işe yarayan bir kuralı benim gibi çöpe atarsın.',
    },
    {
      type: 'p',
      text: 'Bir de sınavına “bunu sonuna kadar okur muydum” sorusunu koy. Ben talimatı değiştirdim ama bu soruyu kendi sınavıma henüz eklemedim. Yani yeni bölümün yazıları gerçekten daha okunur yaptığını ölçmüş değilim.',
    },
  ],
}

export default post
