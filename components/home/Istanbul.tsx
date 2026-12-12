import { ClockHands } from '@/components/home/LocalTime'
import { SIGNATURE_MARK_A } from '@/lib/brand/signature'

/* Boğaz Köprüsü'nün ana kablosu (iki kule arası parabol) ve askıları
   aynı ölçüden çıkar. Tek yol, her askı için ayrı bir DOM düğümü yok. */
const cables = Array.from({ length: 19 }, (_, i) => {
  const t = (i + 1) / 20
  return `M${222 + 170 * t} ${60 + 240 * t * (1 - t)}V138`
}).join('')

/** Hakkımda'daki saat merakına küçük bir gönderme. İstanbul saati
 * kadranda gerçek akrep ve yelkovanla, girişte ise metin olarak veriliyor. */
export function Istanbul() {
  return (
    <svg className="home-istanbul" viewBox="0 0 470 250" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="dial" cx=".35" cy=".18" r=".85">
          <stop stopColor="var(--globe-core-1)" />
          <stop offset="1" stopColor="var(--globe-core-3)" />
        </radialGradient>
      </defs>
      <g transform="translate(102 98)">
        <circle r="84" stroke="currentColor" strokeOpacity=".32" strokeDasharray="1 5" />
        <circle r="77" fill="url(#dial)" stroke="currentColor" strokeWidth="1.5" />
        <circle r="71" stroke="var(--globe-c1)" strokeOpacity=".5" />
        <circle r="66" stroke="var(--globe-c4)" strokeWidth="3" pathLength="60" strokeDasharray=".16 .84" />
        <circle r="63" stroke="var(--globe-label-ink)" strokeWidth="9" pathLength="12" strokeDasharray=".055 .945" />
        <path d={SIGNATURE_MARK_A} transform="translate(-11 -43) scale(.52)" fill="var(--globe-c4)" />
        <ClockHands />
      </g>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 201Q93 174 154 180T261 173T366 164T456 157V205H16Z" fill="currentColor" opacity=".1" />
        <path d="M147 138H450M147 142H450" strokeWidth="2" />
        <path className="home-bridge" d="M135 137Q180 119 222 60Q307 180 392 60Q416 109 453 135" pathLength="1" strokeWidth="2.4" />
        <path d={cables} opacity=".48" />
        {[222, 392].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M-3 198V54H3V198M-8 199H8M-4 64H4" fill="var(--page-bg)" strokeWidth="2" />
            <circle cy="50" r="2" stroke="none" fill="var(--accent-warm)" />
          </g>
        ))}
        <path d="M33 201V190H56V186H73V195H95V191H109V196H126V190H141V201M345 201V192H361V197H380V187H409V179H420V185H442V194" fill="currentColor" opacity=".44" />
        <g transform="translate(175 201)" fill="var(--page-bg)" strokeWidth="1.7">
          <path d="M-24 0V-12L-13-17V-42H13V-13H29V0Z" />
          <path d="M-17-42H17L11-48H-11ZM-9-48V-63H9V-48M-13-63H13L5-70Q0-81-5-70Z" />
          <path d="M0-73V-93L10-90L0-87M-4-58V-52M4-58V-52M-6-34V-30M0-34V-30M6-34V-30M-6-23V-19M0-23V-19M6-23V-19" />
        </g>
        <g transform="translate(299 198)" strokeWidth="1.8">
          <path d="M-30-7H34L25 0H-22ZM-21-8V-18H18V-8M-12-18V-24H7V-18M-4-24V-33" />
          <path d="M-15-13H12" strokeDasharray="2 4" />
        </g>
        <path d="M6 202H265M277 202H459M50 209H128M149 211H196M206 208H238M333 211H422M278 216H300M112 223H161M172 219H181M200 227H232M372 220H411M159 233H190" opacity=".6" strokeWidth="1.8" />
        <path d="M262 54Q271 52 278 59Q282 51 292 50M318 79Q327 77 332 82Q335 76 342 75M302 31Q306 30 311 34Q314 29 319 29" strokeWidth="2" />
      </g>
    </svg>
  )
}
