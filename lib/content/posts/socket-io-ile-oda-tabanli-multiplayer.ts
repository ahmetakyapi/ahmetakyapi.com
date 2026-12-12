import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'socket-io-ile-oda-tabanli-multiplayer',
  tag: 'Gerçek Zamanlı',
  title: 'Karalama’yı Socket.IO ile Nasıl Geliştirdim?',
  excerpt:
    'Oyuncular bir yandan çizimi izlerken bir yandan da sohbet kutusuna tahminlerini yazıyor. Bu yazıda bir turun nasıl işlediğini, Türkçe kelimeleri nasıl karşılaştırdığımı ve puan hesabını anlatıyorum.',
  date: '2026-05-15',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Karalama, arkadaşlarımla tarayıcıda oynayabilmek için geliştirdiğim bir çizim ve tahmin oyunu. Her turda bir kişi kendisine verilen kelimeyi çiziyor. Diğerleri süre dolmadan kelimeyi bulmaya çalışıyor. Bütün oyuncular aynı çizimi görüyor ama tur boyunca kimlerin hangi mesajları okuyabileceği değişiyor.',
    },

    { type: 'h2', text: 'Oyun nasıl işliyor?' },
    {
      type: 'table',
      head: ['Aşama', 'Odada neler oluyor?'],
      rows: [
        ['Lobi', 'Odayı kuran kişi çizim süresini seçiyor. İsterse kelime listesini kendisi hazırlıyor ya da odaya bot ekliyor.'],
        ['Kelime seçimi', 'Seçenekleri yalnızca çizecek kişi görüyor. Süre dolarsa oyun içlerinden birini seçiyor.'],
        ['Çizim', 'Diğer oyuncular çizimi izleyip boşluklardan kelimenin kaç harfli olduğunu öğreniyor.'],
        ['İpuçları', 'Süre azaldıkça bazı harfler açılıyor.'],
        ['Tur sonu', 'Herkes cevabı ve o turda kazandığı puanı görüyor.'],
      ],
    },
    {
      type: 'p',
      text: 'Her turda çizecek kişiye üç kelime sunuyorum. Mümkünse her zorluk seviyesinden birer kelime seçiyorum. Örneğin birkaç çizgiyle anlatılabilen “merdiven” ile “özgürlük” aynı puanı getirmiyor. Zorluk arttıkça doğru cevabın puanı da artıyor.',
    },

    { type: 'h2', text: 'İstemci, sunucu ve ortak kod', id: 'nasil-kurdum' },
    {
      type: 'p',
      text: 'Oyun odalarını Socket.IO ile yönetiyorum. Tarayıcının gönderdiği bir çizginin biçimiyle sunucunun beklediği veri yapısı aynı olmalı. Bu yüzden arayüz ve sunucu kodunu ayrı tutup ikisinin de kullandığı veri tiplerini ortak bir pakete taşıdım.',
    },
    {
      type: 'steps',
      items: [
        { title: 'apps/web', text: 'Lobi, tuval, sohbet ve puan tablosu burada. Arayüzde Next.js 16 ve React 19, odanın durumunu takip etmek için Zustand kullanıyorum.' },
        { title: 'apps/server', text: 'Socket.IO sunucusu odaları yönetiyor, süreyi tutuyor, tahminleri değerlendiriyor ve botları oynatıyor.' },
        { title: 'packages/shared', text: 'Bir çizgiyi tarif eden veri tipinden puan hesabına kadar iki tarafın kullandığı kodu burada tutuyorum.' },
      ],
    },
    {
      type: 'p',
      text: 'İlk sürümde oda kodunu anahtar olarak kullanıp her odanın bilgilerini sunucunun belleğindeki bir `Map` içinde tutuyordum. Bu sayede bir tahmini doğrudan ilgili oyuna iletebiliyordum. Sunucu yeniden başladığında ise bellekteki odalar ve devam eden oyunlar siliniyordu.',
    },

    { type: 'h2', text: 'Puan hesabı', id: 'kararlari-sunucu-veriyor' },
    {
      type: 'p',
      text: 'Tahmin geldiğinde sunucu, mesajı gönderen bağlantıdan oyuncuyu buluyor. Doğru cevabın puanı kalan süreye, oyuncunun kaçıncı sırada bildiğine ve kelimenin zorluğuna bağlı.',
    },
    {
      type: 'p',
      text: 'Örneğin 60 saniyelik bir turda, orta zorluktaki kelimeyi ilk oyuncu 30 saniye kala bulsun. Doğru cevap için 100, kalan süre için 75, ilk sırada bildiği için de 50 puan kazanıyor. Toplam 225 puanı orta zorluk çarpanı olan 1,2 ile çarptığımda sonuç 270 oluyor.',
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
      text: '`guessOrder` sıfırdan başlıyor. İlk dört oyuncu sırasıyla 50, 35, 20 ve 5 ek puan alıyor. Beşinci oyuncudan itibaren sıralama ek puan getirmiyor. Çizen kişinin puanı ise kelimeyi bilenlerin oranına bağlı. Dört kişiden ikisi bilirse 100, dördü de bilirse 200 puan alıyor.',
    },

    { type: 'h2', text: 'Türkçe karakterleri karşılaştırmak', id: 'turkce-harf-tuzagi' },
    {
      type: 'p',
      text: 'Tahminleri büyük ve küçük harf ayrımı yapmadan karşılaştırıyorum. JavaScript’teki `toLowerCase()` Türkçedeki “İ” ve “I” harflerini beklediğim gibi dönüştürmüyor. Örneğin “İ” harfini küçük “i” ve birleştirici bir nokta olarak yazıyor. Bu yüzden “İSTANBUL” dönüşümden sonra ekranda sekiz harf gibi görünse de `length` değeri dokuz oluyor.',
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
      text: '“ISPARTA” örneğinde ise “I” harfi “ı” yerine “i”ye dönüşüyor. Karalama’da önce bu iki harfi ayrı ayrı dönüştürüyorum. Ardından kalan harfleri küçültüp noktalama işaretlerini ve rakamları temizliyorum. Hem tahmini hem de doğru cevabı aynı fonksiyondan geçiriyorum.',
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
      text: 'Filtrede â, î ve û harflerini korudum. Örneğin “RÜZGÂR” ile “rüzgâr” aynı kabul ediliyor. “Rüzgar” ile “rüzgâr” ise iki farklı tahmin olarak kalıyor.',
    },

    { type: 'h3', text: 'Yakın tahminler' },
    {
      type: 'p',
      text: 'Cevap “bisiklet” iken “bisklet” yazan bir oyuncuya puan vermiyorum. Bu mesajı herkes görürse kelimeyi tahmin etmek kolaylaşır. Bunun için sunucu, yakın tahminleri sohbete eklemeden yalnızca o oyuncuya geri bildirim gönderiyor.',
    },
    {
      type: 'p',
      text: 'İki kelime arasındaki farkı Levenshtein uzaklığıyla ölçüyorum. Bu değer, birini diğerine dönüştürmek için gereken en az ekleme, silme ve değiştirme sayısı. “Bisklet” için tek harf eklemek yeterli. Oyunda en fazla iki işlem gerektiren tahminleri yakın sayıyorum. Üç harfli ve daha kısa cevaplarda bu kontrolü kapattım. Örneğin “at” ile “el” de birbirinden sadece iki işlem uzakta.',
    },

    { type: 'h2', text: 'Çizimi farklı ekranlara aktarmak', id: 'cizimi-nasil-gonderiyorum' },
    {
      type: 'p',
      text: 'Çizginin her noktasını gönderirken yatay konumu tuvalin genişliğine, dikey konumu yüksekliğine bölüyorum. Karşı taraf bu iki oranı kendi tuvalinin ölçüleriyle çarpıyor.',
    },
    {
      type: 'p',
      text: 'Örneğin telefondaki 300 piksel genişliğindeki tuvalde çizginin başlangıcı soldan 150 piksel uzaktaysa yatay konum olarak `0.5` gönderiyorum. 900 piksellik bir tuvalde bu değer 450 piksele karşılık geliyor. Böylece çizgi her iki ekranda da ortadan başlıyor.',
    },

    { type: 'h2', text: 'Tahminleri nasıl test ediyorum?', id: 'bugun-olsa-neyi-degistirirdim' },
    {
      type: 'p',
      text: 'Testlerde “İSTANBUL” ve “KIŞ” örneklerini kullanıyorum. Biri noktalı, diğeri noktasız I harfinin dönüşümünü kontrol ediyor. Elle yazdığım iki harf dönüşümünü `toLocaleLowerCase("tr-TR")` ile değiştirirsem aynı testlerle sonucu karşılaştırabilirim.',
    },
    {
      type: 'p',
      text: '“Rüzgar” örneğindeyse önce bir oyun kuralı belirlemem gerekiyor. Şapkasız yazımı da doğru saymak istersem bunu kabul edilen cevaplara eklemem gerekir. Yalnızca küçük harfe çevirme yöntemini değiştirmek bu iki yazımı eşitlemiyor.',
    },
  ],
}

export default post
