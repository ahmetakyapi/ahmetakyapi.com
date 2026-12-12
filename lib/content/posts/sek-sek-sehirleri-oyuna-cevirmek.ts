import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'sek-sek-sehirleri-oyuna-cevirmek',
  tag: 'Oyun',
  title: 'Sek-Sek’te Bir Şehir Nasıl Oyuna Dönüşür?',
  excerpt:
    'Gaziantep’te bir bakırcı tokmağının önünde beklemek bazen iyi bir sıçrayıştan daha değerlidir. Sek-Sek’in 105 şehrini tasarlarken ritim, mesafe ve oyuncuya tanıdığım birkaç salise üzerine öğrendiklerim.',
  date: '2026-12-13',
  project: 'sek-sek',
  content: [
    {
      type: 'lead',
      text: 'Gaziantep’te Bakırcılar Çarşısı’nın girişinde duruyorsun. Önünde dümdüz bir yol var. Biraz ileride, yolun üzerinde asılı duran tokmak titriyor. Yerdeki gölgesi kızarıyor. Elini sağ ok tuşundan çekiyorsun.',
    },
    {
      type: 'p',
      text: 'Bir platform oyununda en sevdiğim hareketlerden biri bu. Durmak. Ortada bir duvar yok, henüz canını da kaybetmedin. Birkaç küçük işareti okuyup beklemenin iyi bir fikir olduğuna kendin karar verdin.',
    },
    {
      type: 'p',
      text: 'Sek-Sek’te Gezgin’in yarım kalmış defterini tamamlamak için yola çıkıyorsun. İstanbul’dan Şırnak’a Türkiye’nin 81 ilini geziyor, Avrupa, Amerika ve Asya defterlerinde 24 şehre daha uğruyorsun. Her birine ayrı bir yüz çizmek işin bir kısmı. Asıl merak ettiğim, şehir değiştiğinde oyuncunun tuşlara basma biçiminin de değişip değişmeyeceğiydi.',
    },
    { type: 'h2', text: 'Çarşının saati' },
    {
      type: 'p',
      text: 'Gaziantep için bu sorunun cevabını bakırcıların tezgâhında buldum. Bir tokmağın ne kadar hızlı indiğini gözünde canlandır. Şimdi, ustanın onu bir sonraki vuruş için ne kadar ağır kaldırdığını düşün. Aynı mesafeyi iki yönde, iki ayrı hızda alıyor. Oyuncunun geçeceği boşluk tam orada açılıyor.',
    },
    {
      type: 'figure',
      src: '/projects/sek-sek/bakircilar.webp',
      video: '/projects/sek-sek/bakircilar.mp4',
      width: 480,
      height: 270,
      alt: 'Gaziantep bölümünde sırayla inip kalkan bakırcı tokmakları.',
      caption: 'Bakırcılar Çarşısı’nda önce yere bak. Gölgenin rengi, tokmağın hareketinden önce değişiyor.',
    },
    {
      type: 'p',
      text: 'Oyunun kodunda bir vuruş 3,11 saniye sürüyor. Bu sürenin yalnızca 0,16 saniyesi inişe ayrılmış. Tehlikeyi anlamak için tokmağın düşmesini beklersen işin zor. O yüzden önce 0,4 saniye boyunca titriyor. Aynı anda gölgenin kızarması da gözünü karakterinden ayırmadan uyarıyı fark etmeni sağlıyor.',
    },
    {
      type: 'p',
      text: 'Tokmağın yerden kalkması tam bir saniye sürüyor. Bir sonrakinin vuruşu ise çarşıda hangi noktaya yerleştirildiğine bağlı. İki tokmağın arasına geldiğinde ilkinden öğrendiğin ritmi kullanabiliyorsun ama ikincisini yine de gözünle takip etmen gerekiyor.',
    },
    { type: 'h2', text: 'Nevşehir’de yukarı, sonra yerin altına' },
    {
      type: 'p',
      text: 'Nevşehir’deki balonun sepetine atladığında balon yükseliyor. Sen inince yavaşça alçalıyor. Tepedeki peri bacasına yetişmek için sepetin içinde biraz daha kalman gerek. Birkaç ekran sonra Derinkuyu’ya geldiğinde yine bir taşın üzerinde bekliyorsun. Bu kez ayaklarının altındaki kapak çöküyor ve bir alt kata düşüyorsun.',
    },
    {
      type: 'p',
      text: 'İki yerde de aynı şeyi yaptın. Bir yüzeye bastın ve bekledin. Balonda yukarı çıkacağını, çatlamış bir taşın üzerindeyse aşağı ineceğini tahmin etmek için ekranda uzun bir açıklama okumaya ihtiyacın olmadı. Bir şehri tasarlarken en çok böyle anlar arıyorum.',
    },
    {
      type: 'figure',
      src: '/projects/sek-sek/parkurlar.webp',
      width: 1488,
      height: 648,
      alt: 'Konya, Nevşehir, Gaziantep, Edirne, Van ve Ankara’dan altı farklı oyun sahnesi.',
      caption: 'Konya’da dönen halkalar, Nevşehir’de yükselen balonlar, Gaziantep’te inen tokmaklar. Her birinin temposunu yeniden öğreniyorsun.',
    },
    { type: 'h2', text: 'Parmakla ekran arasındaki küçük anlaşma' },
    {
      type: 'p',
      text: 'Mardin’de iki damın arasında bir boşluk var. Koşup kenara geliyorsun. Zıplama tuşuna bastığın anda karakterin ayakları yerden birkaç piksel ayrılmış. Sana göre tam zamanında bastın. Oyun yalnızca o an ayağının altında taş olup olmadığına bakarsa aşağı düşersin.',
    },
    {
      type: 'p',
      text: 'Böyle anlarda oyuncunun niyetini hesaba katmak için iki küçük zaman aralığı kullanıyorum. İlki oyun tasarımında “coyote time” diye bilinen, çizgi film kahramanının uçurumdan çıktıktan sonra bir an havada asılı kaldığı o tanıdık boşluk. İkincisi aynı fikrin inişteki karşılığı.',
    },
    {
      type: 'compare',
      label: 'Normal oyunda zıplama payı',
      before: { label: 'Kenardan ayrıldıktan sonra', value: '120 ms' },
      after: { label: 'Yere basmadan önce', value: '160 ms' },
      note: 'İlkinde oyun geç kaldığın bir sıçrayışı kabul ediyor. İkincisinde biraz erken bastığın tuşu, ayakların yere değene kadar hatırlıyor.',
    },
    {
      type: 'p',
      text: 'Bu iki süreyi hissetmenin en iyi yolu aynı yolu bir de Af Yok modunda geçmek. Kenardan ayrıldıktan sonraki pay sıfırlanıyor. Erken basılan tuş ise yalnızca 20 milisaniye akılda kalıyor. Damlar aynı yerde. Yine de ilk boşluğa yaklaşırken parmağını tuşa daha erken götürüyorsun.',
    },
    { type: 'h2', text: 'Bir şehre ikinci kez uğramak' },
    {
      type: 'p',
      text: 'Parkuru en kısa sürede bitirmeye çalışırken bir sokağın ucunda duran insanı kolayca geçip gidebilirsin. Hikâye Gezisi’nde o insanlarla konuşabiliyorsun. Her şehirdeki üç hatırayı ararken de ana yoldan ayrılmak için bir sebebin oluyor.',
    },
    {
      type: 'figure',
      src: '/projects/sek-sek/yolcular.webp',
      width: 1904,
      height: 657,
      alt: 'Yolcular Uktun ve Memo ile şehirlerde karşılaştıkları insanların çizilmiş portreleri.',
      caption: 'Defterde yer açtığım yüzlerden bazıları. Uktun ve Memo’ya yol boyunca şehir sakinleri eşlik ediyor.',
    },
    {
      type: 'p',
      text: 'Bir şehre geri döndüğünde elinde artık iki ayrı tarif var. Biri haritadaki yol. Diğeri parmaklarında kalan, anlatması biraz daha zor olan tarif. Şu çatıya kadar koş. Balonun tepeye varmasını bekle. Çarşıya girince ilk tokmağın önünde bir an dur.',
    },
    {
      type: 'quote',
      text: 'Birinin Gaziantep’i hatırlamak için masaya parmağıyla o ritmi vurması hoşuma giderdi.',
    },
  ],
}

export default post
