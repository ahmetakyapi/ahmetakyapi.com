import { Check, Info, Lightbulb, Link2, Quote, TriangleAlert } from 'lucide-react'
import type { CSSProperties } from 'react'
import { ThemedImage } from '@/components/ui/ThemedImage'
import type { Block } from '@/lib/content/types'
import { CodeBlock } from './CodeBlock'
import { Inline } from './Inline'
import { ArtBlock, BarsBlock, FeaturesBlock, RangeBlock, TimelineBlock } from './PostViz'
import type { PostSection } from './posts'

/**
 * Yazı gövdesi, SUNUCUDA çizilir. Eskiden bütün gövde bir istemci
 * bileşeninin içindeydi; yazının tamamı ve boyayıcı tarayıcıya JavaScript
 * olarak da iniyordu.
 *
 * Görünüm app/(site)/blog/blog.css içinde ve yalnızca `data-block` /
 * `data-part` kancalarını okur; burada yerleşim sınıfı yok. Tek hat:
 * gövde, başlıklar ve yüzeyler (kod, tablo, rakam, karşılaştırma, not)
 * okuma sütununun aynı sol kenarından başlar.
 */
export function PostBody({ blocks, sections }: { blocks: Block[]; sections: Map<number, PostSection> }) {
  return (
    <div className="post-prose">
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} section={sections.get(index)} />
      ))}
    </div>
  )
}

const CALLOUT = {
  tip: { label: 'İpucu', Icon: Lightbulb },
  info: { label: 'Bilgi', Icon: Info },
  warning: { label: 'Dikkat', Icon: TriangleAlert },
} as const

