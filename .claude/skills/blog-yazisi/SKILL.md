---
name: blog-yazisi
description: ahmetakyapi.com için Türkçe blog yazısı yazar ya da var olanı editöryel olarak elden geçirir. Konu seçimi, kanıt toplama, insan sesi ve yayın denetimi. "Blog yazısı yaz", "yazıyı düzelt", "yeni yazı", "bu projeyi anlat" dendiğinde kullan.
---

# Blog Yazısı

Hedef: okuyan geliştirici yazıyı bitirsin ve ertesi gün birine anlatabilsin.
Doğru, temiz ama kimsenin hatırlamadığı metin başarısızdır. 13 Aralık 2026
turunda tam bu oldu: yazılardan hatalar ayıklanırken yaşanan olaylar ve
kararsızlıklar da silindi, 22 Aralık'ta hepsi yeniden yazıldı.

## 1. Konu

Bir konu şu üç sorunun üçüne de evet diyorsa yazılır:

1. **Türkçede az mı?** WebSearch ile iki üç Türkçe sorgu dene. Sonuçlar resmi
   belge çevirisi, akademik makale ya da ilgisiz sayfaysa konu boş demektir.
   "X nedir", "X kurulumu", "X ile Y yapımı" yazılmaz, onlardan çok var.
2. **Bizde kanıtı var mı?** Kendi kodumuzdan bir hata, ölçüm, deney ya da geri
   alınmış bir karar. Yoksa yazı başkasının belgesinin özeti olur.
3. **Bir cümlede şaşırtıyor mu?** "Zıplama hızını üçte birine indirdim, bot
   bölümü yine bitirdi." Böyle bir cümle çıkmıyorsa konu henüz olmamış.

Elinde olay yoksa ama konu iyiyse bir deney yap ve sonucunu yaz.

## 2. Kanıt

Yazmadan önce projenin deposunu ve git geçmişini oku:

```bash
git log --format='%h %ad %s' --date=short -i --grep='fix\|düzelt\|geri al'
git show <commit> -s --format=%B
```

