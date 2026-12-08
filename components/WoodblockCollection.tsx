'use client'

import { useSearchParams } from 'next/navigation'
import type { ArchivePrint, StudioEdition } from '@/lib/woodblock-gallery'

import { useId, useRef, useState } from 'react'
import Image from 'next/image'
import styles from './WoodblockCollection.module.css'

const thumbnailSizes = '(max-width: 600px) calc((100vw - 94px) / 2), (max-width: 1080px) calc((100vw - 160px) / 3), 308px'

function previewUrl(source: string, width: number) {
  if (source.startsWith('https://')) {
    const url = new URL(source)
    url.searchParams.set('width', String(width))
    return url.toString()
  }

  return `${source.replace('/images/woodblocks/', '/images/woodblock-previews/')}-${width}.webp`
}

type Props = {
  years: number[]
  archive: ArchivePrint[]
  studioEditions: StudioEdition[]
  shopifyStudio: boolean
}

export default function WoodblockCollection({ years, archive, studioEditions, shopifyStudio }: Props) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const requestedYear = useSearchParams().get('year')
  const year = years.find(value => String(value) === requestedYear)
  const prints = year ? archive.filter(print => print.year === year) : []
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const slides = prints.filter(print => Boolean(print.src))
  const activePrint = activeIndex === null ? undefined : slides[activeIndex]
  function browse(value: string) {
    const url = new URL(window.location.href)
    if (value) url.searchParams.set('year', value)
    else url.searchParams.delete('year')
    window.history.replaceState(null, '', url)
  }

  function moveSlide(direction: number) {
    setActiveIndex(index => index === null ? null : (index + direction + slides.length) % slides.length)
  }

  return (
    <section aria-labelledby={`${id}-heading`}>
      <header className={styles.intro}>
        <h2 id={`${id}-heading`} className={styles.title}>Woodblocks</h2>
        <p>I carve my designs into wood and print them by hand, building the image one color at a time. Browse my Studio Editions or choose a year to explore earlier work.</p>
        <label className={styles.filter}>
          Browse
          <select value={year ?? ''} onChange={event => browse(event.target.value)}>
            <option value="">Studio Editions</option>
            {years.map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
      </header>

      <hr className="dc-rule" />

      {year === 2016 && (
        <p>
          <a href="https://www.dcartpress.com/_files/ugd/72263d_263614916ae14ae2920c3bc25e6593ac.pdf">
            Original 2016 price list (PDF)
          </a>
        </p>
      )}
      {year && prints.length === 0 && <p role="status">Prints for {year} are coming soon.</p>}
      {prints.length > 0 && (
        <div className={styles.grid}>
          {prints.map((print, index) => (
            <button
              key={`${print.title}-${print.src ?? index}`}
              className={styles.thumbnail}
              type="button"
              aria-label={print.src ? `Enlarge ${print.title}` : undefined}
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
                      src={previewUrl(print.src, 320)}
                      srcSet={`${previewUrl(print.src, 320)} 320w, ${previewUrl(print.src, 640)} 640w`}
                      sizes={thumbnailSizes}
                      alt={print.imageAlt || `${print.title}, woodblock print by Leon Loughridge`}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  )
                  : <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '0.65rem', color: '#888', fontStyle: 'italic', padding: '0.5rem', textAlign: 'center', background: '#ede9e0' }}>Image coming soon</span>
                }
              </span>
              <span>{print.title}</span>
              {print.series && <span style={{ fontSize: '0.65rem', color: 'var(--accent)', display: 'block' }}>{print.series}</span>}
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Woodblock slideshow"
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
                  src={activePrint.src.startsWith('https://') ? previewUrl(activePrint.src, 1600) : activePrint.src}
                  alt={activePrint.imageAlt || activePrint.title + ' by Leon Loughridge'}
                  unoptimized={activePrint.src.startsWith('https://')}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 978px) calc(94vw - 26px), 894px"
                />
              </div>
              <figcaption aria-live="polite">
                <cite>{activePrint.title}</cite>
                <span>{[
                  'Woodblock',
                  activePrint.year,
                  activePrint.dimensions,
                  activePrint.editionSize && `Edition of ${activePrint.editionSize}`,
                  activePrint.technique,
                  activePrint.series,
                ].filter(Boolean).join(' · ')}</span>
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

      {!year && (
        <div className="art-grid" role="region" aria-label="Studio Editions">
          {studioEditions.map(({ title, dims, edition, year, price, status, img, imageAlt, description }) => (
            <div key={title} className="art-card">
              {img
                ? <Image src={img.startsWith('https://') ? previewUrl(img, 640) : img} alt={imageAlt || title + ' by Leon Loughridge'} unoptimized={img.startsWith('https://')} width={300} height={220} style={{ width: '100%', height: 'auto', display: 'block' }} />
                : <div style={{ height: '180px', backgroundColor: 'var(--card-bg)' }} />}
              <h4>{title}</h4>
              {(dims || edition || year) && <p className="dims">{[dims, edition, year].filter(Boolean).join(' | ')}</p>}
              {description && <p className="dims">{description}</p>}
              {shopifyStudio
                ? <>
                    {price && status !== 'Out of Stock' ? <p className="price">${price}</p> : null}
                    <p className={status === 'Out of Stock' ? 'sold-out' : 'dims'}>{status === 'Available' ? 'Previously listed as available' : status}</p>
                  </>
                : status === 'Available' && price
                  ? <><p className="price">${price}</p><button className="buy-btn" type="button">Add to Cart</button></>
                  : <p className="sold-out">{status}</p>}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
