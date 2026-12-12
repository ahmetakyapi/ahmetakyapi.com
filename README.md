# Ahmet Akyapı

[Portfolyo](https://www.ahmetakyapi.com/) · [Projeler](https://www.ahmetakyapi.com/projeler) · [Yazılar](https://www.ahmetakyapi.com/blog) · [RSS](https://www.ahmetakyapi.com/rss.xml)

Kendi ürünlerimi geliştirirken aldığım kararları burada anlatıyorum. Bir borsa takviminde günün hangi saatte başladığı, bir oyunda zıplama tuşunun ne kadar erken kabul edildiği gibi küçük ayrıntılarla ilgileniyorum.

## Öne çıkan projeler

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="https://www.ahmetakyapi.com/projeler/acilis-zili"><img src="public/projects/acilis-zili/desktop-light.w640.webp" width="100%" alt="Açılış Zili piyasa ekranı"></a>
      <h3><a href="https://www.ahmetakyapi.com/projeler/acilis-zili">Açılış Zili</a></h3>
      ABD piyasalarını Türkiye saatiyle takip etmek için bilanço takvimi, şirket sayfaları ve günlük bülten.
    </td>
    <td width="33%" valign="top">
      <a href="https://www.ahmetakyapi.com/projeler/digynotes"><img src="public/projects/digynotes/desktop-light.w640.webp" width="100%" alt="DigyNotes kişisel arşivi"></a>
      <h3><a href="https://www.ahmetakyapi.com/projeler/digynotes">DigyNotes</a></h3>
      Filmlerden, kitaplardan, oyunlardan ve yolculuklardan aklında kalanları saklayabileceğin kişisel bir defter.
    </td>
    <td width="33%" valign="top">
      <a href="https://www.ahmetakyapi.com/projeler/sek-sek"><img src="public/projects/sek-sek/desktop-light.w640.webp" width="100%" alt="Sek-Sek başlık ekranı"></a>
      <h3><a href="https://www.ahmetakyapi.com/projeler/sek-sek">Sek-Sek</a></h3>
      İstanbul’dan Semerkant’a 105 şehirde geçen bir platform oyunu. Gezgin’in yol defterinde 315 hatıraya yer var.
    </td>
  </tr>
</table>

[**Sek-Sek’te Bir Şehir Nasıl Oyuna Dönüşür?**](https://www.ahmetakyapi.com/blog/sek-sek-sehirleri-oyuna-cevirmek)

Gaziantep’te bakırcı tokmağı inmeden önce neden titriyor? Nevşehir’de aynı yerde beklemek seni bazen gökyüzüne, bazen yerin altına nasıl götürüyor? Oyunun içinden görüntülerle bölüm tasarımı ve hareket üzerine bir yazı.

## Siteyi gezmek

- Bir projeyi veya yazıyı aramak için **⌘ K**, **Ctrl K** ya da **/** tuşuna bas. Sonuçlar arasında oklarla gezip **Enter** ile seçim yapabilirsin.
- **G** tuşundan sonra **H** ana sayfayı, **P** projeleri, **B** yazıları açar.
- Proje ve yazı arşivinde yaptığın seçimler adrese yansır. [Oyunları](https://www.ahmetakyapi.com/projeler?kategori=oyun) veya [TypeScript projelerini](https://www.ahmetakyapi.com/projeler?ara=TypeScript) tek bağlantıyla paylaşabilirsin.
- Yazının içindekiler bölümünden ara başlıklara geçebilir, aynı sekmede arşive döndüğünde kaldığın bölümden devam edebilirsin.

## Yerel geliştirme

Site Next.js 16 App Router, React 19, TypeScript ve Tailwind CSS 4 ile hazırlandı. Node.js 20.9 veya üzeri ve npm yeterli.

```sh
npm ci
npm run dev
```

### İçerik düzeni

| İçerik | Kaynak |
| --- | --- |
| Ana sayfa, biyografi, deneyim ve seçki | `lib/site-content.ts` |
| Proje bilgileri ve sıralama | `lib/content/projects.ts`, `lib/project-order.ts` |
| Yazılar ve yayın sırası | `lib/content/posts/`, `lib/content/posts/index.ts` |
| Metin, tablo, kod, görsel ve video blokları | `lib/content/types.ts`, `components/blog/PostBody.tsx` |
| Ekran görüntüleri ve gerçek ölçüleri | `public/projects/`, `lib/content/project-shots.ts` |
| Sosyal paylaşım kartlarının kapakları | `assets/project-og/` |

Bir projeyi öne çıkarmak için proje kaydını, sırasını ve ana sayfa özetini birlikte güncelle. Bir yazıdaki `project` alanı ilgili projenin adres adını, projedeki `postSlug` ise önerilen yazının adres adını taşır. Yazılar tarihe göre sıralanır. Ana sayfa, blog ve RSS aynı sırayı kullanır.

Görselleri özgün en boy oranında sakla. Yatay telefon görüntüsü de desteklenir. Bir ekranı yenilediğinde envanterdeki ölçüleri ve gerekiyorsa paylaşım kapağını güncelle. Ardından `npm run shots` ile küçük WebP dosyalarını üret.

### Yayın öncesi kontroller

```sh
npm run typecheck
npm run lint
npm run build
```

Derleme, ekran görüntülerinin küçük kopyalarını ve dosya özetlerini de doğrular. Üretim çıktısında proje ve yazı sayfaları, sosyal paylaşım kartları, site haritası ve RSS akışı bulunur.
