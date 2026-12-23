import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'socket-io-ile-oda-tabanli-multiplayer',
  tag: 'Gerçek Zamanlı',
  title: 'KIŞLA Yazdı, Bilemedi: Karalama’da Türkçe Harf Sorunu',
  excerpt:
    'Karalama’da kelimeyi büyük harfle doğru yazan oyuncu bilememiş sayılıyordu. Türkçe harflerle nasıl uğraştığımı, Socket.IO ile odaları nasıl kurduğumu ve puanı nasıl hesapladığımı anlattım.',
  date: '2026-05-15',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'Karalama’nın ilk on gününde cevap “kışla” iken büyük harfle KIŞLA yazan oyuncu puan alamıyordu, oyun ona “çok yaklaştın” diyordu. Kelimeyi doğru yazmıştı ama ben karşılaştırmadan önce onu “kişla” yapıyordum.',
    },
    {
      type: 'p',
      text: 'Karalama’yı arkadaşlarımla tarayıcıda oynamak için yazdım. Biri kelimeyi çiziyor, diğerleri süre dolmadan bulmaya çalışıyor. Benzer oyunlardan farklı olarak kelimeleri baştan Türkçe, bu hata da Türkçe harflerden çıktı.',
    },

    { type: 'h2', text: 'Bir Tur Nasıl Geçiyor?', id: 'oyun-nasil-isliyor' },
    {
      type: 'steps',
      items: [
        {
          title: 'Lobi',
          text: 'Odayı kuran kişi çizim süresini seçiyor. İsterse kelime listesini kendisi hazırlıyor ya da odaya bot ekliyor.',
        },
        {
          title: 'Kelime seçimi',
          text: 'Seçenekleri yalnızca çizecek kişi görüyor. Süre dolarsa oyun içlerinden birini seçiyor.',
        },
        {
          title: 'Çizim',
          text: 'Diğer oyuncular çizimi izleyip boşluklardan kelimenin kaç harfli olduğunu öğreniyor.',
        },
        {
          title: 'İpuçları',
          text: 'Süre azaldıkça bazı harfler açılıyor.',
        },
        {
          title: 'Tur sonu',
          text: 'Herkes cevabı ve o turda kazandığı puanı görüyor.',
        },
      ],
    },
    {
      type: 'p',
      text: 'Çizecek kişi üç kelimeden birini seçiyor, mümkünse her zorluktan bir tane geliyor. Havuzda 987 farklı kelime var. “Merdiven” birkaç çizgiyle anlatılıyor, “özgürlük” seçersen işin zor ama puanı da daha yüksek.',
    },

    { type: 'h2', text: 'Oda Bir Map İçinde Yaşıyor', id: 'nasil-kurdum' },
    {
      type: 'p',
      text: 'Oyunda veri tabanı yok. Her oda sunucunun belleğinde, oda koduyla eşleşen bir nesne olarak duruyor. Son oyuncu çıkınca oda siliniyor, sunucu yeniden başlarsa bütün odalar gidiyor. On dakikalık bir oyun için kalıcı kayıt tutmaya değmez dedim, hala da öyle düşünüyorum.',
    },
    {
      type: 'features',
      items: [
        {
          title: 'apps/web',
          text: 'Lobi, tuval, sohbet ve puan tablosu burada. Arayüzde Next.js 16 ve React 19, odanın durumunu takip etmek için Zustand kullanıyorum.',
          glyph: 'ekran',
        },
        {
          title: 'apps/server',
          text: 'Socket.IO sunucusu odaları yönetiyor, süreyi tutuyor, tahminleri değerlendiriyor ve botları oynatıyor.',
          glyph: 'sunucu',
        },
        {
          title: 'packages/shared',
          text: 'Bir çizgiyi tarif eden veri tipinden puan hesabına kadar iki tarafın kullandığı kodu burada tutuyorum.',
          glyph: 'ortak',
        },
      ],
    },
    {
      type: 'p',
      text: '`packages/shared` en baştan beri var. Olmasaydı bir alanın adını yalnızca sunucuda değiştirdiğimde oyun hata vermezdi ama çizgiler karşı tarafa hiç ulaşmazdı.',
    },

    { type: 'h2', text: 'Türkçede Küçük Harf Tek Satır Değil', id: 'turkce-harf-tuzagi' },
    {
      type: 'p',
      text: 'Tahmini cevapla karşılaştırmak için ikisini de küçük harfe çevirip eşit mi diye bakıyorsun. `toLowerCase()` ise hangi dilde yazdığını bilmediği için Türkçede iki harfi yanlış çeviriyor.',
    },
    {
      type: 'code',
      lang: 'js',
      text: `"İSTANBUL".toLowerCase().length // 9
"İ".toLowerCase().charCodeAt(1).toString(16) // "307" (U+0307)
"ISPARTA".toLowerCase() // "isparta"`,
    },
    {
      type: 'p',
      text: '“İ” harfini “i” yapıyor ama arkasına görünmeyen bir nokta karakteri bırakıyor, bu yüzden “İSTANBUL” küçülünce dokuz karakter çıkıyor. “I” harfini de “ı” yerine “i” yapıyor.',
    },
    {
      type: 'p',
      text: 'Aslında bunu biliyordum, iki harfi elle çeviren satırları ilk sürüme koymuştum. Ama sırayı ters kurmuşum. Önce `toLowerCase()` çalışıyor, bütün “I”lar “i” oluyor, sonraki satırlara değiştirecek bir şey kalmıyordu. O iki satırı yukarı taşıyınca düzeldi.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'packages/shared/src/scoring.ts',
      text: `export function normalizeGuess(text: string): string {
  return text
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .toLowerCase()
    .replace(/[^a-zçğıöşüâîû\\s]/g, '')
    .trim();
}`,
    },
    {
      type: 'p',
      text: '`toLocaleLowerCase("tr-TR")` aynı işi tek çağrıda yapıyor, bugün yazsam onu kullanırdım.',
    },
    {
      type: 'p',
      text: 'Şapkalı harflerde hala çözmediğim bir şey var. “RÜZGÂR” ile “rüzgâr” eşleşiyor ama “rüzgar” yazan bilememiş sayılıyor. Çoğumuz o şapkayı yazmıyoruz. Bunu düzeltmek için oyunun şapkasız yazımı da doğru kabul etmesi gerekiyor.',
    },
    { type: 'h3', text: '“Bisklet” Yazana Ne Demeli?' },
    {
      type: 'p',
      text: 'Hızlı yazarken harf atlamak çok kolay. “Bisklet” yazan doğru bilmiş sayılmıyor ama mesajı sohbete düşerse cevabı herkese vermiş oluyor. Sunucu bu yüzden mesajı yayımlamıyor, yalnızca yazan kişiye çok yaklaştığını söylüyor.',
    },
    {
      type: 'p',
      text: 'Yakınlığı Levenshtein uzaklığıyla ölçüyorum. Bu yöntem bir kelimeyi ötekine çevirmek için kaç harf eklemek, silmek ya da değiştirmek gerektiğini sayıyor. Ben iki ve altını yakın kabul ediyorum. Üç harfli ve daha kısa kelimelerde bu kontrol kapalı, yoksa cevap “at” iken “el” yazana da yaklaştın demek gerekirdi.',
    },

    { type: 'h2', text: 'Puanı Kim Hesaplıyor?', id: 'kararlari-sunucu-veriyor' },
    {
      type: 'p',
      text: 'Oyuncunun doğru bilip bilmediğine tarayıcı karar vermiyor. O yalnızca metni gönderiyor, sunucu kimin yazdığını bağlantıdan buluyor, kelimeyle karşılaştırıp puanı veriyor. Kelimenin kendisi de tur bitene kadar tahmin edenlere gitmiyor. Ağ sekmesini açan biri yalnızca harf sayısını ve açılan ipuçlarını görüyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'packages/shared/src/scoring.ts',
      text: `export function calculateGuesserScore(p: GuesserScoreParams): number {
  const base = 100;
  const timeRatio = p.timeLeft / p.totalTime;
  const timeBonus = Math.round(150 * timeRatio);
  const speedBonus = Math.max(0, 50 - p.guessOrder * 15);
  const multiplier = DIFFICULTY_MULTIPLIER[p.wordDifficulty] ?? 1;
  return Math.round((base + timeBonus + speedBonus) * multiplier);
}`,
    },
    {
      type: 'p',
      text: 'Bir örnekle bakalım. 60 saniyelik turda orta zorlukta bir kelimeyi 30 saniye kala ilk bilen kişi 100 taban, 75 süre, 50 de sıra puanı alıyor. Toplam 225’i orta zorluğun çarpanı 1,2 ile çarpınca 270 ediyor. Beşinci bilenden itibaren sıra puanı kalmıyor.',
    },
    {
      type: 'p',
      text: 'Çizenin puanı kaç kişinin bildiğine bağlı. Dört kişiden ikisi bilirse 100, dördü bilirse 200 alıyor, yani kötü çizmek işine gelmiyor.',
    },

    { type: 'h2', text: '0,5 Nerede?', id: 'cizimi-nasil-gonderiyorum' },
    {
      type: 'p',
      text: 'Telefonun tuvali 300 piksel, masaüstününki 900 olsun. Piksel gönderseydim telefonda ortaya çizilen ev masaüstünde sol üste düşerdi. Bu yüzden her noktayı tuvalin genişliğine ve yüksekliğine bölüp öyle yolluyorum, ortadaki nokta iki tarafta da `0.5` oluyor.',
    },
    {
      type: 'p',
      text: 'Fare her kıpırdadığında mesaj atmıyorum. Kalemi kaldırınca çizgi bütün noktalarıyla tek mesajda gidiyor. Kötü yanı şu ki karşıdaki kişi çizginin çekilişini izleyemiyor, bitmiş halini görüyor.',
    },
    {
      type: 'p',
      text: 'Botlar da çizgileri aynı biçimde gönderiyor. Oda boşsa çağırdığın bot ev, yıldız, kalp, balık gibi hazır şekillerden birini çiziyor. Çizdiğinin kelimeyle hiçbir ilgisi yok, cevap “merdiven” iken ekranda balık görebiliyorsun.',
    },

    { type: 'h2', text: 'Bugün Olsa', id: 'bugun-olsa-neyi-degistirirdim' },
    {
      type: 'p',
      text: 'Bugün yazsam turun aşamalarını baştan bir durum makinesi olarak kurardım. Şu an oda sınıfının içinde 11 satır hangi aşamada olduğumuza bakıyor ve yeni bir aşama eklersem hepsini tek tek gezmem gerekiyor.',
    },
    {
      type: 'p',
      text: 'Harf testlerine “İSTANBUL” ve “KIŞ” kelimelerini koydum, biri noktalı biri noktasız. Türkçe metinle uğraşan bir şey yazıyorsan sen de ilk gün bu ikisini testlerine ekle.',
    },
  ],
}

export default post
