import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'firebase-realtime-chat-uygulamasi',
  tag: 'Gerçek Zamanlı',
  title: 'Socket.IO ve Firebase’de Gönderenin Kimliği',
  excerpt:
    'Bir sohbette, Firestore’a yazdığım gönderilerde ve Karalama’daki tahminlerde mesajı kimin yazdığını nasıl belirlediğimi karşılaştırdım.',
  date: '2026-05-16',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'İlk sohbet uygulamamda kendi mesajlarımı sağda, gelenleri solda göstermek istiyordum. Bunun için her mesajın yanına gönderenin bağlantı kimliğini ekledim. Karalama’da aynı bilgiyi puan hesaplarken ve bir mesajı kimlerin görebileceğine karar verirken kullanıyorum.',
    },

    { type: 'h2', text: 'İlk sohbet uygulamamda mesaj akışı', id: 'sunucu-yalnizca-yanki-yapiyordu' },
    {
      type: 'p',
      text: 'Haziran 2021’de yazdığım uygulamada arayüzü React ile hazırladım. Express sunucusuna bağladığım Socket.IO, her yeni bağlantı için bir `socket.id` üretiyor. Sunucudaki sohbet kodunun tamamı bu altı satırdan oluşuyordu.',
    },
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
      text: 'Bağlantı kurulduğunda tarayıcı kendi kimliğini `your id` olayıyla alıyor. `send message` olayında gelen nesneyi ise sunucu, gönderen de dahil olmak üzere bağlı bütün tarayıcılara iletiyor.',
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
      text: 'Burada mesajın yanına `id` alanını tarayıcı ekliyor. Mesaj geri geldiğinde bu alanı `yourID` ile karşılaştırıp mesajın hangi tarafta görüneceğini belirliyorum.',
    },
    {
      type: 'p',
      text: 'Bu tasarımda yanlış bir `id` gönderen istemci, diğer ekranlarda mesajın başka birine ait görünmesine yol açabiliyor. Bugün aynı uygulamayı yazsam istemciden yalnızca mesaj metnini alırım. Sunucu mesajı dağıtırken gönderenin kimliğini bağlantıdan okuyup metnin yanına ekleyebilir.',
    },

    { type: 'h2', text: 'Firestore’da kalıcı bir gönderi', id: 'bir-ay-once-firebase' },
    {
      type: 'p',
      text: 'Mayıs 2021’de React ve Tailwind ile küçük bir sosyal ağ arayüzü hazırlamıştım. O projede gönderilerin sayfayı kapattıktan sonra da saklanması gerekiyordu. Formdaki metni doğrudan Firestore’daki `feed` koleksiyonuna yazıyordum.',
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
      text: 'Bu örnekte `serverTimestamp()` gönderinin kayıt zamanını belirliyor. Kullanıcı adı ve görünen ad ise formun kodunda sabit. Formu kim doldurursa doldursun aynı adla kayıt isteği gönderiyor. O dönemde kullandığım Firestore kuralları depoda olmadığı için hangi isteklerin kabul edildiğini bu koddan çıkaramıyorum.',
    },

    { type: 'h2', text: 'Karalama’da bir tahminin işlenmesi', id: 'bes-yil-sonra-karalama' },
    {
      type: 'p',
      text: 'Karalama’da bir oyuncu kelimeyi çizerken diğerleri tahminlerini sohbet kutusuna yazıyor. Herkes aynı metni yazsa bile sunucunun yapacağı işlem, yazan kişinin o turdaki rolüne ve daha önce doğru cevap verip vermediğine bağlı.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'apps/server/src/socket/handlers.ts',
      text: `const msg = room.handleGuess(socket.id, trimmed);`,
    },
    {
      type: 'p',
      text: '`trimmed` mesajın başındaki ve sonundaki boşlukları temizledikten sonra kalan metin. `socket.id` ile odadaki oyuncuyu buluyorum. Örneğin cevap “güneş” ise aynı kelimeyi yazan üç farklı oyuncu için sonuçlar şöyle değişiyor.',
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

    { type: 'h2', text: 'Firebase’de yazar bilgisini doğrulamak', id: 'firebase-de-aynisi-nasil-olurdu' },
    {
      type: 'p',
      text: 'Gönderi formunu birden fazla kişinin kullanacağı bir uygulamaya dönüştürsem her kayıtta oturum açan kullanıcının hesap kimliğini saklarım. Firestore kurallarında, yeni kayıttaki yazar kimliğinin oturumdaki kimlikle eşleşmesini şart koşarım. Görünen adı da profilden okuyabilirim.',
    },
    {
      type: 'p',
      text: 'Bağlantı ile hesap arasındaki fark özellikle sayfa yenilendiğinde ortaya çıkıyor. Yeni bir Socket.IO bağlantısı farklı bir kimlik alabilir. Kalıcı bir gönderinin hangi hesaba ait olduğunu yıllar sonra da bulabilmek için bağlantı kimliği yeterli olmaz.',
    },

    { type: 'h2', text: 'Ortak bir liste ile oyun odası arasındaki fark', id: 'bugun-hangisini-secerdim' },
    {
      type: 'p',
      text: 'Birkaç kişinin düzenlediği ortak bir listede Firestore ile başlayabilirim. Listeyi okuma ve değiştirme yetkilerini tanımladıktan sonra her istemci aynı kayıtları dinleyebilir.',
    },
    {
      type: 'p',
      text: 'Karalama’da ise tur boyunca çizilecek kelimeyi gizli tutmam gerekiyor. Oyuncuların sırasını, kalan zamanı ve puanları zaten sunucuda takip ediyorum. Bir mesaj geldiğinde aynı verileri kullanarak tahmini değerlendirebiliyor, ardından her oyuncuya yalnızca görebileceği bilgileri gönderebiliyorum.',
    },
  ],
}

export default post
