import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'firebase-realtime-chat-uygulamasi',
  tag: 'Gerçek Zamanlı',
  title: 'İlk Sohbet Uygulamamdan Karalama’ya Beş Yıl',
  excerpt:
    '2021’de yazdığım sohbette mesajın sahibini tarayıcı söylüyordu. Beş yıl sonra Karalama’da tek bir kelimeyi gizli tutmak, sunucuya bakışımı değiştirdi.',
  date: '2026-05-16',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Haziran 2021’de React, Express ve Socket.IO ile ilk sohbet uygulamamı yazdım. Bir sekmeye mesaj yazıp ötekinde belirdiğini görünce iş tamam sanmıştım. Yıllar sonra kodu açtığımda gözüme bir satır takıldı. Sunucu her tarayıcıya bağlantı kimliğini gönderiyor, ardından mesajı kimin yazdığını öğrenmek için aynı kimliği tarayıcıdan geri istiyordu.',
    },
    {
      type: 'p',
      text: 'Karalama’yı yazarken benzer bir soruyla tekrar karşılaştım. Bu kez mesajın kime ait olduğunu doğru belirlemek, oyunun puanını da etkiliyordu.',
    },

    { type: 'h2', text: 'Sunucu Yalnızca Yankı Yapıyordu' },
    {
      type: 'p',
      text: 'Eski projede sunucunun sohbetle ilgili kısmı altı satıra sığıyordu.',
    },
    {
      type: 'code',
      lang: 'js',
      file: 'server.js',
      text: `io.on("connection", socket => {
    socket.emit("your id", socket.id);
    socket.on("send message", body => {
        io.emit("message", body)
    })
})`,
    },
    {
      type: 'p',
      text: 'Yeni bağlantıya `socket.id` değerini veriyorum. Sonra o bağlantıdan gelen mesajı olduğu gibi herkese iletiyorum. Sıra tarayıcıdaki `sendMessage` fonksiyonuna gelince işin tuhaflığı ortaya çıkıyor.',
    },
    {
      type: 'code',
      lang: 'js',
      file: 'client/src/App.js',
      text: `function sendMessage(e) {
  e.preventDefault();
  const messageObject = { body: message, id: yourID };
  setMessage("");
  socketRef.current.emit("send message", messageObject);
}`,
    },
    {
      type: 'p',
      text: 'Mesaj balonunun sağda mı solda mı görüneceği `id` alanına bağlıydı. Bu alan yanlışsa bir başkasının yazdığı mesaj benim ekranımda kendi mesajım gibi görünebilirdi. Sunucu hangi bağlantıdan mesaj aldığını zaten biliyordu. O bilgiyi yayınladığım mesaja eklemeyi düşünmemiştim.',
    },

    { type: 'h2', text: 'Bir Ay Önce: Firebase' },
    {
      type: 'p',
      text: 'Mayıs 2021’de de React, Tailwind ve Firebase ile küçük bir Twitter kopyası yapmıştım. Tarayıcı doğrudan Firestore’a yazıyor, yeni gönderileri de oradan dinliyordu.',
    },
    {
      type: 'code',
      lang: 'js',
      file: 'src/components/TweetBox.js',
      text: `db.collection('feed').add({
    displayName: "Ahmet Akyapı",
    username: "@Ahmetakyapi",
    content,
    timestamp: firebase.firestore.FieldValue.serverTimestamp(),
})`,
    },
    {
      type: 'p',
      text: 'Bu kez adımı ve kullanıcı adımı doğrudan koda yazmışım. Depoda Firestore kurallarına ait bir dosya bulamadım, dolayısıyla o gün kimlerin yazma izni olduğunu bu koda bakarak söyleyemiyorum. Tarih konusunda ise çok daha dikkatli davranmışım.',
    },
    {
      type: 'quote',
      text: 'Gönderinin saatini sunucudan almışım. Yazarın adınıysa daha uygulama açılmadan ben doldurmuşum.',
    },

    { type: 'h2', text: 'Beş Yıl Sonra: Karalama' },
    {
      type: 'p',
      text: 'Karalama’da bir kişi çiziyor, diğerleri sohbet kutusuna tahminlerini yazıyor. Her mesajda önce turun hangi aşamada olduğuna, sonra da tahmini yapan kişinin o turda çizim yapıp yapmadığına bakıyorum.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'apps/server/src/game/Room.ts',
      text: `handleGuess(playerId: string, text: string) {
  if (this.phase !== 'DRAWING') return null;
  if (playerId === this.currentDrawerId) return null;

  const normalized = normalizeGuess(text);
  const answer = normalizeGuess(this.currentWord);

  if (normalized === answer) {
    const score = calculateGuesserScore({ /* ... */ });
    // ...
  }
}`,
    },
    {
      type: 'p',
      text: 'Sunucu, tahmini gönderen bağlantıyı odadaki oyuncuyla eşleştirip `playerId` değerini bu fonksiyona geçiriyor. Tahmin yapanlar ipucunu ve harf sayısını görebiliyor. Asıl kelimeyi çizene yolluyorum. Tahminle cevabı karşılaştıran ve doğruysa puanı hesaplayan kod sunucuda kalıyor.',
    },

    { type: 'h2', text: "Firebase'de Aynısı Nasıl Olurdu" },
    {
      type: 'p',
      text: 'Bugün o ilk akışı Firebase ile kursam önce oturum açan kullanıcıyla gönderinin yazarını nasıl eşleştireceğimi düşünürdüm. Karalama için bir adım daha gerekirdi. Tahminleri karşılaştıran ve puanı hesaplayan kodu sunucuda çalıştırır, oyuncuların dinlediği akışa sadece görmeleri gereken sonucu yazardım.',
    },

    { type: 'h2', text: 'Bugün Hangisini Seçerdim' },
    {
      type: 'p',
      text: 'Seçim yaparken önce bir mesajın izlediği yolu çiziyorum. Kimler görebilir, kimler değiştirebilir ve yayınlanmadan önce hangi kararların verilmesi gerekir?',
    },
    {
      type: 'steps',
      items: [
        {
          title: 'Ortak veriyi güncel tutmak',
          text: 'Bir ekip listesindeki değişiklikleri yetkili kişilere anında göstermek istiyorsam gerçek zamanlı bir veritabanıyla başlardım.',
        },
        {
          title: 'Oyun kurallarını uygulamak',
          text: 'Karalama’da süre, gizli kelime, çizen oyuncu ve puan hesabı birbirine bağlı. Bu kararları odanın durumunu yöneten aynı sınıfta takip etmek bana daha kolay geliyor.',
        },
      ],
    },
    {
      type: 'p',
      text: 'İlk sohbeti yeniden yazsam tarayıcıdan yalnızca mesaj metnini alırdım. Mesajın yanına kimin gönderdiğini eklemek, sunucunun o altı satırda atladığı işti.',
    },
  ],
}

export default post
