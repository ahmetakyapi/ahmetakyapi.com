import type { CSSProperties, ReactNode } from 'react'
import type { ArtName, Block, GlyphName } from '@/lib/content/types'
import { Inline } from './Inline'

/**
 * Yazı içi grafikler ve çizimler (23 Aralık 2026, "daha görsel şeyler
 * kullanalım"). Hepsi sunucuda HTML ve SVG; tarayıcıya JavaScript inmez.
 *
 * Kural: sayı her zaman yazıyla da duruyor, renk tek başına anlam taşımıyor.
 * Çubuk sıfırdan başlar; dar aralıktaki puanlar (yüzde 80 ile 100 arası)
 * çubukla değil eksendeki yerleriyle gösterilir (`range`).
 */
type Of<T extends Block['type']> = Extract<Block, { type: T }>

const at = (value: number, min: number, max: number) => `${(((value - min) / (max - min)) * 100).toFixed(2)}%`

function Viz({ kind, label, note, children }: { kind: string; label?: string; note?: string; children: ReactNode }) {
  return (
    <figure data-block={kind} className="post-viz">
      {label ? (
        <figcaption data-part="label">
          <Inline text={label} />
        </figcaption>
      ) : null}
      {children}
      {note ? (
        <p data-part="note">
          <Inline text={note} />
        </p>
      ) : null}
    </figure>
  )
}

