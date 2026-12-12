import { Lock } from 'lucide-react'
import type { ReactNode } from 'react'

function hostOf(url?: string | null) {
  if (!url) return null
  try {
    return new URL(url).host.replace(/^www\./, '')
  } catch {
    return null
  }
}

/**
 * Dizinden detaya aynı pencere çerçevesi. Üst çubuk görseli sitenin
 * kendi kontrollerinden ayırır. Morf çubuğu değil, yalnız ekranı taşır.
 */
export function BrowserFrame({ url, children }: { url?: string | null; children: ReactNode }) {
  const host = hostOf(url)
  return (
    <div className="pwindow overflow-hidden rounded-card border border-line bg-surface-solid">
      <div aria-hidden="true" className="pwindow-bar">
        <span className="pwindow-dots">
          <span />
          <span />
          <span />
        </span>
        {host ? (
          <span className="pwindow-host">
            <Lock className="size-3 shrink-0" />
            <span className="truncate">{host}</span>
          </span>
        ) : null}
      </div>
      {children}
    </div>
  )
}
