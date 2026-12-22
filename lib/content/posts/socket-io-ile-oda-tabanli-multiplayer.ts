import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'socket-io-ile-oda-tabanli-multiplayer',
  tag: 'Gerçek Zamanlı',
  title: 'KIŞLA Yazdı, Bilemedi: Karalama’da Türkçe Harf Sorunu',
  excerpt:
    'Bir çizim oyununda büyük harfle yazan oyuncunun doğru bildiğini anlamak sandığımdan zor çıktı. Türkçe harfler, neredeyse doğru tahminler ve Socket.IO ile oda kurmak.',
  date: '2026-05-15',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: 'Karalama’nın ilk on gününde cevap “kışla” iken büyük harfle KIŞLA yazan oyuncu puan alamıyordu. Oyun ona “çok yaklaştın” diyordu. Kelime harfi harfine doğruydu, ben onu karşılaştırmadan önce “kişla” yapıyordum.',
    },
    {
      type: 'p',
      text: 'Karalama’yı arkadaşlarımla tarayıcıda oynamak için yazdım. Biri kelimeyi çiziyor, diğerleri süre dolmadan bulmaya çalışıyor. Benzerlerinden farkı kelimelerin baştan Türkçe olması. Zorluğu da oradan çıktı.',
    },

    { type: 'h2', text: 'Bir Tur Nasıl Geçiyor?', id: 'oyun-nasil-isliyor' },
    {
      type: 'table',
      head: ['Aşama', 'Odada neler oluyor?'],
      rows: [
        [
          'Lobi',
          'Odayı kuran kişi çizim süresini seçiyor. İsterse kelime listesini kendisi hazırlıyor ya da odaya bot ekliyor.',
        ],
        ['Kelime seçimi', 'Seçenekleri yalnızca çizecek kişi görüyor. Süre dolarsa oyun içlerinden birini seçiyor.'],
        ['Çizim', 'Diğer oyuncular çizimi izleyip boşluklardan kelimenin kaç harfli olduğunu öğreniyor.'],
        ['İpuçları', 'Süre azaldıkça bazı harfler açılıyor.'],
        ['Tur sonu', 'Herkes cevabı ve o turda kazandığı puanı görüyor.'],
      ],
    },
    {
      type: 'p',
      text: 'Çizecek kişiye, mümkünse her zorluktan birer tane olmak üzere üç kelime sunuluyor. Havuzda 987 farklı kelime var. “Merdiven” birkaç çizgiyle anlatılıyor. “Özgürlük” çizmeye kalkarsan işin zor ama karşılığı da daha çok puan.',
    },

    { type: 'h2', text: 'Oda Bir Map İçinde Yaşıyor', id: 'nasil-kurdum' },
    {
      type: 'p',
      text: 'Veri tabanı yok. Her oda sunucunun belleğinde, oda koduyla eşleşen bir nesne. Sunucu yeniden başlarsa bütün odalar gidiyor. Son oyuncu çıkınca oda da siliniyor. On dakikalık bir oyun için kalıcı kayıt tutmaya değmez dedim, hala da öyle düşünüyorum.',
    },
    {
      type: 'steps',
      items: [
        {
          title: 'apps/web',
          text: 'Lobi, tuval, sohbet ve puan tablosu burada. Arayüzde Next.js 16 ve React 19, odanın durumunu takip etmek için Zustand kullanıyorum.',
        },
        {
          title: 'apps/server',
          text: 'Socket.IO sunucusu odaları yönetiyor, süreyi tutuyor, tahminleri değerlendiriyor ve botları oynatıyor.',
        },
        {
          title: 'packages/shared',
          text: 'Bir çizgiyi tarif eden veri tipinden puan hesabına kadar iki tarafın kullandığı kodu burada tutuyorum.',
        },
      ],
    },
    {
      type: 'p',
      text: '`packages/shared` baştan beri var. Olmasaydı ve bir alanın adını yalnızca sunucuda değiştirseydim, oyun hata vermeden bozulurdu ve çizgi karşı tarafa hiç ulaşmazdı.',
    },

    { type: 'h2', text: 'Türkçede Küçük Harf Tek Satır Değil', id: 'turkce-harf-tuzagi' },
    {
      type: 'p',
      text: 'Tahmini cevapla karşılaştırmak için ikisini de küçük harfe çevirip eşit mi diye bakarsın. `toLowerCase()` dile bakmadan çalıştığı için Türkçede iki ayrı yerden bozuluyor.',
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
      text: '“İ” harfini “i” yapıyor ama arkasına görünmeyen bir birleştirici nokta bırakıyor. “İSTANBUL” küçülünce dokuz harfe çıkıyor. “I” harfini de “ı” yerine “i” yapıyor.',
    },
    {
      type: 'p',
      text: 'Ben bunu biliyordum ve iki harfi elle çeviren satırları ilk sürüme koymuştum. Yalnızca sırayı ters kurmuşum: önce `toLowerCase()`, sonra harf değişimi. Değiştirecek bir “I” kalmıyordu, çünkü hepsi çoktan “i” olmuştu. Düzeltme, iki satırı yukarı taşımaktı.',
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
      text: '`toLocaleLowerCase("tr-TR")` aynı işi tek çağrıda yapıyor. Bugün yazsam onu kullanırdım.',
    },
    {
      type: 'p',
      text: 'Şapkalı harfleri filtrede bilerek tuttum ama bir soruyu açık bıraktım. “RÜZGÂR” ile “rüzgâr” eşleşiyor, “rüzgar” yazan ise bilememiş sayılıyor. Çoğumuz o şapkayı yazmıyoruz. Bunu harf dönüşümüyle çözemem, oyunun kuralını değiştirmem gerekiyor.',
    },
    { type: 'h3', text: '“Bisklet” Yazana Ne Demeli?' },
    {
      type: 'p',
      text: 'Hızlı yazan biri harf atlıyor. “Bisklet” doğru sayılmaz ama mesaj sohbete düşerse cevabı herkese vermiş olur. Sunucu bu mesajı yayımlamıyor, yalnızca yazan kişiye çok yaklaştığını söylüyor.',
    },
    {
      type: 'p',
      text: 'Yakınlığı Levenshtein uzaklığıyla ölçüyorum, yani bir kelimeyi ötekine çevirmek için kaç harf eklemek, silmek ya da değiştirmek gerektiğiyle. İki ve altı yakın sayılıyor. Üç harfli ve daha kısa kelimelerde bu kontrol kapalı, çünkü cevap “at” iken “el” yazan da iki harf uzakta.',
    },

    { type: 'h2', text: 'Puanı Kim Hesaplıyor?', id: 'kararlari-sunucu-veriyor' },
    {
      type: 'p',
      text: 'Tarayıcıdan gelen hiçbir şey “ben bildim” diyemiyor. Tarayıcı metni gönderiyor, kimin yazdığını sunucu bağlantıdan buluyor, kelimeyle karşılaştırıp puanı veriyor. Kelimenin kendisi de tur bitene kadar tahmin edenlere gitmiyor. Ağ sekmesini açan biri yalnızca harf sayısını ve açılan ipuçlarını görüyor.',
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
      text: '60 saniyelik turda orta zorlukta bir kelimeyi 30 saniye kala ilk bilen kişi 100 taban, 75 süre, 50 sıra puanı alıyor. 225’i 1,2 ile çarpınca 270 ediyor. Beşinci bilenden itibaren sıra puanı kalmıyor.',
    },
    {
      type: 'p',
      text: 'Çizenin puanı bilenlerin oranına bağlı. Dört kişiden ikisi bilirse 100, dördü bilirse 200. Kasten kötü çizmenin böylece bir anlamı kalmıyor.',
    },

    { type: 'h2', text: '0,5 Nerede?', id: 'cizimi-nasil-gonderiyorum' },
    {
      type: 'p',
      text: 'Telefonun tuvali 300 piksel, masaüstününki 900. Piksel gönderseydim telefonda ortaya çizilen ev masaüstünde sol üste düşerdi. Her noktayı tuvalin genişliğine ve yüksekliğine bölüp öyle yolluyorum. Ortadaki nokta iki tarafta da `0.5`.',
    },
    {
      type: 'p',
      text: 'Fare her kıpırdadığında mesaj atmıyorum. Çizgi, kalem kalkınca bütün noktalarıyla tek mesajda gidiyor. Bunun bedelini oyunda görüyorsun: karşıdaki, çizginin çekilişini izlemiyor, bitmiş halini görüyor.',
    },
    {
      type: 'p',
      text: 'Aynı biçim botların da işine yaradı. Oda boşsa çağırdığın bot hazır şekillerden birini çiziyor: ev, yıldız, kalp, balık. Kelimeyle ilgisi yok. Cevap “merdiven” iken ekranda balık belirebiliyor.',
    },

    { type: 'h2', text: 'Bugün Olsa', id: 'bugun-olsa-neyi-degistirirdim' },
    {
      type: 'p',
      text: 'Turun aşamalarını baştan bir durum makinesi olarak yazardım. Oda sınıfının içinde bugün 11 satır “hangi aşamadayız” diye soruyor. Yeni bir aşama eklemek o satırları tek tek gezmek demek.',
    },
    {
      type: 'p',
      text: 'Harf testlerinde “İSTANBUL” ve “KIŞ” duruyor, biri noktalı biri noktasız. Türkçe metinle uğraşan bir proje yazıyorsan testlerine ilk gün bu ikisini koy.',
    },
  ],
}

export default post
