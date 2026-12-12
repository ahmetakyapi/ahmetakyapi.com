'use client'

import { Check, Copy, WrapText } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { copyText } from '@/components/ui/CopyButton'

/**
 * Kod bloğunun kontrolleri.
 *
 * Kodu prop olarak ALMAZ, kendi bloğunun `<pre>`sinden okur. Prop olarak
 * verilseydi her kod bloğu sayfaya iki kez inerdi: bir kez HTML'de, bir kez
 * de RSC yükünde bu butonun argümanı olarak.
 */
const RESET_MS = 1800

export function CopyCode() {
  const ref = useRef<HTMLButtonElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle')
  const [wrap, setWrap] = useState(false)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function handleClick() {
    const code = ref.current?.closest('figure')?.querySelector('pre')?.textContent ?? ''
    const ok = code !== '' && (await copyText(code))
    setState(ok ? 'copied' : 'error')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), RESET_MS)
  }

  return (
    <div className="post-code-actions">
      <button
        type="button"
        aria-pressed={wrap}
        aria-label="Uzun satırları kaydır"
        title="Uzun satırları kaydır"
        onClick={() => setWrap(!wrap)}
        className={buttonClass({ variant: 'ghost', size: 'sm' })}
      >
        <WrapText aria-hidden="true" />
      </button>
      <button ref={ref} type="button" onClick={handleClick} data-copy={state} className={buttonClass({ variant: 'ghost', size: 'sm' })}>
        {state === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span aria-live="polite">{state === 'copied' ? 'Kopyalandı' : state === 'error' ? 'Tekrar Dene' : 'Kopyala'}</span>
      </button>
    </div>
  )
}