function BlockView({ block, section }: { block: Block; section?: PostSection }) {
  switch (block.type) {
    case 'lead':
      return (
        <p data-block="lead">
          <Inline text={block.text} />
        </p>
      )

    case 'p':
      return (
        <p>
          <Inline text={block.text} />
        </p>
      )

    case 'h2':
      return (
        /* Bölüm numarası CSS sayacından (blog.css). Satırın sağında
           bölümün bağlantısı: JavaScript'le tıklayınca adres panoya
           kopyalanır (HeadingAnchors), JavaScript yoksa düz çapa.
           Başlığın erişilebilir adı yalnız metni (`aria-labelledby`):
           bağlantı başlığın içinde olduğu için ekran okuyucunun başlık
           listesinde her bölüm "… Bu bölümün bağlantısını kopyala" diye
           okunuyordu. */
        section ? (
          <h2 id={section.id} tabIndex={-1} aria-labelledby={`${section.id}--baslik`}>
            <span id={`${section.id}--baslik`}>
              <Inline text={block.text} />
            </span>
            <SectionAnchor id={section.id} />
          </h2>
        ) : (
          <h2>
            <Inline text={block.text} />
          </h2>
        )
      )

    case 'h3':
      return (
        <h3>
          <Inline text={block.text} />
        </h3>
      )

    case 'code':
      return <CodeBlock lang={block.lang} text={block.text} file={block.file} />

    case 'figure':
      return (
        <figure data-block="figure">
          {block.video ? (
            <video
              controls
              playsInline
              muted
              loop
              preload="none"
              poster={block.src}
              width={block.width}
              height={block.height}
              aria-label={block.alt}
              src={block.video}
            />
          ) : (
            <ThemedImage light={block.src} alt={block.alt} width={block.width} height={block.height} />
          )}
          <figcaption><Inline text={block.caption} /></figcaption>
        </figure>
      )

    case 'ul':
      return (
        <ul data-block="list">
          {block.items.map((item, i) => (
            <li key={i}>
              <span data-part="marker" aria-hidden="true">
                <span />
              </span>
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ul>
      )

    case 'ol':
      return (
        <ol data-block="list" data-ordered="">
          {block.items.map((item, i) => (
            <li key={i}>
              <span data-part="marker" aria-hidden="true">
                {i + 1}.
              </span>
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ol>
      )

    case 'callout': {
      const { label, Icon } = CALLOUT[block.variant]
      return (
        <div data-block="callout" data-variant={block.variant} role="note">
          <p data-part="label">
            <Icon aria-hidden="true" />
            {label}
          </p>
          <p>
            <Inline text={block.text} />
          </p>
        </div>
      )
    }

    case 'quote':
      return (
        <blockquote data-block="quote">
          <Quote aria-hidden="true" />
          <p>
            <Inline text={block.text} />
          </p>
        </blockquote>
      )

    case 'table':
      return (
        /* Telefonda (640 px altı) her satır bir kart olur: satır başlığı
           üstte, her değer kendi sütun etiketiyle (`data-label`) altında.
           Yatay kaydırma yok (4 Ekim 2026: "dikeyde tablolar kaymadan
           okunsun"; üç sütunlu tablo 480 piksele zorlanıyordu). Kart
           düzeninde `display` değiştiği için tablo rolleri açıkça yazılı;
           Safari aksi halde tablo anlamını düşürür. Geniş ekranda tablo
           kayabilir. Kısa hücreler (`data-short`) bölünmez: "%92,3" iki satıra
           düşüyordu (23 Aralık 2026). Sayı karşılaştırması tabloya değil
           `bars` ya da `range` bloğuna yazılır. */
        <div
          data-block="table"
          role="region"
          aria-label={`Tablo: ${block.head.join(', ')}`}
          tabIndex={0}
          style={{ '--cols': block.head.length } as CSSProperties}
        >
          <table role="table">
            <thead role="rowgroup">
              <tr role="row">
                {block.head.map((cell) => (
                  <th key={cell} scope="col" role="columnheader">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {block.rows.map((row, ri) => (
                <tr key={ri} role="row">
                  {row.map((cell, ci) =>
                    ci === 0 ? (
                      <th key={ci} scope="row" role="rowheader">
                        <Inline text={cell} />
                      </th>
                    ) : (
                      <td key={ci} role="cell" data-label={block.head[ci]} data-short={cell.length <= 14 || undefined}>
                        <Inline text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'bars':
      return <BarsBlock block={block} />

    case 'range':
      return <RangeBlock block={block} />

    case 'timeline':
      return <TimelineBlock block={block} />

    case 'features':
      return <FeaturesBlock block={block} />

    case 'art':
      return <ArtBlock block={block} />

    case 'compare':
      return (
        <figure data-block="compare" className="post-viz" data-long={block.before.value.length > 40 || undefined}>
          {block.label ? (
            <figcaption data-part="label">
              <Inline text={block.label} />
            </figcaption>
          ) : null}
          <div data-part="pair">
            <div data-part="before">
              <p data-part="side">
                <Inline text={block.before.label} />
              </p>
              <p data-part="value">{block.before.value}</p>
            </div>
            <div data-part="after">
              <p data-part="side">
                <Inline text={block.after.label} />
              </p>
              <p data-part="value">{block.after.value}</p>
            </div>
          </div>
          {block.note ? (
            <p data-part="note">
              <Inline text={block.note} />
            </p>
          ) : null}
        </figure>
      )

    case 'steps':
      return (
        <ol data-block="steps">
          {block.items.map((item, i) => (
            <li key={item.title}>
              <span data-part="marker" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <p data-part="title">{item.title}</p>
                <p data-part="text">
                  <Inline text={item.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      )

    default:
      /* Yeni bir Block tipi eklenip burada ele alınmazsa TypeScript bu
         satırda hata verir; blok sessizce çizilmeden kaybolmasın. */
      return assertNever(block)
  }
}

function assertNever(value: never): never {
  throw new Error(`Bilinmeyen blok tipi: ${JSON.stringify(value)}`)
}

/**
 * Bölüm bağlantısı: başlığın ilk satırının sağ ucunda (blog.css → `.post-anchor`). Başlık metninin akışına girmez;
 * uzun başlıkta tek başına alt satıra düşen bir ikon olmaz.
 */
function SectionAnchor({ id }: { id: string }) {
  return (
    <a href={`#${id}`} className="post-anchor" data-anchor="" aria-label="Bu bölümün bağlantısını kopyala">
      <Link2 aria-hidden="true" data-part="idle" />
      <Check aria-hidden="true" data-part="done" />
      <span data-part="tip" aria-hidden="true">
        Bağlantı Kopyalandı
      </span>
      <span data-part="error" aria-hidden="true">
        Adres çubuğundan kopyala
      </span>
    </a>
  )
}
