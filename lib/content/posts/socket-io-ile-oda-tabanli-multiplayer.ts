import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'socket-io-ile-oda-tabanli-multiplayer',
  tag: 'Gerçek Zamanlı',
  title: 'Karalama’da “İSTANBUL” Neden Yanlış Sayıldı?',
  excerpt:
    'Çizim oyununda doğru cevabı bir nokta yüzünden kaçırdım. Türkçe harfleri, yakın tahminleri ve puanlamayı Socket.IO sunucusunda nasıl ele aldım?',
  date: '2026-05-15',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Ekranda “istanbul” yazıyor. Oyuncu “İSTANBUL” diyor. İki kelimeyi de küçük harfe çevirip karşılaştırıyorum ve sonuç yanlış çıkıyor. Karalama’yı yazarken Türkçe kelimelerle oynamanın en ince ayrıntısı, bir türlü göremediğim o ikinci noktaydı.',
    },
    {
      type: 'p',
      text: 'Karalama, arkadaşlarınla tarayıcıda oynayabileceğin bir çizim oyunu. Odayı açıp bağlantıyı gruba gönderiyorsun. Sırası gelen kişi bir kelimeyi çiziyor. Diğerleri tahminlerini sohbet kutusuna yazıyor. Telefonda hızlı yazan birinin hangi hatasını hoş göreceğime karar vermek de bana kaldı.',
    },

    { type: 'h2', text: 'Oyun Nasıl İşliyor' },
    {
      type: 'table',
      head: ['Aşama', 'Oyuncunun gördüğü'],
      rows: [
        ['Lobi', 'Oda kurucusu çizim süresini seçiyor, isterse bot ekliyor.'],
        ['Kelime seçimi', 'Çizecek oyuncuya üç seçenek geliyor. Süre dolarsa oyun birini seçiyor.'],
        ['Çizim', 'Tahmin edenler kelimenin harf sayısını ve çizimi görüyor.'],
        ['İpuçları', 'Tur ilerledikçe bazı harfler açılıyor.'],
        ['Tur sonu', 'Kelime ve kazanılan puanlar açıklanıyor.'],
      ],
    },
    {
      type: 'p',
      text: 'Seçenekleri mümkün olduğunca farklı zorluklardan getiriyorum. “Merdiven” birkaç çizgiyle anlatılabiliyor. “Özgürlük” için biraz daha düşünmek gerekiyor. Zor kelimeyi seçmenin bir karşılığı olsun diye puana bir çarpan ekledim.',
    },

    { type: 'h2', text: 'Nasıl Kurdum' },
    {
      type: 'p',
      text: 'İlk sürümde Next.js arayüzünü Vercel’e, Socket.IO sunucusunu Railway’e yerleştirdim. İkisi de odanın, oyuncunun ve çizimin nasıl göründüğünü bilmek zorunda. Bir tarafta alan adı değişince ötekinde unutmayayım diye bunları aynı depodaki ortak pakete taşıdım.',
    },
    {
      type: 'steps',
      items: [
        { title: 'apps/web', text: 'Çizim tuvali, sohbet, lobi ve skor ekranlarını Next.js ile yazdım. Durumu Zustand ile yönetiyorum.' },
        { title: 'apps/server', text: 'Socket.IO sunucusu odaları, turları, puanlamayı ve botları yönetiyor.' },
        { title: 'packages/shared', text: 'İki tarafın kullandığı tipler, sabitler ve puan formülü burada.' },
      ],
    },
    {
      type: 'p',
      text: 'Oda kodunu anahtar olarak kullanıp odaları sunucunun belleğinde bir `Map` içinde tutuyordum. Bir süredir kimsenin uğramadığı odaları siliyordum. Bu ilk sürümde sunucu yeniden başladığında süren oyunlar da kayboluyordu.',
    },

    { type: 'h2', text: 'Kararları Sunucu Veriyor' },
    {
      type: 'p',
      text: 'Sohbetten bir tahmin geldiğinde sunucu, bağlantıyı odadaki oyuncuyla eşleştiriyor. Tur boyunca cevabı yalnızca çizene gönderiyor. Tahmin doğruysa kalan süreye, kelimenin zorluğuna ve kaçıncı sırada bildiğine bakarak oyuncunun puanını hesaplıyor.',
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
      text: 'Sıra sayacını sıfırdan başlatınca ilk doğru tahmin 50, ikincisi 35, üçüncüsü 20, dördüncüsü 5 ek puan getiriyor. Beşinciden itibaren sıra bonusu bitiyor. Süre bonusu ise devam ediyor. Çizenin puanı da kaç kişinin bildiğine bağlı.',
    },

    { type: 'h2', text: 'Türkçe Harf Tuzağı' },
    {
      type: 'p',
      text: 'İlk denememde tahmini ve cevabı `toLowerCase()` ile küçültüp karşılaştırdım. “İ” harfi bu işlemden sonra “i” ve hemen ardından gelen bir birleştirici noktaya dönüşüyor. Öte yandan “I” da “i” oluyor. Yani “İSTANBUL” fazladan bir işaretle, “ISPARTA” ise yanlış bir harfle başlıyor.',
    },
    {
      type: 'compare',
      label: 'Oyuncu "İSTANBUL" Yazdı, Cevap "istanbul"',
      before: { label: 'toLowerCase()', value: 'Eşleşmiyor' },
      after: { label: 'Önce Harf Değişimi', value: 'Eşleşiyor' },
      note: '“İ” küçülünce ortaya çıkan ikinci karakteri ekranda seçmek zor. İki metnin uzunluğuna bakınca farkı görebiliyorsun.',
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
    .replace(/[^a-zçğıöşüaiu\\s]/g, '')
    .trim()
}`,
    },
    {
      type: 'p',
      text: 'Büyük harfleri dönüştürmek için bugün `toLocaleLowerCase("tr-TR")` kullanırdım. Bir ayrıntıyı daha düzeltirdim. Son satırlardaki filtre noktalama ve rakamlarla birlikte â, î ve û harflerini de siliyor. “Rüzgâr” kelimesi bu yüzden “rüzgr” oluyor. Bu kelimeleri havuza eklerken hem cevabı hem oyuncunun yazabileceği biçimleri test etmek gerek.',
    },

    { type: 'h3', text: 'Yakın Tahmin' },
    {
      type: 'p',
      text: '“Bisiklet” yerine “bisklet” yazdığında bunu doğru saymıyorum. Ama kelimeye çok yaklaştığını yalnızca sana söylüyorum. Bu tahmin sohbete düşse cevabı herkese göstermiş olurdum. İlk sürümde iki harfe kadar farkı kabul ettim. Kısa kelimelerde bu kontrolü kapattım. “At” ile “el” arasında da iki harf fark var.',
    },

    { type: 'h2', text: 'Çizimi Nasıl Gönderiyorum' },
    {
      type: 'p',
      text: 'Fareyi hareket ettirdiğim her an ayrı bir mesaj göndermek yerine çizim olaylarının sıklığını sınırladım. Her noktayı tuvalin enine ve boyuna oranlayıp 0 ile 1 arasında iki sayı olarak gönderiyorum. Böylece telefonda tam ortaya koyduğum nokta masaüstündeki tuvalin de ortasına düşüyor.',
    },
    {
      type: 'p',
      text: 'İlk botlar da aynı biçimde koordinat gönderiyordu. Yalnız şekli rastgele seçiyorlardı. Cevap “merdiven” iken bir balık çizebilen botlarım vardı. Oyuna insanlarla devam etmenin iyi bir sebebi.',
    },

    { type: 'h2', text: 'Bugün Olsa Neyi Değiştirirdim' },
    {
      type: 'p',
      text: 'Socket.IO oda yönetimini ve yeniden bağlanmayı kolaylaştırdı. Daha küçük bir istemci için düz WebSocket’i denersem önce kopan oyuncuyu aynı odaya geri döndürmenin maliyetine bakarım.',
    },
    {
      type: 'p',
      text: 'Önceliğim tur akışını bir durum makinesine taşımak olurdu. Çizen oyuncu kelimeyi seçmeden çıkarsa sıra devredilebilir. Çizim başladıktan sonra çıkarsa kelimenin gösterilmesi ve turun kapanması gerekebilir. Hangi aşamada hangi olayın geçerli olduğunu tek yerde tutmak, bu iki durumu ayrı ayrı test etmeyi kolaylaştırır.',
    },
    {
      type: 'p',
      text: 'İlk yazacağım testin girdileri ise belli. “İSTANBUL”, “ISPARTA” ve “rüzgâr”.',
    },
  ],
}

export default post
