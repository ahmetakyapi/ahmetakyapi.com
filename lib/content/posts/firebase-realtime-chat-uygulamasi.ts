import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'firebase-realtime-chat-uygulamasi',
  tag: 'Gerçek Zamanlı',
  title: 'Bu Mesajı Gerçekten Sen mi Yazdın?',
  excerpt:
    '2021’de yazdığım sohbet uygulamasında isteyen herkes başkasının adına mesaj atabiliyordu. Aynı soruya üç projede verdiğim üç cevabı karşılaştırdım.',
  date: '2026-05-16',
  updated: '2026-12-22',
  content: [
    {
      type: 'lead',
      text: '2021’de yazdığım ilk sohbet uygulamasının kodunu bu yazı için yeniden açtım. Sunucu tarafı altı satır. Çalışıyor, hızlı, kısa. Ve isteyen herkes başka biriymiş gibi mesaj atabiliyor.',
    },
    {
      type: 'p',
      text: 'O zaman bunu fark etmemiştim, çünkü tek derdim kendi mesajlarımı sağda, gelenleri solda göstermekti.',
    },

    { type: 'h2', text: 'Altı Satırlık Sunucu', id: 'sunucu-yalnizca-yanki-yapiyordu' },
    {
      type: 'code',
      lang: 'js',
      file: 'server.js',
      text: `io.on("connection", socket => {
  socket.emit("your id", socket.id);
  socket.on("send message", body => {
    io.emit("message", body);
  });
});`,
    },
    {
      type: 'p',
      text: 'Bağlanan herkese bir kimlik veriyor, gelen mesajı olduğu gibi bağlı bütün tarayıcılara iletiyor. `body` içinde ne geldiğine bakmıyor.',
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
      text: 'Sorun `id: yourID` kısmında. Mesajın kime ait olduğunu mesajı gönderen söylüyor. Tarayıcının konsolunu açıp oraya başkasının kimliğini yazarsan sunucu itiraz etmiyor, karşı taraf da mesajı o kişiden gelmiş görüyor.',
    },
    {
      type: 'p',
      text: 'Düzeltmek bir satır sürerdi. Sunucu `socket.id` değerini zaten biliyor. Tarayıcıdan yalnızca metni alıp kimliği kendisi eklese yeterdi.',
    },

    { type: 'h2', text: 'Adı Kodun İçine Yazmak', id: 'bir-ay-once-firebase' },
    {
      type: 'p',
      text: 'Bir ay önce, Mayıs 2021’de yaptığım küçük sosyal ağ arayüzünde sorun başka bir biçimdeydi. Gönderiler doğrudan Firestore’a yazılıyordu.',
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
});`,
    },
    {
      type: 'p',
      text: 'Formu kim doldurursa doldursun gönderi benim adımla çıkıyor. Deneme projesiydi, tek kullanıcısı bendim. Yine de saatin nereden geldiğine bak: `serverTimestamp()`. Gönderinin saatini tarayıcıya bırakmamışım, adını bırakmışım.',
    },
    {
      type: 'p',
      text: 'Firestore kuralları o depoda durmadığı için kimin yazmasına izin verdiğimi bugün koddan çıkaramıyorum. Kurallar da kodun parçası, onunla birlikte saklanmalı.',
    },

    { type: 'h2', text: 'Kimlik Puan Demek Olunca', id: 'bes-yil-sonra-karalama' },
    {
      type: 'p',
      text: 'Karalama’da biri kelimeyi çiziyor, diğerleri sohbete tahmin yazıyor. Kimliği tarayıcıya sorsaydım herkes başkasının adına puan toplardı. Burada satır şöyle.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'apps/server/src/socket/handlers.ts',
      text: `const msg = room.handleGuess(socket.id, trimmed);`,
    },
    {
      type: 'p',
      text: '`trimmed` oyuncunun yazdığı metin. Kim olduğunu mesajın içinden değil, bağlantının kendisinden okuyorum. Cevap “güneş” ise aynı kelimeyi yazan üç kişiye üç farklı şey oluyor.',
    },
    {
      type: 'table',
      head: ['“Güneş” yazan oyuncu', 'Sunucu ne yapıyor?'],
      rows: [
        ['Çizen kişi', 'Tahmini işleme almıyor.'],
        ['Cevabı ilk kez bulan oyuncu', 'Puanı hesaplıyor. Odaya kimin bildiğini duyuruyor, kelimeyi gizli tutuyor.'],
        ['Daha önce bilen oyuncu', 'Mesajı yalnızca o turda cevabı bulmuş oyunculara gönderiyor.'],
      ],
    },
    {
      type: 'p',
      text: 'Aynı metin geliyor, sunucunun ne yapacağını gönderenin o andaki durumu belirliyor. Metne bakarak bu kararı veremezdi.',
    },

    { type: 'h2', text: 'Bağlantı Kimliği Hesap Değildir', id: 'firebase-de-aynisi-nasil-olurdu' },
    {
      type: 'p',
      text: 'Karalama’daki yöntemin de bir sınırı var. `socket.id` bağlantıya ait. Sayfayı yenileyince değişebiliyor. On dakikalık bir turda bu yeter, gelecek yıl hala okunacak bir gönderide yetmez.',
    },
    {
      type: 'p',
      text: 'O gönderi formunu bugün başkalarına açsam her kayıtta oturum açan kullanıcının hesap kimliğini saklardım. Firestore kuralında da kayıttaki kimliğin oturumdakiyle aynı olmasını şart koşardım. Kontrol formda durduğu sürece kontrol sayılmıyor, formu atlayıp doğrudan yazmak mümkün.',
    },

    { type: 'h2', text: 'Hangisi Nerede?', id: 'bugun-hangisini-secerdim' },
    {
      type: 'p',
      text: 'Birkaç kişinin düzenlediği ortak bir alışveriş listesi için Firestore ile başlarım. Sunucu yazmadan herkes aynı listeyi görür, kimin yazabileceğini kurallar söyler.',
    },
    {
      type: 'p',
      text: 'Bir şeyi birilerinden saklamam gerektiği an kendi sunucumu yazarım. Karalama’da kelimeyi yalnızca çizen bilmeli. Doğru cevabı bulan yazdığını sadece bulanlara gösterebilmeli. Bunlar veriyi paylaşmanın değil, kime ne söyleneceğine her mesajda yeniden karar vermenin işi.',
    },
  ],
}

export default post
