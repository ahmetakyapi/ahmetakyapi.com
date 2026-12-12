'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { buttonClass, type ButtonSize, type ButtonVariant } from '@/components/ui/Button'

/**
 * Panoya kopyalama butonu.
 *
 *   <CopyButton value="ahmetakyapii@gmail.com">E-postayı Kopyala</CopyButton>
 *   <CopyButton value={kod} variant="ghost" size="sm" copiedLabel="Kopyalandı" />
 *
 * Sonuç ekran okuyucuya `aria-live` ile söylenir (butonun kardeşi, gizli
 * ve konumlu: yerleşime girmez); görsel etiket 1,8 sn
 * sonra eski haline döner. Clipboard API yoksa (eski Safari, güvensiz
 * köken) gizli textarea yöntemine düşer; o da olmazsa "Tekrar Dene" der.
 */
const RESET_MS = 1800

type CopyButtonProps = {
  value: string
  children?: ReactNode
  copiedLabel?: string
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export function CopyButton({
  value,
  children = 'Kopyala',
  copiedLabel = 'Kopyalandı',
  variant = 'secondary',
  size = 'md',
  className,
}: CopyButtonProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function handleClick() {
    const ok = await copyText(value)
    setState(ok ? 'copied' : 'error')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), RESET_MS)
  }

  const message = state === 'copied' ? copiedLabel : state === 'error' ? 'Tekrar Dene' : null

  /* Duyuru butonun DIŞINDA, hep yerinde bir bölgede ve yalnız sonuçta:
     butonun içindeyken etiket eski haline dönünce ("Adresi Kopyala") o da
     yeniden okunuyordu. */
  return (
    <>
      <button type="button" onClick={handleClick} data-copy={state} className={buttonClass({ variant, size, className })}>
        {state === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span>{message ?? children}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {state === 'error' ? 'Kopyalanamadı. Tekrar dene.' : message}
      </span>
    </>
  )
}

export async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Aşağıdaki textarea yöntemine düş.
    }
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  const previous = document.activeElement
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    textarea.remove()
    if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
  }
}
