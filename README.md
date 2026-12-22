# Ahmet Akyapı

[Portfolyo](https://www.ahmetakyapi.com/) · [Projeler](https://www.ahmetakyapi.com/projeler) · [Yazılar](https://www.ahmetakyapi.com/blog) · [RSS](https://www.ahmetakyapi.com/rss.xml)

Geliştirdiğim web uygulamalarını, oyunları ve açık kaynak araçlarını [kişisel sitemde](https://www.ahmetakyapi.com/) paylaşıyorum. Blogda bu projeleri nasıl tasarladığımı ve yazdığımı kaynak kodundan örneklerle anlatıyorum.

## Öne Çıkan Projeler

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="https://www.ahmetakyapi.com/projeler/acilis-zili"><img src="public/projects/acilis-zili/desktop-light.w640.webp" width="100%" alt="Açılış Zili piyasa ekranı"></a>
      <h3><a href="https://www.ahmetakyapi.com/projeler/acilis-zili">Açılış Zili</a></h3>
      ABD piyasalarını Türkiye saatiyle takip etmek için bilanço takvimi, şirket sayfaları ve günlük bülten.
    </td>
    <td width="33%" valign="top">
      <a href="https://www.ahmetakyapi.com/projeler/sek-sek"><img src="public/projects/sek-sek/desktop-light.w640.webp" width="100%" alt="Sek-Sek başlık ekranı"></a>
      <h3><a href="https://www.ahmetakyapi.com/projeler/sek-sek">Sek-Sek</a></h3>
      Tek başına veya aynı ekranda iki kişi oynanabilen 146 şehirlik bir platform oyunu. Fizik motoru TypeScript, çizim Canvas.
    </td>
    <td width="33%" valign="top">
      <a href="https://www.ahmetakyapi.com/projeler/digynotes"><img src="public/projects/digynotes/desktop-light.w640.webp" width="100%" alt="DigyNotes kişisel arşivi"></a>
      <h3><a href="https://www.ahmetakyapi.com/projeler/digynotes">DigyNotes</a></h3>
      Filmlerden, kitaplardan, oyunlardan ve yolculuklardan aklında kalanları saklayabileceğin kişisel bir defter.
    </td>
  </tr>
</table>

## Son Yazılar

- [**Oyunun Bitirilebildiğini Bir Bota Kanıtlatmak**](https://www.ahmetakyapi.com/blog/oyunu-bitiren-bot): Zıplama hızını neredeyse üçte birine indirdim, bot bölümü yine bitirdi. Bu cevabın neden yanıltıcı olduğunu anlattım.
- [**Yapay Zekaya Yazı Kuralı Eklemek Neden İşe Yaramadı?**](https://www.ahmetakyapi.com/blog/yapay-zekaya-yazmayi-olcerek-ogretmek): Sekiz örnekli küçük bir sınavla neyi yanlış ölçtüğüm.
- [**Spoiler Koruması Dört Ay Boyunca Yarım Çalışmış**](https://www.ahmetakyapi.com/blog/spoiler-vermeyen-wiki): Bir React hook’unun 37 ayrı kopyası.

## Günlük Araçlar

- [Nimbstia](https://www.ahmetakyapi.com/projeler/nimbstia) ile Mac’te pano geçmişinde arama yapabilir, ekran kaydı alabilir ve uygulama pencerelerini klavye kısayollarıyla düzenleyebilirsin.
- [Ehliyet Kampı](https://www.ahmetakyapi.com/projeler/ehliyet-kampi) ile çıkmış sorulardan oluşan denemeleri çözebilir, yanlış yaptığın konulara tekrar çalışabilirsin.

## Siteyi Gezmek

- Bir projeyi veya yazıyı aramak için **⌘ K**, **Ctrl K** ya da **/** tuşuna bas. Sonuçlar arasında oklarla gezip **Enter** ile seçim yapabilirsin.
- **G** tuşundan sonra **H** ana sayfayı, **P** projeleri, **B** yazıları açar.
- Proje ve yazı arşivinde yaptığın seçimler adrese yansır. [Oyunları](https://www.ahmetakyapi.com/projeler?kategori=oyun) veya [TypeScript projelerini](https://www.ahmetakyapi.com/projeler?ara=TypeScript) tek bağlantıyla paylaşabilirsin.
- Yazının içindekiler bölümünden ara başlıklara geçebilir, aynı sekmede arşive döndüğünde kaldığın bölümden devam edebilirsin.

## Yerel Geliştirme

Site Next.js 16 App Router, React 19, TypeScript ve Tailwind CSS 4 ile hazırlandı. Node.js 20.9 veya üzeri ve npm yeterli.

```sh
npm ci
npm run dev
```

### İçerik Düzeni

| İçerik | Kaynak |
| --- | --- |
| Ana sayfa, biyografi, deneyim ve seçki | `lib/site-content.ts` |
| Proje bilgileri ve sıralama | `lib/content/projects.ts`, `lib/project-order.ts` |
| Yazılar ve yayın sırası | `lib/content/posts/`, `lib/content/posts/index.ts` |
| Metin, tablo, kod, görsel ve video blokları | `lib/content/types.ts`, `components/blog/PostBody.tsx` |
| Ekran görüntüleri ve gerçek ölçüleri | `public/projects/`, `lib/content/project-shots.ts` |
| Sosyal paylaşım kartlarının kapakları | `assets/project-og/` |

Bir projeyi öne çıkarmak için proje kaydını, sırasını ve ana sayfa özetini birlikte güncelle. Bir yazıyı projeye bağlamak için `project` alanına projenin `slug` değerini yaz. Proje sayfasında önereceğin yazıyı `postSlug` ile seçebilirsin. Yazılar tarihe göre sıralanır. Ana sayfa, blog ve RSS aynı sırayı kullanır.

Görselleri özgün en boy oranında sakla. Galeride ikinci masaüstü görünümünün yanına bir telefon ekranı (dikey veya yatay) ya da üçüncü bir masaüstü görüntüsü ekleyebilirsin. Bir ekranı yenilediğinde envanterdeki ölçüleri ve gerekiyorsa paylaşım kapağını güncelle. Ardından `npm run shots` ile küçük WebP dosyalarını üret.

### Yayın Öncesi Kontroller

```sh
npm run typecheck
npm run lint
npm run build
```

Derleme, ekran görüntülerinin küçük kopyalarını ve dosya özetlerini de doğrular. Üretim çıktısında proje ve yazı sayfaları, sosyal paylaşım kartları, site haritası ve RSS akışı bulunur.
