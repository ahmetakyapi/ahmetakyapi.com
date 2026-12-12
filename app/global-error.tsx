'use client'

/**
 * Son çare: kök layout çöktüğünde devreye girer ve onun YERİNE geçer.
 *
 * Kendi `<html>` ve `<body>`sini basmak zorunda; globals.css'in yüklendiğine
 * güvenilemez. Renkler bu yüzden satır içi ve `signature` paletinin
 * değerleriyle aynı (token tekrarı bilinçli bir istisna). Tema çerezi
 * okunamadığı için işletim sistemi tercihine bakılır.
 */
const STYLES = `
:root{color-scheme:dark light;--bg:#050a14;--fg:#eaf1f8;--soft:#94a7ba;--btn:#35b8ff;--on:#06121f}
@media (prefers-color-scheme:light){:root{--bg:#e3e9f0;--fg:#0e1a28;--soft:#3a4a5c;--btn:#0d74c4;--on:#fff}}
body{box-sizing:border-box;margin:0;min-height:100dvh;display:grid;place-items:center;background:radial-gradient(ellipse at top,color-mix(in srgb,var(--btn) 11%,transparent),transparent 60%),var(--bg);color:var(--fg);font:16px/1.6 system-ui,sans-serif;padding:1rem}
main{max-width:28rem;text-align:center;overflow-wrap:anywhere}
main:before{content:"!";display:grid;place-items:center;width:4rem;aspect-ratio:1;margin:0 auto 1.5rem;border:1px solid currentColor;border-radius:50%;color:var(--btn);font-size:2rem;font-weight:600}
h1{font-size:clamp(1.75rem,5vw,2.5rem);line-height:1.12;letter-spacing:-.04em;margin:0 0 .75rem}
p{color:var(--soft);margin:0}
button{margin-top:1.5rem;min-height:44px;padding:0 1.25rem;border:0;border-radius:.75rem;background:var(--btn);color:var(--on);font:600 .875rem system-ui,sans-serif;cursor:pointer}
code{display:block;margin-top:1.5rem;font-size:.75rem;color:var(--soft)}
`

export default function GlobalError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <html lang="tr">
      <head>
        <title>Bir Şeyler Ters Gitti</title>
        <style>{STYLES}</style>
      </head>
      <body>
        <main>
          <h1>Site Şu An Açılamıyor</h1>
          <p>Beklenmedik bir hata oluştu. Tekrar dene. Sorun sürerse birazdan yeniden bak.</p>
          <button type="button" onClick={() => retry()}>
            Tekrar Dene
          </button>
          {error.digest ? <code>Hata Kimliği {error.digest}</code> : null}
        </main>
      </body>
    </html>
  )
}