export function BarsBlock({ block }: { block: Of<'bars'> }) {
  const max = Math.max(...block.rows.flatMap((row) => row.bars.map((bar) => bar.value)))
  return (
    <Viz kind="bars" label={block.label} note={block.note}>
      {block.legend ? (
        <p data-part="legend">
          {block.legend.map((name, i) => (
            <span key={name} data-muted={i < block.legend!.length - 1 || undefined}>
              {name}
            </span>
          ))}
        </p>
      ) : null}
      <ul>
        {block.rows.map((row) => (
          <li key={row.title}>
            <p data-part="title">
              <Inline text={row.title} />
            </p>
            {row.bars.map((bar, i) => (
              <p key={i} data-part="bar" data-muted={i < row.bars.length - 1 || undefined}>
                <span data-part="track" aria-hidden="true">
                  <span style={{ width: at(bar.value, 0, max) }} />
                </span>
                <span data-part="value">
                  {block.legend ? <span className="sr-only">{block.legend[i]}: </span> : null}
                  {bar.text}
                </span>
              </p>
            ))}
            {row.detail ? (
              <p data-part="detail">
                <Inline text={row.detail} />
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </Viz>
  )
}

const percent = (value: number) => `%${String(value).replace('.', ',')}`

export function RangeBlock({ block }: { block: Of<'range'> }) {
  const { min, max } = block
  return (
    <Viz kind="range" label={block.label} note={block.note}>
      <ul>
        {block.rows.map((row) => {
          const from = row.from ?? row.to
          const trend = row.to > from ? 'up' : row.to < from ? 'down' : 'flat'
          return (
            <li key={row.title} data-trend={row.from === undefined ? undefined : trend}>
              <p data-part="title">
                <Inline text={row.title} />
              </p>
              <p data-part="value">
                {row.from === undefined ? null : (
                  <>
                    <span data-part="from">{percent(from)}</span>
                    <span aria-hidden="true"> → </span>
                    <span className="sr-only">, sonra </span>
                  </>
                )}
                {percent(row.to)}
              </p>
              <span
                data-part="track"
                aria-hidden="true"
                style={{ '--a': at(Math.min(from, row.to), min, max), '--b': at(Math.max(from, row.to), min, max), '--from': at(from, min, max), '--to': at(row.to, min, max) } as CSSProperties}
              >
                <span data-part="span" />
                {row.from === undefined || trend === 'flat' ? null : <span data-part="start" />}
                <span data-part="end" />
              </span>
              {row.detail ? (
                <p data-part="detail">
                  <Inline text={row.detail} />
                </p>
              ) : null}
            </li>
          )
        })}
      </ul>
      <p data-part="axis" aria-hidden="true">
        {[min, (min + max) / 2, max].map((tick) => (
          <span key={tick}>{percent(tick)}</span>
        ))}
      </p>
    </Viz>
  )
}

/** Günün akışı: solda saat, ortada çizgi. `live` satırlar arası çizgi dolu. */
export function TimelineBlock({ block }: { block: Of<'timeline'> }) {
  return (
    <Viz kind="timeline" label={block.label} note={block.note}>
      <ol>
        {block.rows.map((row) => (
          <li key={row.time + row.text} data-live={row.live || undefined} data-mark={row.mark || undefined}>
            <span data-part="time">{row.time}</span>
            <span data-part="dot" aria-hidden="true" />
            <span data-part="body">
              <span data-part="title">
                <Inline text={row.text} />
              </span>
              <span data-part="detail">{row.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </Viz>
  )
}

/** Numarasız liste: sırası olmayan şeyler. Solda küçük çizim ya da harf. */
export function FeaturesBlock({ block }: { block: Of<'features'> }) {
  return (
    <ul data-block="features" data-wide={block.items.some((item) => item.tools) || undefined}>
      {block.items.map((item) => (
        <li key={item.title}>
          {item.letter ? (
            <span data-part="letter" aria-hidden="true">
              {item.letter}
            </span>
          ) : item.glyph ? (
            <Glyph name={item.glyph} />
          ) : null}
          <div>
            <p data-part="title">{item.title}</p>
            {item.tools ? <p data-part="tools">{item.tools}</p> : null}
            <p data-part="text">
              <Inline text={item.text} />
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** 48 × 48 çizimler: ana çizgi `currentColor`, vurgu `.on` (marka rengi). */
const GLYPHS: Record<GlyphName, ReactNode> = {
  sira: (
    <>
      <rect x="6" y="6" width="16" height="16" rx="3" className="on" />
      <rect x="26" y="6" width="16" height="16" rx="3" />
      <rect x="6" y="26" width="16" height="16" rx="3" />
      <rect x="26" y="26" width="16" height="16" rx="3" />
      <path d="M14 14 34 14 34 34" className="line" />
    </>
  ),
  kart: (
    <>
      <rect x="5" y="10" width="17" height="28" rx="3" className="on" />
      <rect x="26" y="10" width="17" height="28" rx="3" className="on" />
      <path d="m13.5 19 4 5-4 5-4-5zM34.5 19l4 5-4 5-4-5z" className="line" />
    </>
  ),
  hedef: (
    <>
      <circle cx="24" cy="24" r="18" />
      <circle cx="24" cy="24" r="11" />
      <circle cx="24" cy="24" r="4.5" className="on" />
    </>
  ),
  rota: (
    <>
      <path d="M8 38V24h16V10h11" />
      <path d="m31 5 6 5-6 5" />
      <circle cx="8" cy="38" r="4" className="on" />
      <path d="M20 32h8" />
    </>
  ),
  fark: (
    <>
      <rect x="4" y="10" width="18" height="28" rx="3" />
      <rect x="26" y="10" width="18" height="28" rx="3" />
      <circle cx="13" cy="18" r="3" />
      <circle cx="35" cy="18" r="3" />
      <path d="M8 31h10" />
      <circle cx="35" cy="30" r="4.5" className="on" />
    </>
  ),
  tarama: (
    <>
      {[10, 24, 38].flatMap((y) =>
        [10, 24, 38].map((x) =>
          x === 38 && y === 24 ? (
            <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" rx="2" className="on" />
          ) : (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
          ),
        ),
      )}
    </>
  ),
  dizi: (
    <>
      <circle cx="8" cy="24" r="4" />
      <rect x="17" y="19" width="10" height="10" rx="2" />
      <circle cx="35" cy="24" r="7" className="on" strokeDasharray="3 3" />
    </>
  ),
  saat: (
    <>
      <circle cx="24" cy="24" r="18" />
      <path d="M24 13v11l8 5" className="line" />
    </>
  ),
  grafik: (
    <>
      <path d="M6 40h36" />
      <path d="m7 32 10-9 8 6 15-17" className="line" />
      <circle cx="40" cy="12" r="3.5" className="on" />
    </>
  ),
  takvim: (
    <>
      <rect x="6" y="9" width="36" height="33" rx="4" />
      <path d="M6 18h36M15 5v8M33 5v8" />
      <rect x="25" y="25" width="10" height="10" rx="2" className="on" />
    </>
  ),
  pasta: (
    <>
      <circle cx="23" cy="25" r="17" />
      <path d="M27 21V4a17 17 0 0 1 17 17z" className="on" />
    </>
  ),
  mum: (
    <>
      <path d="M12 8v32M24 5v30M36 12v31" />
      <rect x="8" y="15" width="8" height="17" rx="1.5" />
      <rect x="20" y="11" width="8" height="15" rx="1.5" className="on" />
      <rect x="32" y="20" width="8" height="15" rx="1.5" />
    </>
  ),
  yazi: (
    <>
      <rect x="8" y="5" width="32" height="38" rx="4" />
      <path d="M15 14h12" className="line" />
      <path d="M15 22h18M15 29h18M15 36h10" />
    </>
  ),
  ekran: (
    <>
      <rect x="4" y="8" width="40" height="27" rx="4" />
      <path d="M17 42h14M24 35v7" />
      <path d="M12 27c4-12 8 4 12-5s7-3 11-6" className="line" />
    </>
  ),
  sunucu: (
    <>
      <rect x="7" y="6" width="34" height="15" rx="3" />
      <rect x="7" y="27" width="34" height="15" rx="3" />
      <circle cx="15" cy="13.5" r="2.5" className="on" />
      <circle cx="15" cy="34.5" r="2.5" className="on" />
      <path d="M23 13.5h11M23 34.5h11" />
    </>
  ),
  ortak: (
    <>
      <circle cx="17" cy="24" r="13" />
      <circle cx="31" cy="24" r="13" />
      <path d="M24 13a13 13 0 0 1 0 22 13 13 0 0 1 0-22z" className="on" />
    </>
  ),
}

function Glyph({ name }: { name: GlyphName }) {
  return (
    <svg data-part="glyph" viewBox="0 0 48 48" aria-hidden="true">
      {GLYPHS[name]}
    </svg>
  )
}

/** Tek yazıya özel çizimler. Metinler HTML: telefonda küçülmesin. */
const ART: Record<ArtName, () => ReactNode> = { ziplama: JumpArt, zindan: DungeonArt, spoiler: SpoilerArt, gunes: GuessArt }

export function ArtBlock({ block }: { block: Of<'art'> }) {
  const Art = ART[block.name]
  return (
    <Viz kind="art" label={block.label} note={block.note}>
      <Art />
    </Viz>
  )
}

function Runner({ x, y, ghost }: { x: number; y: number; ghost?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} className={ghost ? 'ghost' : 'runner'}>
      <circle cx="0" cy="-27" r="6" />
      <path d="M0-20v11M0-9l-6 9M0-9l6 9M-7-15l14-1" />
    </g>
  )
}

function JumpArt() {
  return (
    <div className="viz-duo">
      <div>
        <svg viewBox="0 0 320 170" aria-hidden="true">
          <rect x="122" y="30" width="76" height="110" className="zone" />
          <path d="M0 110h122v60H0z" className="ground" />
          <path d="M122 104c30 0 56 6 76 26" className="path" />
          <path d="M166 104c18-66 62-76 104-52" className="path on" />
          <path d="m261 45 11 8-13 5" className="path on solid" />
          <Runner x={96} y={110} ghost />
          <Runner x={166} y={109} />
        </svg>
        <p data-part="value">120 ms</p>
        <p data-part="detail">Kenarı geçtikten sonra bu süre içinde basarsan hala zıplayabiliyorsun</p>
      </div>
      <div>
        <svg viewBox="0 0 320 170" aria-hidden="true">
          <rect x="60" y="50" width="260" height="60" className="zone" />
          <path d="M60 110h260v60H60z" className="ground" />
          <path d="M30 18c42 8 84 40 110 92" className="path" />
          <path d="M140 110c22-74 74-90 122-62" className="path on" />
          <path d="m253 41 11 8-13 5" className="path on solid" />
          <Runner x={102} y={78} ghost />
          <Runner x={140} y={110} />
        </svg>
        <p data-part="value">160 ms</p>
        <p data-part="detail">Yere inmeden bu kadar erken basarsan oyun komutu tutup iner inmez zıplatıyor</p>
      </div>
    </div>
  )
}

const FLOORS = [
  { players: 1, size: 68, monsters: '0,85' },
  { players: 2, size: 78, monsters: '1,15' },
  { players: 3, size: 88, monsters: '1,35' },
  { players: 4, size: 96, monsters: '1,55' },
] as const

/** Kareler gerçek oranda: en büyük kat (96) sütunun tamamı. */
function DungeonArt() {
  return (
    <ul className="viz-floors">
      {FLOORS.map(({ players, size, monsters }) => (
        <li key={players}>
          <span className="viz-floor-box" aria-hidden="true">
            <svg viewBox={`0 0 ${size} ${size}`} style={{ width: `${((size / 96) * 100).toFixed(1)}%` }}>
              <rect width={size} height={size} rx="3" className="ground" />
              {Array.from({ length: players }, (_, i) => (
                <circle key={i} cx={size / 2 + (players === 1 ? 0 : (i % 2 ? 9 : -9))} cy={size / 2 + (players < 3 ? 0 : i < 2 ? -9 : 9)} r="5.5" className="on" />
              ))}
            </svg>
          </span>
          <p data-part="title">{players} oyuncu</p>
          <p data-part="detail">
            {size} × {size} kare
          </p>
          <p data-part="detail">{monsters} kat canavar</p>
        </li>
      ))}
    </ul>
  )
}

function SpoilerCards({ hidden }: { hidden: number }) {
  return (
    <svg viewBox="0 0 324 144" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => {
        const x = (i % 9) * 36
        const y = Math.floor(i / 9) * 36
        const veiled = i >= 36 - hidden
        return (
          <g key={i} transform={`translate(${x + 2} ${y + 2})`} className={veiled ? 'veiled' : 'open'}>
            <rect width="32" height="32" rx="5" />
            {veiled ? <path d="m7 25 18-18M7 15l8-8M17 25l8-8" /> : <path d="M7 11h13M7 17h18M7 23h9" />}
          </g>
        )
      })}
    </svg>
  )
}

function SpoilerArt() {
  return (
    <div className="viz-duo">
      <div>
        <SpoilerCards hidden={0} />
        <p data-part="value">0 kart gizli</p>
        <p data-part="detail">Her kart kendi kopyasına bakıyor, menüdeki seçimden haberi yok</p>
      </div>
      <div>
        <SpoilerCards hidden={35} />
        <p data-part="value">35 kart gizli</p>
        <p data-part="detail">Menü ve kartlar tek kopyayı okuyor, yalnızca seçilen ark açık</p>
      </div>
    </div>
  )
}

const GUESSES = [
  { who: 'Çizen kişi', result: 'Tahmini işleme almıyor.' },
  { who: 'Cevabı yeni bulan', result: 'Puanı hesaplıyor. Odaya kimin bildiğini duyuruyor, kelimeyi gizli tutuyor.' },
  { who: 'Daha önce bilen', result: 'Mesajı yalnızca o turda cevabı bulmuş oyunculara gönderiyor.' },
] as const

function GuessArt() {
  return (
    <ul className="viz-guess">
      {GUESSES.map(({ who, result }) => (
        <li key={who}>
          <p>
            <span data-part="detail">{who}</span>
            <span data-part="bubble">güneş</span>
          </p>
          <p>{result}</p>
        </li>
      ))}
    </ul>
  )
}
