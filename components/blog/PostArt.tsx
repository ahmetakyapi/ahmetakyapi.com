import { CoverArt } from '@/components/ui/CoverArt'
import type { BlogPost } from '@/lib/content/types'
import { coverSubject } from './posts'

/** Ekran görüntüsü olmayan yazılar için konuya özgü çizimler. Boyut ve
 * yerleşim post-cover'dan gelir. Aynı çizim arşivde ve yazı kapağında. */
export function PostArt({ post }: { post: BlogPost }) {
  const subject = coverSubject(post)
  const illustration = illustrationFor(post)
  if (!illustration) return <CoverArt word={post.tag} kicker={subject ?? undefined} />

  return (
    <div className="post-art" aria-hidden="true">
      <svg viewBox="-140 -140 280 280" fill="none" stroke="currentColor" focusable="false">
        <g className="post-art-orbit">
          <circle r="125" strokeDasharray="1 5" strokeWidth="5" />
          <circle r="116" strokeOpacity=".35" />
          <circle cx="116" r="4" fill="currentColor" />
          <circle cy="-116" r="3" fill="currentColor" />
          <circle cy="116" r="2.5" fill="currentColor" />
        </g>
        <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
          {illustration}
        </g>
      </svg>
      <div className="post-art-label">
        <span>{subject}</span>
        <strong>{post.tag}</strong>
      </div>
    </div>
  )
}

function illustrationFor(post: BlogPost) {
  switch (post.slug) {
    case 'ahmetakyapi-com-nasil-yapildi':
      return (
        <g transform="rotate(-22)">
          <circle r="88" fill="var(--globe-core-2)" strokeOpacity=".7" />
          <g strokeOpacity=".45" strokeWidth="1.4">
            <ellipse rx="64" ry="88" />
            <ellipse rx="32" ry="88" />
            <path d="M0-88V88 M-88 0H88 M-82-32Q0-16 82-32 M-64-60Q0-46 64-60 M-82 32Q0 48 82 32 M-64 60Q0 74 64 60" />
          </g>
          <path d="M-116 3C-143 51 144 51 116 3M-62 36Q-18-76 44-27Q65-4 73 32" stroke="var(--globe-c1)" />
          <circle cx="-62" cy="36" r="4" fill="currentColor" />
          <circle cx="73" cy="32" r="4" fill="currentColor" />
          <circle cx="44" cy="-27" r="13" fill="currentColor" fillOpacity=".12" strokeOpacity=".4" />
          <circle cx="44" cy="-27" r="5" fill="currentColor" />
        </g>
      )
    case 'tailwindcss-dark-tema-tasarimi':
      return (
        <g transform="rotate(32)">
          <circle r="72" fill="currentColor" strokeWidth="3" />
          <path d="M0-72a72 72 0 0 1 0 144Z" fill="var(--globe-core-2)" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d="M-84 0H-100" transform={`rotate(${i * 20 - 80})`} strokeWidth="4" />
          ))}
          <path d="M37-37Q43-12 55-9Q43-6 37 19Q33-6 19-9Q33-12 37-37Z" fill="currentColor" />
          <circle cx="22" cy="29" r="3" fill="currentColor" />
          <circle cx="89" cy="8" r="2" fill="currentColor" />
        </g>
      )
    case 'typescript-ile-daha-iyi-react-bilesenleri':
      return (
        <g transform="rotate(-10)">
          {[-1, 0, 1].map((layer) => (
            <path
              key={layer}
              transform={`translate(0 ${layer * -26})`}
              d="M0-57 97 0 0 57-97 0Z"
              fill="var(--globe-core-2)"
              strokeOpacity={0.8 + layer * 0.2}
            />
          ))}
          <path d="M-23-39-45-26-23-13M23-39 45-26 23-13M9-44-9-8" strokeWidth="5" />
        </g>
      )
    case 'firebase-realtime-chat-uygulamasi':
      return (
        <g transform="rotate(-8)">
          <path d="M-84-66H42V15H-42L-69 37V15H-84Z" fill="var(--globe-core-2)" />
          <path d="M-61-43H16M-61-23H-28" strokeWidth="4" />
          <path d="M-19-4H86V56H74V75L51 56H-19Z" fill="currentColor" />
          <path d="M11 25H58" stroke="var(--globe-core-2)" strokeDasharray="1 22" strokeWidth="9" />
        </g>
      )
    default:
      return null
  }
}
