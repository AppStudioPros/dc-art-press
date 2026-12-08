'use client'

import Image from 'next/image'
import { useId, useRef, useState } from 'react'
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
  const dialog = useRef<HTMLDialogElement>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const slides = prints.filter(print => Boolean(print.src))
  const activePrint = activeIndex === null ? undefined : slides[activeIndex]

  function moveSlide(direction: number) {
    setActiveIndex(index => index === null ? null : (index + direction + slides.length) % slides.length)
  }

  return (
    <>
      <div className={styles.grid}>
        {prints.map((print, index) => (
          <button
            key={`${print.title}-${print.src ?? index}`}
            className={styles.thumbnail}
            type="button"
            aria-label={print.src ? `Enlarge ${print.title}` : undefined}
            aria-describedby={showNotes && print.note ? `${id}-note-${index}` : undefined}
            aria-haspopup={print.src ? 'dialog' : undefined}
            disabled={!print.src}
            onClick={() => {
              if (!print.src) return
              setActiveIndex(slides.indexOf(print))
              dialog.current?.showModal()
            }}
            style={!print.src ? { cursor: 'default' } : undefined}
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
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={label}
        onClose={() => setActiveIndex(null)}
        onKeyDown={event => {
          if (slides.length < 2) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            moveSlide(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>Close</button>
        {activePrint?.src && (
          <>
            <figure>
              <div className={styles.slideImage}>
                <Image
                  src={activePrint.src.startsWith('https://') ? woodblockImageAtWidth(activePrint.src, 1600) : activePrint.src}
                  alt={imageDescription(activePrint)}
                  unoptimized={activePrint.src.startsWith('https://')}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 978px) calc(94vw - 26px), 894px"
                />
              </div>
              <figcaption aria-live="polite">
                <cite>{activePrint.title}</cite>
                {activePrint.year && (
                  <span>{[
                    'Woodblock',
                    activePrint.year,
                    activePrint.dimensions,
                    activePrint.editionSize && `Edition of ${activePrint.editionSize}`,
                    activePrint.technique,
                    activePrint.series,
                  ].filter(Boolean).join(' · ')}</span>
                )}
                {activePrint.note && <span>{activePrint.note}</span>}
              </figcaption>
            </figure>
            {slides.length > 1 && (
              <div className={styles.controls}>
                <button type="button" onClick={() => moveSlide(-1)}>Previous</button>
                <span aria-live="polite">{Number(activeIndex) + 1} of {slides.length}</span>
                <button type="button" onClick={() => moveSlide(1)}>Next</button>
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  )
}
