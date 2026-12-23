import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'firebase-realtime-chat-uygulamasi',
  tag: 'Gerçek Zamanlı',
  title: 'Bu Mesajı Gerçekten Sen mi Yazdın?',
  excerpt:
    '2021’de yazdığım sohbet uygulamasında isteyen herkes başkasının adına mesaj atabiliyordu. Mesajı kimin yazdığını üç projemde nasıl anladığımı karşılaştırdım.',
  date: '2026-05-16',
  updated: '2026-12-23',
  content: [
    {
      type: 'lead',
      text: 'Bu yazı için 2021’de yazdığım ilk sohbet uygulamasının kodunu yeniden açtım. Sunucu tarafı altı satır ve gayet güzel çalışıyor. Yalnız isteyen herkes başka biriymiş gibi mesaj atabiliyor.',
    },
    {
      type: 'p',
      text: 'O zamanlar kimliği yalnızca kendi mesajlarımı sağda, gelenleri solda göstermek için kullanıyormuşum.',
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
      text: 'Sunucu bağlanan herkese bir kimlik veriyor, gelen mesajı da olduğu gibi bağlı bütün tarayıcılara iletiyor. `body` içinde ne geldiğine hiç bakmıyor.',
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
      text: 'Sorun `id: yourID` kısmında. Mesajın kimden geldiğini mesajı gönderen tarayıcı söylüyor. Konsolu açıp oraya başkasının kimliğini yazarsan sunucu itiraz etmiyor, karşı taraf da mesajı o kişi yazmış sanıyor.',
    },
    {
      type: 'p',
      text: 'Düzeltmesi bir satırlık iş aslında. Sunucu `socket.id` değerini zaten biliyor, tarayıcıdan yalnızca metni alıp kimliği kendisi eklese yeterdi.',
    },

    { type: 'h2', text: 'Adı Kodun İçine Yazmak', id: 'bir-ay-once-firebase' },
    {
      type: 'p',
      text: 'Sohbet uygulamasından bir ay önce, Mayıs 2021’de küçük bir sosyal ağ arayüzü yapmıştım. Orada gönderiler doğrudan Firestore’a yazılıyordu ve benzer bir sorun vardı.',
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
      text: 'Formu kim doldurursa doldursun gönderi benim adımla çıkıyor. Deneme projesiydi ve tek kullanıcısı bendim, o yüzden sorun olmamış. İşin komik yanı, saati `serverTimestamp()` ile sunucudan almışım. Saat konusunda tarayıcıya güvenmemişim ama adı elle yazıp geçmişim.',
    },
    {
      type: 'p',
      text: 'Firestore kuralları o depoda durmadığı için kimin yazmasına izin verdiğimi bugün koda bakarak anlayamıyorum. Keşke kuralları da kodla birlikte saklasaydım.',
    },

    { type: 'h2', text: 'Karalama’da Tahmini Kim Yazdı?', id: 'bes-yil-sonra-karalama' },
    {
      type: 'p',
      text: 'Karalama’da biri kelimeyi çiziyor, diğerleri sohbete tahmin yazıyor. Kimliği burada da tarayıcıya sorsaydım isteyen başkasının adına tahmin gönderip puan toplayabilirdi. O yüzden satır şöyle.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'apps/server/src/socket/handlers.ts',
      text: `const msg = room.handleGuess(socket.id, trimmed);`,
    },
    {
      type: 'p',
      text: '`trimmed` oyuncunun yazdığı metin. Kimin yazdığını ise mesajın içinden almıyorum, bağlantının kendisinden okuyorum. Bu bilgi puan dışında da işe yarıyor. Cevap “güneş” iken aynı kelimeyi üç farklı oyuncu yazarsa sunucu üçüne de farklı davranıyor.',
    },
    {
      type: 'table',
      head: ['“Güneş” yazan oyuncu', 'Sunucu ne yapıyor?'],
      rows: [
        ['Çizen kişi', 'Tahmini işleme almıyor.'],
        ['Cevabı yeni bulan oyuncu', 'Puanı hesaplıyor. Odaya kimin bildiğini duyuruyor, kelimeyi gizli tutuyor.'],
        ['Daha önce bilen oyuncu', 'Mesajı yalnızca o turda cevabı bulmuş oyunculara gönderiyor.'],
      ],
    },
    {
      type: 'p',
      text: 'Üçünün de yazdığı metin aynı olduğu için sunucu yalnızca metne baksaydı bu ayrımı yapamazdı.',
    },

    { type: 'h2', text: 'Bağlantı Kimliği Hesap Değildir', id: 'firebase-de-aynisi-nasil-olurdu' },
    {
      type: 'p',
      text: 'Karalama’daki yöntem de her yere uymuyor. `socket.id` bağlantıya ait olduğu için sayfayı yenileyince değişiyor. On dakikalık bir oyunda bu sorun değil ama gelecek yıl da okunacak bir gönderinin kime ait olduğunu böyle saklayamazsın.',
    },
    {
      type: 'p',
      text: 'O gönderi formunu bugün başkalarına açsam her kayıtta oturum açan kullanıcının hesap kimliğini saklardım. Firestore kuralında da kayıttaki kimlikle oturumdakinin aynı olmasını şart koşardım. Kontrolü yalnızca forma koymak yetmiyor, çünkü formu atlayıp doğrudan Firestore’a yazmak mümkün.',
    },

    { type: 'h2', text: 'Hangisi Nerede?', id: 'bugun-hangisini-secerdim' },
    {
      type: 'p',
      text: 'Birkaç kişinin birlikte düzenlediği bir alışveriş listesi yapacak olsam Firestore ile başlardım. Sunucu yazmadan herkes aynı listeyi görüyor, kimin yazabileceğini de kurallarla belirliyorsun.',
    },
    {
      type: 'p',
      text: 'Oyunculardan bir şey saklamam gerekiyorsa kendi sunucumu yazıyorum. Karalama’da kelimeyi yalnızca çizen bilmeli, doğru cevabı bulan kişinin yazdıkları da yalnızca bulanlara gitmeli. Bunun için sunucunun her mesajı kime göstereceğine tek tek bakması gerekiyor.',
    },
  ],
}

export default post