- Her tarih, sayı ve kod parçası kaynağında bugün de doğru mu, tek tek bak.
- Kod parçası depodan kopyalanır. Kısalttıysan `// ...` koy.
- Ahmet'in ağzından duygu, konuşma ya da olay **uydurulmaz**. Commit'te yoksa
  yazıda da yok. Bilmediğin yeri sor ya da cümleyi genel kur ("bu hatayı
  oyuncunun becerisine yormak mümkün").
- Sabitin adı kanıt değildir, kullanıldığı yere bak (`DRAW_RATE_LIMIT_MS` tanımlıydı
  ama hiçbir yer okumuyordu). README'deki sayı da eskimiş olabilir.
- Bittiğinde yazıyı yazmamış bir ajana her cümleyi kaynakla karşılaştırt. 22
  Aralık'ta temiz sanılan 13 yazıda bu okuma altmışa yakın düzeltme çıkardı.
- Ölçtüğün şeyin sınırını da yaz: tek koşu mu, arama bütçesi mi bitti, hangi gün.

## 3. Kurgu

- **İlk paragraf olayın kendisi.** Projenin tanıtımı ikinci paragrafa kalır.
  Kötü: "Karalama, arkadaşlarımla oynamak için geliştirdiğim bir oyun."
  İyi: "'İSTANBUL' kelimesini küçük harfe çevirince dokuz harfli bir kelime
  elde ediyorsun."
- Okur önce neyin ters gittiğini, sonra neden ters gittiğini öğrenir. Çözümü
  en başta verme ama saklayıp da bekletme.
- Her kararın bir bedeli var, onu da yaz: neyi göze aldın, neyi kaybettin.
- En az bir yerde emin olmadığın ya da hala bozuk olan bir şeyi açıkça söyle.
- Araç listesi ve "sitede neler var" bölümü yazının ilk yarısına girmez. Hiç
  gerekmiyorsa hiç girmez.
- Bitiş özet ya da ders değildir. Son somut ayrıntıda dur.

## 4. Ses

Bir arkadaşına anlatır gibi: "ben" ve "sen", geçmiş zaman, kısa ve uzun
cümleler karışık. Gündelik kelime varken yazı dilini seçme.

Şunlar yazıyı makine metnine çevirir:

- "Bu yazıda … ele alacağım", "günümüzde", "-maktadır", "bu sayede" ve
  "böylece" zinciri, üçlü sıfat.
- Her paragrafın "X yapıyorum. Böylece Y oluyor." diye gitmesi. 13 Aralık
  metinlerindeki asıl düzlük buydu.
- "X değil, Y" kalıbının yazıda ikiden fazla geçmesi.
- Kopuk kısa cümlelerle vurgu: "Fiyatlar doğruydu. Yüzdeler doğruydu. Yalnızca
  gün yanlıştı." Bağlaç kullan: ama, çünkü, o yüzden, yani, bir de. 22 Aralık
  metinleri bu yüzden hala yapay duruyordu, 23 Aralık'ta hepsi düzeltildi.
- İki nokta üst üsteyle sürpriz ("Sebebi şuydu: …") ve paragrafı vurucu bir
  cümleyle kapatmak. Bilgi bittiyse paragraf da biter.
- Eşyaya rol yazmak ("fiyat kaç saniye yaşar", "kapağı kim uçuruyor").
- Her bölümün sonuna özlü söz. Yazı başına en çok bir `quote`.
- Kendi sorduğuna hemen cevap veren paragraf ("Peki neden? Çünkü…").

Yazım: şapka yok, uzun tire yok, ondalık virgül, başlıklar Title Case ve
noktasız. Terimler bizim konuştuğumuz gibi: deploy, commit, hook, buton.

**Sesli okuma testi:** her bölümden bir paragrafı sesli oku. Birine böyle
anlatmazsan yeniden yaz.

## 5. Dosya

- `lib/content/posts/<slug>.ts`, bloklar `lib/content/types.ts`'te. Yeni yazı
  `posts/index.ts`'e eklenir; `project` alanı proje kaydına bağlar.
- Başlık yazının olayını söyler, 60 karakter civarı. "X'i Nasıl Geliştirdim?"
  kalıbı kullanılmaz.
- Var olan yazıda `slug`, `date` ve eski `h2` `id`leri korunur (paylaşılmış
  bağlantılar), `updated` bugünün tarihi olur.
- Görsel, tablo ya da kod bir şeyi cümleden daha iyi anlatıyorsa girer. Yazı
  içi görsel `public/projects/<proje>/` altında durur.
- Sayı karşılaştırması tabloya yazılmaz: sıfırdan başlayan `bars`, dar
  aralıktaki yüzdeler için `range`, günün akışı için `timeline`. Sırası olmayan
  maddeler `features` (çizim ya da harfle), `steps` yalnız gerçekten sıralı
  işler için. Yazıya özel çizim `art` (components/blog/PostViz.tsx). `table`
  kısa hücreli, metin ağırlıklı karşılaştırmaya kalır (23 Aralık 2026).
- Numara 1, 2, 3 diye yazılır, 01, 02 değil.

## 6. Bitti Demeden

- [ ] İlk iki cümlede bir olay, sayı ya da çelişki var
- [ ] Her sayı ve tarih kaynağından doğrulandı
- [ ] Bir bedel ve bir açık uç yazıldı
- [ ] Uydurulmuş duygu ya da konuşma yok
- [ ] `grep -nE '[âîû—–]'` boş (işlevsel örnek hariç)
- [ ] `npm run typecheck`, `npm run lint`, `npm run build` temiz
- [ ] Sayfa telefonda ve masaüstünde, iki temada açılıp bakıldı
- [ ] Yazıyı okuyan biri bir cümleyle ne anlatır? Cevap başlığa benziyor
