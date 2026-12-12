import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'firebase-realtime-chat-uygulamasi',
  tag: 'Gerçek Zamanlı',
  title: 'İlk Sohbet Uygulamamdan Karalama’ya Beş Yıl',
  excerpt:
    '2021’de mesajı kimin yazdığını tarayıcıya soruyordum. Karalama’da aynı sorunun cevabı, bir oyuncunun puan alıp alamayacağını ve mesajını kimin okuyacağını belirliyor.',
  date: '2026-05-16',
  updated: '2026-12-13',
  content: [
    {
      type: 'lead',
      text: 'Haziran 2021’de ilk sohbet uygulamamı iki sekme açarak denedim. Birine yazdığım mesaj ötekinde belirince iş tamam diye düşündüm. Beş yıl sonra aynı kodu açtığımda gözüme sohbet balonlarının yerini belirleyen bir satır takıldı.',
    },
    {
      type: 'p',
      text: 'Kendi yazdıklarım sağda, bana gelenler solda duruyordu. Peki iki sekme, hangi mesajın bana ait olduğunu nereden biliyordu?',
    },

    { type: 'h2', text: 'Sunucu yalnızca yankı yapıyordu' },
    {
      type: 'p',
      text: 'Uygulamayı React, Express ve Socket.IO ile yazmıştım. Sunucuda sohbeti yürüten kodun tamamı altı satırdı.',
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
      text: 'Sunucu her bağlantıya bir kimlik veriyor. Bir mesaj geldiğinde içeriğine dokunmadan, gönderen de dâhil olmak üzere herkese iletiyor. `body` adını verdiğim şeyin içinde ne olduğunu görmek için tarayıcıdaki koda bakmak gerekiyor.',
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
      text: 'Mesajı gönderirken sunucunun bana verdiği kimliği de geri yolluyormuşum. Sunucu hangi bağlantıdan mesaj aldığını zaten biliyordu. Yine de tarayıcının gönderdiği kimliği kullanmışım. Yanlış bir `id` gelseydi başkasının yazdığını kendi ekranımda sağ tarafta görebilirdim.',
    },

    { type: 'h2', text: 'Bir ay önce, Firebase' },
    {
      type: 'p',
      text: 'Bir ay önce yaptığım küçük bir Twitter kopyasında da benzer bir tercih var. Orada React ve Tailwind kullanmış, gönderileri doğrudan tarayıcıdan Firestore’a yazmıştım.',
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
      text: 'Gönderinin tarihini sunucudan almayı akıl etmişim. Yazarın adına gelince, uygulamayı benden başka kimse açmayacakmış gibi kendi adımı ve kullanıcı adımı yazıp bırakmışım.',
    },
    {
      type: 'p',
      text: 'Depoda o gün kullandığım Firestore kurallarını bulamadım. Dolayısıyla kimlerin gönderi yayımlayabildiğini bilmiyorum. Bu formu kim doldurursa doldursun, tarayıcının göndermeye çalıştığı isim belli.',
    },

    { type: 'h2', text: 'Beş yıl sonra, Karalama' },
    {
      type: 'p',
      text: 'Karalama’da bir oyuncu kelimeyi çiziyor, diğerleri sohbet kutusuna tahminlerini yazıyor. Diyelim ki cevap “güneş”. Çizen kişi, kelimeyi henüz bulamayan biri ve az önce doğru cevabı veren oyuncu aynı kutuya “güneş” yazarsa üçüne de ayrı davranmam gerekiyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'apps/server/src/socket/handlers.ts',
      text: `const msg = room.handleGuess(socket.id, trimmed);`,
    },
    {
      type: 'p',
      text: 'İlk sohbetle aradaki farkı en iyi bu satır anlatıyor. `trimmed` oyuncunun yazdığı metin. Yanındaki `socket.id` ise mesajı aldığım bağlantının kimliği. Odadaki oyuncuyu bu kimlikle buluyorum.',
    },
    {
      type: 'table',
      head: ['“Güneş” yazan kim?', 'Sunucu ne yapıyor?'],
      rows: [
        ['Çizen kişi', 'Tahmini işleme almıyor.'],
        ['Cevabı ilk kez bulan oyuncu', 'Puanı hesaplıyor. Odaya kimin bildiğini duyuruyor, kelimeyi gizli tutuyor.'],
        ['Daha önce bilen oyuncu', 'Mesajı yalnızca o turda cevabı bulmuş oyunculara gönderiyor.'],
      ],
    },
    {
      type: 'p',
      text: 'Bağlantı kimliği bana o anda hangi oyuncunun yazdığını söylüyor. Tarayıcıyı kapatıp yarın geri gelen kişinin aynı kişi olduğunu bu bilgiden çıkaramam. Oyun odasındaki bir tahminle, bir hesaba bağlı kalıcı bir gönderi arasındaki fark da burada.',
    },

    { type: 'h2', text: 'Firebase’de aynısı nasıl olurdu?' },
    {
      type: 'p',
      text: 'Bugün o gönderi formunu yeniden yazsam, kaydın üzerindeki yazar kimliğini oturum açan kullanıcının kimliğiyle karşılaştırırdım. Bu kontrolü Firestore’un yazma kurallarına eklerdim. Ekranda görünecek adı da kullanıcının profilinden alırdım.',
    },
    {
      type: 'p',
      text: 'Karalama’da ise doğru cevabı, oyuncuların okuyabildiği bir belgeye yazmak bütün oyunu bozar. Kelimeyi sunucuda tutar, tahminleri orada değerlendirir, ortak akışa yalnızca tur sırasında açıklanabilecek bilgileri yazardım.',
    },

    { type: 'h2', text: 'Bugün hangisini seçerdim?' },
    {
      type: 'p',
      text: 'Bir ekip listesini birkaç kişinin ekranında güncel tutmak istesem Firestore ile başlardım. Karalama için yine Socket.IO’yu seçerdim. Turun süresini, çizim sırasını ve puanları zaten sunucuda tutuyorum. Bir tahmin geldiğinde onu kimlerin okuyabileceğini de aynı yerde belirlemek işimi kolaylaştırıyor.',
    },
    {
      type: 'p',
      text: 'İlk sohbet uygulamamı düzeltmek içinse bu kadarına ihtiyacım yok. Tarayıcıdan yalnızca mesajı alıp yanına `socket.id` eklemem yeterli. Beş yıl sonra dönüp dolaşıp aynı altı satıra geldim.',
    },
  ],
}

export default post
