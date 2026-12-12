'use client'

/**
 * Segment hata sınırı.
 *
 * `retry` (Next 16.3'te kararlı) segmenti sunucudan YENİDEN İSTER ve sonra
 * çizer; yalnızca `reset()` ağa çıkmaz ve sunucuda doğan hata aynı yükle
 * anında geri gelir.
 *
 * Bilerek yalın: hata sınırı HER sayfanın ilk yüküne giriyor. Button,
 * Link ve lucide ikonlarıyla ~4,7 KB (gzip) tutuyordu; düz öğe ve
 * sınıf dizeleriyle ~1 KB (yönlendirici zaten çerçevede).
 *
 * Bu sınır (site) kabuğunun ÜSTÜNDE: hata anında başlık, altbilgi ve
 * oradaki `<main>` yok, atlama bağlantısının hedefi burada. "Ana Sayfa"
 * BİLEREK `Link` değil, düz `<a>`: tam yükleme hatalı durumu temizler.
 * İstemci gezintisi (`router.push('/')`, `Link`) sınırı yalnız adres
 * değişince sıfırlıyor; hata zaten /'deyken buton hiçbir şey yapmıyordu.
 *
 * Hata MESAJI gösterilmez: sunucu hatası dosya yolu ya da yanıt
 * taşıyabilir. Kullanıcının iletebileceği tek şey `digest`.
 */
const PRIMARY =
  'inline-flex min-h-11 items-center justify-center rounded-button bg-cta px-4 text-sm font-semibold text-on-brand hover:brightness-110'
const GHOST =
  'inline-flex min-h-11 items-center justify-center rounded-button px-4 text-sm font-semibold text-body hover:bg-primary-wash hover:text-strong'
/** Tam yükleme için düz bağlantının hedefi (bkz. yukarı). */
const HOME_HREF = '/'

export default function ErrorBoundary({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <main id="main-content" tabIndex={-1} className="site-status mx-auto grid min-h-dvh max-w-xl place-items-center px-4 py-16 text-center">
      <div>
        <span className="status-symbol" aria-hidden="true">!</span>
        <h1 className="mt-6 text-display font-semibold tracking-[-0.04em]">Sayfa Yüklenemedi</h1>
        <p className="mt-3 text-base text-body">
          Tekrar dene veya ana sayfadan devam et.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className={PRIMARY} onClick={() => retry()}>
            Tekrar Dene
          </button>
          <a href={HOME_HREF} className={GHOST}>
            Ana Sayfa
          </a>
        </div>
        {error.digest ? <p className="mt-6 break-all font-mono text-small text-muted">Hata Kimliği {error.digest}</p> : null}
      </div>
    </main>
  )
}
