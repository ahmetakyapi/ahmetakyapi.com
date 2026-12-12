import { ViewTransition } from 'react'
import { ThemedImage } from '@/components/ui/ThemedImage'
import type { BlogPost } from '@/lib/content/types'
import { DEFAULT_THEME } from '@/lib/theme'
import { cx } from '@/lib/utils'
import { PostArt } from './PostArt'
import { postShot } from './posts'

/**
 * Yazı kapağı, üç boyda: `hero` (yazı sayfası), `feature` (blog dizininin
 * öne çıkan yazısı) ve `thumb` (dizin satırı).
 *
 * Görsel: yazının anlattığı projenin gerçek ekran görüntüsü (projects.ts →
 * `postSlug`). Projesi ya da görseli olmayan yazıda konuya özgü çizim.
 *
 * `morph`: `post-${slug}` paylaşılan öğe geçişi (blog kartı ↔ yazı kapağı).
 * Bir sayfada bir ad yalnızca BİR öğede olur; dizinde satır küçük görseli,
 * yazıda kapak taşır. Ana sayfadaki Son Yazılar taşımaz.
 */
type Variant = 'hero' | 'feature' | 'thumb'

/* Küçük görseller de artık telefonda görünür. 44rem'lik kahraman
   kopyasını her satırda indirmemek için boyutlar yuvaya göre. */
const SIZES: Record<Variant, string> = {
  hero: '(min-width: 47rem) 44rem, 100vw',
  feature: '(min-width: 88rem) 40rem, (min-width: 60rem) 46vw, 94vw',
  thumb: '(min-width: 88rem) 15rem, (min-width: 40rem) 18vw, 5rem',
}

export function PostCover({
  post,
  variant,
  morph = true,
  priority = false,
  className,
}: {
  post: BlogPost
  variant: Variant
  morph?: boolean
  priority?: boolean
  className?: string
}) {
  const found = postShot(post.slug)
  /* Satır küçük görseli süs: başlık hemen yanında, ekran okuyucuya ikinci
     kez söylenmez. */
  const alt = variant === 'thumb' || !found ? '' : `${found.project.title} arayüzünün ekran görüntüsü`

  const cover = (
    <div
      className={cx(
        'post-cover relative overflow-hidden border border-line',
        found && found.shot.width / found.shot.height > 1.7 ? 'aspect-video' : 'aspect-[16/10]',
        variant === 'thumb' ? 'rounded-button' : 'rounded-card',
        className,
      )}
      data-variant={variant}
      data-kind={found ? 'shot' : 'type'}
    >
      {found ? (
        <ThemedImage
          {...found.shot}
          alt={alt}
          sizes={SIZES[variant]}
          priority={priority}
          theme={priority ? DEFAULT_THEME : undefined}
          className="size-full object-cover object-top"
        />
      ) : (
        <PostArt post={post} />
      )}
    </div>
  )

  if (!morph) return cover
  return (
    <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
      {cover}
    </ViewTransition>
  )
}
