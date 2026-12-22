import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'sek-sek-sehirleri-oyuna-cevirmek',
  tag: 'Oyun',
  title: 'Dört Satır Metinden Bir Platform Oyunu',
  excerpt:
    'Sek-Sek’in haritaları düz metin, fizik motoru saniyede 120 adım çalışıyor. Zıplamanın neden adil hissettirdiğini ve 146 şehrin nasıl oynanır kaldığını anlattım.',
  date: '2026-12-13',
  updated: '2026-12-22',
  project: 'sek-sek',
  content: [
    {
      type: 'lead',
      text: 'Sek-Sek’in ilk iki platformu bilgisayarımda dört satır metin. Birkaç eşittir işareti ve bir C harfi. C’yi bir sütun sola alırsan oyundaki hatıra platformun kenarına kayıyor.',
    },
    {
      type: 'p',
      text: 'Oyun tarayıcıda açılıyor, tek başına ya da aynı ekranda iki kişi oynanıyor. Bugün 146 şehir var: Türkiye’nin 81 ili, yanında Avrupa, Amerika ve Asya defterleri. Platformdan platforma zıplayıp duvarlardan sekerek meydana ulaşıyorsun, orada bekçi seni bekliyor.',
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
      text: 'Her karakter 16 × 16 piksellik bir kare. `C` hatıra, `=` altından geçip üstüne basabildiğin ince platform. Aynı yere `#` yazarsan katı bir blok oluyor ve alttan zıplayan karakter başını çarpıyor. Tek karakterlik fark, bölümün nasıl oynandığını değiştiriyor.',
    },
    {
      type: 'p',
      text: 'Haritanın metin olması günlük işte çok işe yarıyor. İki sürüm arasında hangi taşın oynadığını Git’te gözle görebiliyorum. Parçaları yan yana eklemek de satırları uç uca yapıştırmak demek.',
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
      text: 'Tuşa kısa dokunursan karakter 33 piksel yükseliyor, basılı tutarsan 51. İkisinde de yerden kalkış hızı aynı. Fark havada çıkıyor: yükselirken tuşu bırakırsan yerçekimini 1,9 katına çıkarıyorum, karakter erken düşüyor. İlk platform yerden 32 piksel yüksekte. Yani kısa dokunuş oraya ucu ucuna yetiyor.',
    },
    {
      type: 'p',
      text: 'Bir de oyuncunun hiç fark etmemesi gereken iki yalan var.',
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
      text: 'Platformun kenarını geçtikten sonra 120 milisaniye boyunca hala yerdeymişsin gibi zıplayabiliyorsun. Yere inmeden 160 milisaniye önce bastıysan da oyun komutu aklında tutup iner inmez uyguluyor. İkisini de kapatırsan fizik daha doğru olur ama oyuncu “bastım, zıplamadı” der. Haklı da olur, çünkü bastı.',
    },

    { type: 'h2', text: '144 Hz Ekranda Aynı Oyun', id: 'oyun-dongusu' },
    {
      type: 'p',
      text: 'Fiziği ekranın hızına bağlasaydım 144 Hz ekranı olan daha hızlı koşardı. Bu yüzden oyunun her saniyesini 120 eşit adıma bölüyorum. Geçen süreyi `acc` içinde biriktirip yettiği kadar adım atıyorum.',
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
      text: 'Döngünün içindeki `first ? inp : rest` satırına dikkat et. 60 Hz ekranda bir karede iki adım çalışıyor. Aynı tuş basışını iki adıma da versem oyun bunu iki zıplama sanırdı. İlk adım komutun tamamını alıyor. Sonrakiler yalnızca yönü.',
    },
    {
      type: 'p',
      text: 'Adımlarla kareler tam denk gelmediği için ekrandaki konum, son iki adımın arasında bir yer. Akıcı görünmesi bundan.',
    },

    { type: 'h2', text: '146 Şehri Kim Oynuyor?', id: 'parkur-testleri' },
    {
      type: 'p',
      text: 'Zıplama hızını biraz değiştirsem başka bir şehirde bir hatıra erişilmez hale gelebilir. Her değişiklikten sonra 146 şehri baştan sona oynayamam.',
    },
    {
      type: 'p',
      text: 'Bunu benim yerime bir bot yapıyor. Oyunun kendi fizik motorunu kullanarak çıkışı, her hatırayı ve her kayıt bayrağını arıyor. Düşman, ok ve bekçi kapalı, çünkü bot “buraya ulaşmak mümkün mü” sorusuna bakıyor. “Eğlenceli mi” sorusu hala bende.',
    },
    {
      type: 'p',
      text: 'Botun nasıl çalıştığını ve bir keresinde bana ne kadar yanıltıcı bir “evet” dediğini “Oyunun Bitirilebildiğini Bir Bota Kanıtlatmak” yazısında anlattım.',
    },
  ],
}

export default post
