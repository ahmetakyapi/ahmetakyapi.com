import type { BlogPost } from '../types'

export const post: BlogPost = {
  slug: 'sek-sek-sehirleri-oyuna-cevirmek',
  tag: 'Oyun',
  title: 'Sek-Sek’i Nasıl Geliştirdim?',
  excerpt:
    'Sek-Sek’in ilk iki platformunu dört satır metinle tanımladım. Bu haritanın nasıl oynanabilir bir bölüme dönüştüğünü, zıplamayı ve parkur testlerini oyunun kodu üzerinden anlatıyorum.',
  date: '2026-12-13',
  project: 'sek-sek',
  content: [
    {
      type: 'lead',
      text: 'Sek-Sek, tarayıcıda tek başına ya da bir arkadaşınla oynayabileceğin iki boyutlu bir platform oyunu. Oyunun fizik motorunu TypeScript ile yazdım. Çizim için Canvas, menüler ve karakter seçimi için React kullandım.',
    },
    {
      type: 'p',
      text: 'Oyunda 105 bölüm var. Her bölümde platformlar arasında zıplayarak, duvarlardan sekerek ve havada ileri atılarak meydana ulaşıyorsun. Bölümü bitirmek için meydandaki bekçiyi yenmen gerekiyor. Saldırılarını atlatıp yorulduğu anda üzerine zıplıyorsun.',
    },
    {
      type: 'p',
      text: 'Bölümü bitirmekle bütün hatıraları toplamak iki ayrı hedef. Her parkurda Gezgin’in defterine ekleyebileceğin üç hatıra var. İlkini oyunun başında, üst üste duran iki platformun en tepesine koydum. Süreye karşı yarışıyorsan hiç zıplamadan ikisinin de altından geçebiliyorsun.',
    },
    { type: 'h2', text: 'İlk bölümün haritası' },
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
      text: 'Bölümleri küçük parçalar hâlinde hazırlayıp yan yana ekliyorum. Her parça bir dizi metin satırından oluşuyor. Ekrandaki iki platformu ve hatırayı yerleştirmek için yazdığım satırlar bunlar.',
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
      text: 'Metindeki her karakter haritada 16 × 16 piksellik bir kareye karşılık geliyor. `C` harfi toplanacak hatırayı gösteriyor. Aradaki boşluklar da konumu belirliyor. Örneğin `C` harfini bir sütun sola alırsam hatıra platformun sol ucuna kayıyor.',
    },
    {
      type: 'p',
      text: 'Platformları `=` işaretiyle tanımladım. Karakter zıplarken bu platformların içinden geçebiliyor, aşağı inerken de üzerlerine basabiliyor. Aynı yere `#` koyarsam orası katı bir blok oluyor. Bu kez karakter alttan zıpladığında başını çarpıyor. Bu ayrımı bölümü yüklerken `World` sınıfında yapıyorum.',
    },
    {
      type: 'p',
      text: 'Parkurun sonuna da aynı yöntemle yeni bir parça ekliyorum. Aşağıdaki satırda `E` çıkışı, `@` meydan kapısını gösteriyor. Önce eski çıkışı kapıya çeviriyorum. Ardından meydanın, bekçinin ve yeni çıkışın bulunduğu haritayı satır satır sağ tarafa ekliyorum.',
    },
    {
      type: 'code',
      lang: 'ts',
      file: 'game/levels.ts',
      text: `l.map = l.map.map((r, y) => r.replace('E', '@') + fin[y])`,
    },
    { type: 'h2', text: 'Zıplama mekaniği' },
    {
      type: 'p',
      text: 'İlk platform yerden 32 piksel yüksekte. Oyun motorunda karakteri aynı noktadan iki kez zıplatıp ne kadar yükseldiğini ölçtüm. Tuşu 50 milisaniye sonra bıraktığımda yaklaşık 33 piksele, basılı tuttuğumda 51 piksele ulaştı.',
    },
    {
      type: 'p',
      text: 'İki denemede de başlangıç hızı aynı. Karakter yükselirken tuşu bırakırsam yerçekimini 1,9 katına çıkarıyorum. Karakter daha çabuk yavaşlıyor ve daha erken düşmeye başlıyor.',
    },
    {
      type: 'p',
      text: 'Zıplamaya yalnızca karakterin ayağı yere değerken izin verirsem, platformun kenarını bir piksel geçince tuş artık işe yaramaz. Oyuncuya kalkışta ve inişte biraz zaman tanımak için iki ayrı sayaç kullandım.',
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
      text: 'İlk sayaç karakterin kenarı biraz geçtikten sonra da zıplamasını sağlıyor. İkincisi inişte devreye giriyor. Örneğin yere inmeden 100 milisaniye önce tuşa bastıysan oyun komutu hatırlıyor. Karakter yere değer değmez tekrar zıplıyor.',
    },
    { type: 'h2', text: 'Oyun döngüsü' },
    {
      type: 'p',
      text: 'Oyun süresinin her saniyesini 120 eşit adıma bölüyorum. Her adımda karakterin hızını, konumunu ve çarpışmaları hesaplıyorum. Normal hızda, 60 Hz’lik bir ekranda iki kare arasında genellikle iki adım çalışıyor. 144 Hz’lik bir ekranda ise bazı karelerde tek adım için bile yeterli zaman geçmiyor.',
    },
    {
      type: 'p',
      text: 'Bu yüzden son çizimden beri geçen süreyi `acc` değişkeninde biriktiriyorum. En az bir fizik adımı çalışacaksa klavyeden, dokunmatik ekrandan veya oyun kolundan gelen komutları okuyorum. Kodda `STEP` bir adımın süresini, `inp` o anda okuduğum komutları tutuyor.',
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
      text: 'Sağa koşarken bir kez zıplarsam yön tuşunu basılı tuttuğum sürece karakter sağa gitmeli. Ama oyunun aynı tuş vuruşunu iki ayrı zıplama isteği olarak algılamaması gerekiyor. Bu yüzden ilk adımda `inp` kullanıyorum. Sonraki adımlarda `rest` yön bilgisini koruyor, zıplama ve atılma komutlarını sıfırlıyor.',
    },
    {
      type: 'p',
      text: 'Her adımdan önce `renderer.capture(w)` ile karakterin ve hareketli nesnelerin konumlarını saklıyorum. Çizim sırasında kalan süreye göre önceki ve son konum arasında bir nokta hesaplıyorum. Canvas üzerinde gördüğün hareket böyle oluşuyor.',
    },
    { type: 'h2', text: 'Parkur testleri' },
    {
      type: 'p',
      text: 'Zıplama hızındaki ufak bir değişiklik, başka bir bölümdeki hatırayı erişilmez hâle getirebilir. 105 bölümü her değişiklikten sonra tek tek oynamak yerine oyunun kendi fizik motoruyla çalışan bir test aracı yazdım.',
    },
    {
      type: 'p',
      text: 'Araç, karakteri farklı sürelerle koşturup zıplatıyor. Her inişte o noktadan nereye ulaşabileceğini hesaplıyor. İlk bölümde çalıştırdığımda çıkışa giden bir yol buldu. Üç hatıranın ve yedi kayıt bayrağının her birine ulaşabildiğini de doğruladı.',
    },
    {
      type: 'p',
      text: 'Bölümü baştan sona geçebilmek tek başına yeterli olmayabiliyor. Örneğin oyuncu bir kapıyı açan düğmeye basmadan kayıt bayrağına ulaşıp hemen ardından düşebilir. Bayraktan yeniden başladığında düğmeye geri dönemiyorsa orada takılıp kalır. Bu olasılığı da test etmek için oyuncunun bayrağa ulaştığı andaki anahtar ve düğme bilgilerini geri yükleyip çıkışa giden yolu bu kez bayraktan başlayarak arıyorum.',
    },
    {
      type: 'p',
      text: 'Bu testlerde düşmanları, ok tuzaklarını ve bölüm sonu bekçisini kapatıyorum. Böylece hatıraya ulaşmak için gereken atlayışın mümkün olduğunu kontrol edebiliyorum. O atlayışı bir saldırıdan kaçarken yapmanın ne kadar zor olduğunu ise bölümü oynayarak değerlendiriyorum.',
    },
  ],
}

export default post
