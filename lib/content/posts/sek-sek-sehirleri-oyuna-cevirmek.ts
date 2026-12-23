import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'sek-sek-sehirleri-oyuna-cevirmek',
  tag: 'Oyun',
  title: 'Dört Satır Metinden Bir Platform Oyunu',
  excerpt:
    'Sek-Sek’in haritaları düz metin dosyalarında duruyor. Bu metnin nasıl bölüme dönüştüğünü, zıplamayı nasıl ayarladığımı ve 146 şehri nasıl test ettiğimi anlattım.',
  date: '2026-12-13',
  updated: '2026-12-23',
  project: 'sek-sek',
  content: [
    {
      type: 'lead',
      text: 'Sek-Sek’in ilk iki platformu bilgisayarımda dört satır metinden ibaret. Birkaç eşittir işareti ve bir C harfi var. C’yi bir sütun sola aldığımda oyundaki hatıra da platformun kenarına kayıyor.',
    },
    {
      type: 'p',
      text: 'Oyun tarayıcıda açılıyor, tek başına ya da aynı ekranda iki kişi oynanıyor. Bugün Türkiye’nin 81 iliyle birlikte Avrupa, Amerika ve Asya’dan toplam 146 şehir var. Platformdan platforma zıplayıp duvarlardan sekerek şehrin meydanına ulaşıyorsun, orada da seni bir bekçi karşılıyor.',
    },

    { type: 'h2', text: 'Haritayı Harflerle Çizmek', id: 'ilk-bolumun-haritasi' },
    {
      type: 'figure',
      src: '/projects/sek-sek/desktop-2-light.w1280.webp',
      width: 1280,
      height: 720,
      alt: 'İlk bölümde karakterin sağında iki ahşap platform ve üstteki platformun üzerinde bir hatıra var.',
      caption: 'Alttaki platform beş, üstteki üç kare genişliğinde. İlk hatıra üstteki platformun ortasında.',
    },
    {
      type: 'p',
      text: 'Bu ekrandaki iki platform ve hatıra, dosyada şöyle duruyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'game/levels.ts',
      text: `'                   C        ',
'                  ===       ',
'                            ',
'              =====         ',`,
    },
    {
      type: 'p',
      text: 'Her karakter 16 × 16 piksellik bir kare. `C` hatıra, `=` ise altından geçip üstüne basabildiğin ince platform. Aynı yere `#` yazarsan katı bir blok oluyor ve alttan zıplayan karakter başını çarpıyor.',
    },
    {
      type: 'p',
      text: 'Haritanın metin olması günlük işte çok işe yarıyor. İki sürüm arasında hangi taşın yer değiştirdiğini Git’te gözle görebiliyorum. İki harita parçasını yan yana getirmek için de satırları uç uca eklemem yetiyor.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'game/levels.ts',
      text: `l.map = l.map.map((r, y) => r.replace('E', '@') + fin[y])`,
    },
    {
      type: 'p',
      text: 'Eski çıkış (`E`) meydan kapısına (`@`) dönüyor, meydanın haritası sağına ekleniyor.',
    },
    {
      type: 'p',
      text: 'Oyunda artık bir bölüm düzenleyicisi de var, oradan kendi haritanı fareyle çizebiliyorsun. Kaydettiği şey yine aynı harfler.',
    },

    { type: 'h2', text: 'Aynı Tuş, İki Farklı Zıplama', id: 'ziplama-mekanigi' },
    {
      type: 'p',
      text: 'Tuşa kısa dokunursan karakter 33 piksel yükseliyor, basılı tutarsan 51. İkisinde de yerden aynı hızla kalkıyor. Yükselirken tuşu bırakırsan yerçekimini 1,9 katına çıkarıyorum, o yüzden daha erken düşüyor. İlk platform yerden 32 piksel yüksekte, yani kısa dokunuş oraya ucu ucuna yetiyor.',
    },
    {
      type: 'p',
      text: 'Bir de oyuncunun lehine iki küçük hile var. Fark etmemen gerekiyor ama olmasa eksikliğini hissedersin.',
    },
    {
      type: 'stats',
      label: 'Normal oyunda zıplama süreleri',
      items: [
        { value: '120 ms', note: 'Kenarı geçtikten sonra zıplamak için kalan süre' },
        { value: '160 ms', note: 'Erken verilen zıplama komutunun geçerli olduğu süre' },
      ],
    },
    {
      type: 'p',
      text: 'Platformun kenarını geçtikten sonra 120 milisaniye boyunca hala yerdeymişsin gibi zıplayabiliyorsun. Yere inmeden 160 milisaniye önce bastıysan da oyun bunu aklında tutup iner inmez zıplatıyor. İkisini de kapatsam fizik daha doğru olurdu ama oyuncu “bastım, zıplamadı” derdi.',
    },

    { type: 'h2', text: '144 Hz Ekranda Aynı Oyun', id: 'oyun-dongusu' },
    {
      type: 'p',
      text: 'Fiziği ekranın hızına bağlasaydım 144 Hz ekranı olan daha hızlı koşardı. Bu yüzden oyunun her saniyesini 120 eşit adıma bölüyorum. Geçen süre `acc` içinde birikiyor, ben de yettiği kadar adım atıyorum.',
    },
    {
      type: 'code',
      lang: 'tsx',
      file: 'components/Game.tsx',
      text: `const rest = { ...inp, jumpPressed: false, dashPressed: false }
let first = true
while (acc >= STEP) {
  renderer.capture(w)
  w.step(STEP, first ? inp : rest)
  first = false
  acc -= STEP
}`,
    },
    {
      type: 'p',
      text: 'Buradaki `first ? inp : rest` kısmı kolay atlanacak bir ayrıntı. 60 Hz ekranda bir karede iki adım çalışıyor ve aynı tuş basışını iki adıma da versem oyun bunu iki zıplama sanardı. O yüzden zıplama ve atılma komutunu yalnızca ilk adım alıyor, sonrakilere yön gibi basılı tutulan tuşlar gidiyor.',
    },
    {
      type: 'p',
      text: 'Adımlarla kareler tam denk gelmediği için karakteri ekranda son iki adımın arasında bir yere çiziyorum. Böyle yapınca hareket daha akıcı görünüyor.',
    },

    { type: 'h2', text: '146 Şehri Kim Oynuyor?', id: 'parkur-testleri' },
    {
      type: 'p',
      text: 'Zıplama hızını biraz değiştirsem başka bir şehirde bir hatıra erişilmez hale gelebilir. Her değişiklikten sonra 146 şehri baştan sona oynamam da mümkün değil.',
    },
    {
      type: 'p',
      text: 'Bunu benim yerime bir bot yapıyor. Oyunun kendi fizik motorunu kullanarak çıkışa, her hatıraya ve her kayıt bayrağına giden bir yol arıyor. Yalnızca oraya ulaşmanın mümkün olup olmadığına baktığı için düşman, ok ve bekçi kapalı oluyor. Bölümün eğlenceli olup olmadığına karar vermek hala bana kalıyor.',
    },
    {
      type: 'p',
      text: 'Botun nasıl çalıştığını ve bir denemede beni nasıl yanılttığını “Oyunun Bitirilebildiğini Bir Bota Kanıtlatmak” yazısında anlattım.',
    },
  ],
}

export default post
