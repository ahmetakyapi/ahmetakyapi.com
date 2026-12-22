---
name: gorsel-yenile
description: Projelerin ekran görüntülerini canlı siteden yeniden çeker, küçük kopyaları ve paylaşım kartını üretir. "Görselleri yenile", "ekran görüntüsü eskimiş", "yeni proje görseli" dendiğinde kullan.
---

# Proje Görsellerini Yenile

Ölçüler ve dosya düzeni `CLAUDE.md` → İçerik nerede. Buradakiler çekim sırasında
öğrenilenler (22 Aralık 2026).

## Çekim

- Playwright, `deviceScaleFactor: 2`, `locale: 'tr-TR'`,
  `timezoneId: 'Europe/Istanbul'`. Masaüstü 1080×675, telefon 390×844.
- **Siteler sırayla ve birer kez ziyaret edilir.** Bulut oturumundaki otomatik
  tarayıcıya Vercel güvenlik sayfası (403) gösterebiliyor; tek ve yavaş girince
  de oluyor (derinay). Site ayarında sorun aranmaz, korumayı atlatmaya
  çalışılmaz: projenin deposu yerelde açılır, çekim oradan yapılır.
- 403 yalnız JavaScript dosyalarına da gelebilir. O zaman sayfa boş ya da "bir
  şeyler ters gitti" ekranıyla çekilir (keskealsaydim); canlıda arıza sanma.
- **Önce karşılaştır.** Mevcut görselle yeni çekimi yan yana koy. Site
  değişmediyse eskisi kalır, geç yüklenen yeni çekim çoğu zaman daha boştur.
- Temayı düğmeye basarak değil, sayfa açılmadan önce kayıttan seç. Düğme geç
  yanıt verince açık ekran "koyu" diye kaydediliyor.
- Koyu ya da boş kare, yarım kalmış animasyon olabilir. Kaydırdıktan sonra 3 sn bekle.

| Proje | Tema | Giriş perdesini atla (`sessionStorage` = "1") |
| --- | --- | --- |
| acilis-zili | çerez `az-theme` | `az-ink` |
| ahmetakyapi-com | çerez `theme` | |
| digynotes | `dn_theme` | `dn_intro_seen` |
| mimio | `mimio-theme` | `mimio-intro-seen` |
| onepiece-hub | `onepiece-theme` | `onepiece-intro-seen` |
| elevenforge | `ef.tweaks` = `{"theme":"light"}` | |
| keskealsaydim | `yoa-theme` = `{"state":{"theme":"light"}}` | `ka-intro-seen` |
| harfiyen, derinay | `theme` | `harfiyen:intro`, `derinay:intro` |

Canlı siteden çekilmeyenler: **derinay** ana sayfası yerelde `next dev` ile
(`AUTH_SECRET` için rastgele bir değer yeter), **sek-sek** yerelde `next start` ve deposundaki
`scripts/preview.cjs` ile (oyun tuvali ancak öyle görünüyor), **dev-starter**
yerel Storybook'tan (`cover--overview`, `demo-app--dashboard`,
`globals=theme:dark`), **nimbstia** deposundaki `assets/` görsellerinden.

## Yerine Koyma

1. **Her görsele gözle bak.** Tema doğru mu, içerik dolu mu, kişisel veri var mı?
2. WebP q80 ile `public/projects/<slug>/`, koyu masaüstünden
   `assets/project-og/<slug>.jpg` (1050 geniş, JPEG q78).
3. Ölçü değiştiyse `lib/content/project-shots.ts`. İkinci ekranın konusu
   değiştiyse `app/(site)/projeler/[slug]/page.tsx` → `SECOND_SCREENS`.
4. `npm run shots`, sonra `npm run build` (prebuild kopyaları denetler).
5. `desktop-2-light` bir yazının görseli de olabilir:
   `grep -rn "projects/<slug>" lib/content/posts`.
