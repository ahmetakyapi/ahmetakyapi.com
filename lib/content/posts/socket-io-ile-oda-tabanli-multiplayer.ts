import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'socket-io-ile-oda-tabanli-multiplayer',
  tag: 'Gerçek Zamanlı',
  title: 'Karalama’da “İSTANBUL” Neden Yanlış Sayıldı?',
  excerpt:
    'İstanbul sekiz harfli. JavaScript dokuz karakter sayınca çizim oyununda doğru cevabı yazan oyuncu puan alamadı. Sebebini bulmak için tek harfe bakmak yetti.',
  date: '2026-05-15',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Cevap “istanbul”, oyuncunun tahmini “İSTANBUL”. İkisini de küçük harfe çevirdim. Ekranda yan yana okuyunca aynı görünüyorlardı. JavaScript’e göre birinin uzunluğu sekiz, ötekinin dokuzdu.',
    },
    {
      type: 'p',
      text: 'Karalama’da bir kişi çiziyor, diğerleri süre dolmadan kelimeyi bulmaya çalışıyor. Tahminini herkesin kullandığı sohbet kutusuna yazıyorsun. Burada yanlış cevapla doğru cevap arasında puandan başka bir fark daha var. Yanlış saydığım bir kelimeyi sohbete gönderirsem cevabı odadaki herkese ben söylemiş olabilirim.',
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
      text: 'Merdiven çizmek için iki uzun çizginin arasına birkaç basamak eklemek yeter. Peki özgürlüğü nasıl çizersin? Kelime havuzu elverdiğince çizecek kişiye farklı zorluklarda seçenekler sunuyorum. Zor bir kelimeyi bilen oyuncu daha çok puan alıyor.',
    },

    { type: 'h2', text: 'Nasıl kurdum?' },
    {
      type: 'p',
      text: 'İlk sürümde arayüzü Vercel’de, Socket.IO sunucusunu Railway’de yayımladım. Bir çizgiye ait noktaları tarayıcıda nasıl kaydedersem sunucunun da öyle okuması gerekiyordu. İki yerde ayrı ayrı tip tanımlamakla uğraşmamak için ortak bir paket hazırladım.',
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
      text: 'İlk odaları sunucunun belleğindeki bir `Map` içinde tutuyordum. Oda koduyla aradığım oyuna hemen ulaşabiliyordum. Sunucuyu yeniden başlatınca da devam eden bütün oyunlar siliniyordu.',
    },

    { type: 'h2', text: 'Kararları sunucu veriyor' },
    {
      type: 'p',
      text: 'Diyelim ki 60 saniyelik bir turda tam 30 saniye kala kelimeyi ilk sen bildin. Doğru cevap için 100, kalan süre için 75, ilk bildiğin için de 50 puan alıyorsun. Kelime orta zorluktaysa sunucu bu toplamı 1,2 ile çarpıyor. Puan tablosuna 270 yazılıyor.',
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
      text: '`guessOrder` sıfırdan başlıyor. İlk dört oyuncuya sırasıyla 50, 35, 20 ve 5 ek puan veriyorum. Beşinci oyuncuysa yalnızca kalan süre için ek puan alıyor. Çizenin puanıysa kelimeyi bilenlerin oranına bağlı. Dört kişiden ikisi bilirse 100, dördü de bilirse 200 puan alıyor.',
    },

    { type: 'h2', text: 'Türkçe harf tuzağı' },
    {
      type: 'p',
      text: 'Gelelim İstanbul’un dokuzuncu karakterine. `toLowerCase()` büyük “İ” harfini küçük “i” ve hemen arkasına eklenen bir noktayla yazıyor. Bu iki işareti ekranda ayırt etmek zor. Tek harfle deneyince fazladan gelen noktayı görebiliyorum.',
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
      text: 'Isparta’da başka bir sorun çıkıyor. “I” küçülünce “ı” beklerken “i” elde ediyorum. Bu yüzden Karalama’da önce iki harfi de tek tek dönüştürüyor, sonra kelimenin kalanını küçük harfe çeviriyorum. Cevabı ve tahmini aynı fonksiyondan geçiriyorum.',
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
      text: 'İlk yazdığım filtrede â, î ve û harflerini unutmuşum. “Rüzgâr” yazan birinin cevabını “rüzgr” diye okuyordum. Şimdi üç harf de listede. Yine de “rüzgar” ve “rüzgâr” iki ayrı tahmin sayılıyor.',
    },

    { type: 'h3', text: 'Yakın tahmin' },
    {
      type: 'p',
      text: '“Bisiklet” yerine “bisklet” yazdığında eksik bir “i” yüzünden puan alamıyorsun. Ama tahminin sohbete düşmüyor. O kadarını gören biri senden önce davranabilir. Sunucu yalnızca sana, cevaba yaklaştığını haber veriyor.',
    },
    {
      type: 'p',
      text: 'Yakınlığı ölçerken bir kelimeyi ötekine çevirmek için en az kaç harf eklemek, silmek ya da değiştirmek gerektiğini sayıyorum. Buna Levenshtein uzaklığı deniyor. En fazla iki işlem gerekiyorsa uyarı veriyorum. Üç harfli ve daha kısa cevaplarda bu kuralı kapattım. “At” ile “el” de birbirinden iki işlem uzakta.',
    },

    { type: 'h2', text: 'Çizimi nasıl gönderiyorum?' },
    {
      type: 'p',
      text: 'Telefonda 300 piksel genişliğindeki tuvalin tam ortasına bir nokta koyduğumu düşün. Karşımdakinin tuvali 900 piksel genişliğindeyse, ona 150 gönderdiğimde nokta epey solda kalır. Bu yüzden konumu tuvalin genişliğine ve yüksekliğine bölüyorum. Tam orta, iki ekranda da `(0.5, 0.5)`.',
    },
    {
      type: 'p',
      text: 'Botlar da aynı biçimde çiziyor. Yalnız onların küçük bir kusuru var. Hazır şekillerden birini rastgele seçiyorlar. Kelime “merdiven” olsa da pekâlâ bir ağaç çizebiliyorlar.',
    },

    { type: 'h2', text: 'Bugün olsa neyi değiştirirdim?' },
    {
      type: 'p',
      text: 'Harf dönüşümünü bugün `toLocaleLowerCase("tr-TR")` ile yazardım. “İSTANBUL” ve “KIŞ” için zaten birer testim var. Yanlarına “rüzgâr” ve “rüzgar” örneğini de eklerdim. Telefonda şapka işaretini atlayan birine, kelimeyi bildiği hâlde “yaklaştın” demek hâlâ içime sinmiyor.',
    },
  ],
}

export default post
