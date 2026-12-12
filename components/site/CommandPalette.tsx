'use client'

import { ArrowRight, ArrowUp, ArrowUpRight, BookOpen, FileText, Folder, Home, Layers, Mail, Moon, Rss, Search, SearchX, Sun, UserRound, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { memo, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { BrandIcon } from '@/components/site/BrandIcon'
import { EMAIL, NAV_ITEMS, SOCIAL_LINKS } from '@/lib/nav'
import { indexCommand, matchingRanges, searchCommands } from '@/components/site/palette-search'
import { DEFAULT_THEME } from '@/lib/theme'
import { readTheme, subscribeTheme, switchTheme } from '@/lib/theme-client'

/**
 * ⌘K komut paleti: AÇIK halin kendisi. Açma/kapama, kısayollar ve tembel
 * yükleme CommandPaletteLauncher.tsx'te; bu modül ilk açılışta (ya da boşta
 * kalan ilk anda) indirilir, ilk yükün dışında.
 *
 *   <CommandPalette projects={…} posts={…} onClose={() => setOpen(false)} />
 *
 * Liste sunucudan kısa künyeler ve etiketler olarak gelir. İstemci paketine
 * proje açıklaması ya da yazı gövdesi girmez (lib/data barrel'ı bir kez
 * dokuz yazının tam metnini, 124 KB, istemciye taşımıştı).
 *
 * Odak: açılınca arama kutusuna, kapanınca (bileşen sökülünce) geldiği
 * yere döner; Tab paletten dışarı kaçmaz.
 *
 * Arama Türkçe harflere duyarsız ve kelime kelime (lib/search.ts):
 * "acilis" Açılış Zili'yi, "oyun drizzle" iki kelimeyi birden taşıyan
 * satırı bulur. Eşleşen teknolojiler künye satırında görünür.
 *
 * Dokunmatikte klavye ipuçları (Esc, ↑↓) yok; yerine görünür bir Kapat
 * butonu var (telefonda Esc tuşu yok, örtüye dokunmak tek yoldu).
 */
export type PaletteLink = {
  title: string
  href: string
  /** Satırın altındaki kısa künye: proje kategorisi, yazı tarihi ve etiketi. */
  meta?: string
  /** Sorguda eşleşen teknolojiler sonuç satırında da görünür. */
  keywords?: readonly string[]
}

type Command = {
  id: string
  label: string
  description?: string
  icon: ReactNode
  category: string
  action: () => void
  shortcut?: string
  external?: boolean
  keywords?: readonly string[]
}

const ICON = 'size-4'

/** Gezinme satırları lib/nav.ts'ten; burada yalnız ikonları ve kimlikleri. */
const NAV_COMMANDS: Record<(typeof NAV_ITEMS)[number]['href'], { id: string; icon: ReactNode }> = {
  '/': { id: 'nav-home', icon: <Home className={ICON} /> },
  '/projeler': { id: 'nav-projects', icon: <Layers className={ICON} /> },
  '/blog': { id: 'nav-blog', icon: <BookOpen className={ICON} /> },
}

const Highlight = memo(function Highlight({ text, tokens }: { text: string; tokens: string[] }) {
  if (!tokens.length) return text
  const ranges = matchingRanges(text, tokens)
  if (!ranges.length) return text
  const parts: ReactNode[] = []
  let cursor = 0
  for (const { start, end } of ranges) {
    parts.push(text.slice(cursor, start))
    parts.push(
      <mark key={start} className="rounded-sm bg-primary-wash font-semibold text-strong underline decoration-primary/60 underline-offset-2">
        {text.slice(start, end)}
      </mark>,
    )
    cursor = end
  }
  parts.push(text.slice(cursor))
  return parts
})

export default function CommandPalette({
  projects,
  posts,
  onClose,
}: {
  projects: PaletteLink[]
  posts: PaletteLink[]
  onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const fromPointer = useRef(false)
  const router = useRouter()
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => DEFAULT_THEME)

  const close = useCallback(() => onClose(), [onClose])

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      // router.push bir bağlantı tıklaması değil: gezinme göstergesine haber ver.
      window.dispatchEvent(new CustomEvent('route-progress:start', { detail: href }))
      if (href.startsWith('/#')) document.getElementById(href.slice(2))?.focus({ preventScroll: true })
      router.push(href)
      close()
    }
    const openExternal = (href: string) => () => {
      window.open(href, '_blank', 'noopener,noreferrer')
      close()
    }

    return [
      ...NAV_ITEMS.map((item) => ({
        ...NAV_COMMANDS[item.href],
        label: item.label,
        category: 'Gezinme',
        action: go(item.href),
        shortcut: item.shortcut,
      })),
      {
        id: 'nav-about',
        label: 'Hakkımda',
        icon: <UserRound className={ICON} />,
        category: 'Gezinme',
        action: go('/#hakkimda'),
      },
      {
        id: 'nav-contact',
        label: 'İletişim',
        icon: <Mail className={ICON} />,
        category: 'Gezinme',
        action: go('/#iletisim'),
      },
      {
        id: 'nav-top',
        label: 'Başa Dön',
        icon: <ArrowUp className={ICON} />,
        category: 'Gezinme',
        action: () => {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          document.getElementById('main-content')?.focus({ preventScroll: true })
          window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
          close()
        },
      },
      ...projects.map((item) => ({
        id: `project-${item.title}`,
        label: item.title,
        description: item.meta,
        keywords: item.keywords,
        icon: <Folder className={ICON} />,
        category: 'Projeler',
        action: go(item.href),
      })),
      ...posts.map((item) => ({
        id: `post-${item.title}`,
        label: item.title,
        description: item.meta,
        keywords: item.keywords,
        icon: <FileText className={ICON} />,
        category: 'Yazılar',
        action: go(item.href),
      })),
      ...SOCIAL_LINKS.map((link) => ({
        id: `social-${link.id}`,
        label: link.label,
        description: link.handle,
        icon: <BrandIcon name={link.id} />,
        category: 'Bağlantılar',
        external: true,
        action: openExternal(link.href),
      })),
      {
        id: 'social-mail',
        label: 'E-posta Gönder',
        description: EMAIL,
        icon: <Mail className={ICON} />,
        category: 'Bağlantılar',
        action: () => {
          window.location.href = `mailto:${EMAIL}`
          close()
        },
      },
      {
        id: 'feed-rss',
        label: 'RSS Beslemesi',
        description: 'Yeni yazılardan haberdar ol',
        icon: <Rss className={ICON} />,
        category: 'Bağlantılar',
        external: true,
        action: openExternal('/rss.xml'),
      },
      {
        id: 'theme-toggle',
        label: theme === 'dark' ? 'Açık Temaya Geç' : 'Koyu Temaya Geç',
        icon: theme === 'dark' ? <Sun className={ICON} /> : <Moon className={ICON} />,
        category: 'Ayarlar',
        action: () => {
          switchTheme(readTheme() === 'dark' ? 'light' : 'dark')
          close()
        },
      },
    ]
  }, [projects, posts, theme, router, close])

  const index = useMemo(() => commands.map(indexCommand), [commands])
  const { tokens, groups, rows } = useMemo(() => searchCommands(index, query), [index, query])

  function updateQuery(value: string) {
    fromPointer.current = false
    setQuery(value)
    setSelected(0)
  }

  /* Klavyeyle seçilen satır görünür alana kaysın. */
  useEffect(() => {
    if (fromPointer.current) return
    const panel = panelRef.current
    const list = panel?.querySelector('[role="listbox"]')
    if (selected === 0 && list) list.scrollTop = 0
    else panel?.querySelector<HTMLElement>(`[data-index="${selected}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [selected, query])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.isComposing || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && rows.length) {
        e.preventDefault()
        fromPointer.current = false
        inputRef.current?.focus({ preventScroll: true })
        const change = e.key === 'ArrowDown' ? 1 : -1
        setSelected((v) => (v + change + rows.length) % rows.length)
      } else if (e.key === 'Enter' && e.target === inputRef.current && rows[selected]) {
        e.preventDefault()
        rows[selected].command.action()
      } else if (e.key === 'Tab') {
        const controls = panelRef.current?.querySelectorAll<HTMLElement>('input, button:not([tabindex="-1"])')
        if (!controls?.length) return
        e.preventDefault()
        const current = Array.from(controls).indexOf(document.activeElement as HTMLElement)
        controls[(current + controls.length + (e.shiftKey ? -1 : 1)) % controls.length]?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [rows, selected])

  /* Odak: açılışta arama kutusuna, sökülünce geldiği yere. Kaydırma kilidi
     KÖKTE, body'de değil: kökte `overflow-x: clip` var ve body'nin
     `hidden`ı görünüm alanına geçmiyor; body kendisi kaydırma kabı oluyor,
     sayfa yine kayıyor ve yapışkan başlık yukarı kaçıyordu (ölçüldü).
     Kaydırma çubuğu yer kaplıyorsa (klasik çubuk) `scrollbar-gutter` onun
     yerini tutar: sayfa yana kaymaz. Kaplamıyorsa (macOS, dokunmatik)
     dokunulmaz; boşluk ayırmak orada sayfayı daraltırdı. */
  useEffect(() => {
    const restore = document.activeElement as HTMLElement | null
    const panel = panelRef.current
    // Telefonun ekran klavyesi layout yüksekliğini değiştirmeyebilir.
    const viewport = window.visualViewport
    const resize = () => {
      if (!viewport || !panel) return
      panel.style.setProperty('--available', `${viewport.height}px`)
      panel.style.marginTop = `${viewport.offsetTop}px`
    }
    resize()
    viewport?.addEventListener('resize', resize)
    viewport?.addEventListener('scroll', resize)
    inputRef.current?.focus({ preventScroll: true })
    const root = document.documentElement
    const previous = { overflow: root.style.overflow, gutter: root.style.scrollbarGutter }
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable'
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous.overflow
      root.style.scrollbarGutter = previous.gutter
      viewport?.removeEventListener('resize', resize)
      viewport?.removeEventListener('scroll', resize)
      // Çapa komutu odağı çoktan hedefe taşıdıysa eski konuma dönme.
      if (document.activeElement === document.body || panel?.contains(document.activeElement)) {
        restore?.focus?.({ preventScroll: true })
      }
    }
  }, [])

  /* Ekran okuyucuya sonuç sayısı: bölge baştan yerinde, yalnız metni
     değişir (metniyle birlikte eklenen bölge çoğu zaman duyurulmuyor). */
  const status = query.trim()
    ? rows.length === 0
      ? 'Sonuç bulunamadı. Başka bir kelimeyle dene.'
      : `${rows.length} sonuç`
    : ''

  return (
    <>
      <div className="palette-shade overlay-in fixed inset-0 z-[90] bg-scrim" onClick={close} aria-hidden="true" />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Komut paleti"
        className="site-palette panel-in fixed left-1/2 z-[91] w-full max-w-xl -translate-x-1/2 px-3 text-left"
      >
        <div className="palette-body flex flex-col overflow-hidden rounded-card border border-line-strong bg-surface-solid shadow-modal">
          <div className="palette-search flex shrink-0 items-center gap-3 border-b border-line px-4 py-2">
            <Search className="size-5 shrink-0 text-primary-ink" aria-hidden="true" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Proje, teknoloji veya yazı ara"
              aria-label="Proje, teknoloji, yazı veya komut ara"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls="komut-listesi"
              aria-activedescendant={rows[selected] ? `komut-${selected}` : undefined}
              className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-strong outline-none placeholder:text-muted"
            />
            {query && (
              <button
                type="button"
                className="min-h-11 text-small font-medium text-primary-ink hover:underline"
                onClick={() => {
                  updateQuery('')
                  inputRef.current?.focus({ preventScroll: true })
                }}
              >
                Temizle
              </button>
            )}
            <button
              type="button"
              onClick={close}
              aria-label="Kapat"
              className="-mr-2 inline-grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface-raised hover:text-strong"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div id="komut-listesi" role="listbox" aria-label="Komutlar" className="min-h-0 max-h-[26rem] overflow-y-auto overscroll-contain p-2">
            {rows.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted" aria-hidden="true">
                <SearchX className="mx-auto mb-3 size-7 text-primary-ink" />
                <strong className="mb-1 block text-base font-semibold text-strong">Sonuç bulunamadı</strong>
                Proje adı, teknoloji ya da yazı başlığıyla tekrar dene.
              </p>
            ) : (
              [...groups].map(([category, matches]) => (
                <div key={category} role="group" aria-label={category}>
                  <p className="palette-group px-3 pb-1.5 pt-3 text-small font-semibold text-muted" aria-hidden="true">
                    <span><Highlight text={category} tokens={tokens} />{tokens.length > 0 && ` · ${matches.length}`}</span>
                  </p>
                  {matches.map((match) => {
                    const idx = rows.indexOf(match)
                    const { command: cmd, detail } = match
                    const active = selected === idx
                    const Arrow = cmd.external ? ArrowUpRight : ArrowRight
                    return (
                      <button
                        key={cmd.id}
                        id={`komut-${idx}`}
                        type="button"
                        role="option"
                        aria-label={[cmd.label, detail, cmd.external && 'yeni sekmede açılır'].filter(Boolean).join(', ')}
                        aria-selected={active}
                        data-index={idx}
                        tabIndex={-1}
                        onClick={cmd.action}
                        onMouseMove={() => {
                          if (selected === idx) return
                          fromPointer.current = true
                          setSelected(idx)
                        }}
                        className={`palette-option flex w-full items-center gap-3 rounded-button px-3 py-2 text-left ${
                          active ? 'bg-primary-wash text-strong' : 'text-body'
                        }`}
                      >
                        <span className="palette-icon" aria-hidden="true">
                          {cmd.icon}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium [overflow-wrap:anywhere]"><Highlight text={cmd.label} tokens={tokens} /></span>
                          {detail && (
                            <span className="mt-0.5 block text-small text-muted [overflow-wrap:anywhere]"><Highlight text={detail} tokens={tokens} /></span>
                          )}
                        </span>
                        {cmd.shortcut ? (
                          <span className="flex shrink-0 gap-1 pointer-coarse:hidden">
                            {cmd.shortcut.split(' ').map((k) => (
                              <kbd key={k} className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-micro text-muted">
                                {k}
                              </kbd>
                            ))}
                          </span>
                        ) : null}
                        <Arrow className="palette-arrow size-4 shrink-0 text-primary-ink" aria-hidden="true" />
                      </button>
                    )
                  })}
                </div>
              ))
            )}
          </div>
          <p role="status" className="sr-only">
            {status}
          </p>

          <div className="palette-footer flex shrink-0 items-center gap-4 border-t border-line px-4 py-3 text-small font-medium text-muted pointer-coarse:hidden">
            <span><kbd>↑↓</kbd> Seç</span>
            <span><kbd>↵</kbd> Aç</span>
            <span><kbd>Esc</kbd> Kapat</span>
            <span className="ml-auto tabular-nums">{rows.length} sonuç</span>
          </div>
        </div>
      </div>
    </>
  )
}
