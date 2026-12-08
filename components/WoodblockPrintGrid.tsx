'use client'

import { useId } from 'react'
import ItemPreview from './ItemPreview'
import type { ArchivePrint } from '@/lib/woodblock-gallery'
import { woodblockImageAtWidth } from '@/lib/woodblock-images'
import styles from './WoodblockCollection.module.css'

const thumbnailSizes = '(max-width: 600px) calc((100vw - 94px) / 2), (max-width: 1080px) calc((100vw - 160px) / 3), 308px'

type Props = {
  prints: ArchivePrint[]
  label?: string
  showNotes?: boolean
}

function imageDescription(print: ArchivePrint) {
  return print.imageAlt || (print.year ? `${print.title}, woodblock print by Leon Loughridge` : print.title)
}

export default function WoodblockPrintGrid({ prints, label = 'Woodblock slideshow', showNotes = false }: Props) {
  const id = useId()

  return (
    <div className={styles.grid}>
      {prints.map((print, index) => (
        <ItemPreview
          key={`${print.title}-${print.src ?? index}`}
          className={styles.thumbnail}
          group={label}
          title={print.title}
          src={print.src}
          alt={imageDescription(print)}
          details={print.year ? [
            'Woodblock', print.year, print.dimensions, print.editionSize && `Edition of ${print.editionSize}`, print.technique, print.series,
          ].filter(Boolean).join(' · ') : undefined}
          description={print.note}
          aria-describedby={showNotes && print.note ? `${id}-note-${index}` : undefined}
        >
          <span className={styles.thumbnailImage}>
            {print.src
              ? (
                // eslint-disable-next-line @next/next/no-img-element -- Responsive WebP files are generated at build time.
                <img
                  src={woodblockImageAtWidth(print.src, 320)}
                  srcSet={`${woodblockImageAtWidth(print.src, 320)} 320w, ${woodblockImageAtWidth(print.src, 640)} 640w`}
                  sizes={thumbnailSizes}
                  alt={imageDescription(print)}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              )
              : <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '0.65rem', color: '#888', fontStyle: 'italic', padding: '0.5rem', textAlign: 'center', background: '#ede9e0' }}>Image coming soon</span>
            }
          </span>
          <span>{print.title}</span>
          {showNotes && print.note && <span id={`${id}-note-${index}`} className={styles.printNote}>{print.note}</span>}
          {print.series && <span style={{ fontSize: '0.65rem', color: 'var(--accent)', display: 'block' }}>{print.series}</span>}
        </ItemPreview>
      ))}
    </div>
  )
}
