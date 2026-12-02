'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { ArchivePrint, StudioEdition } from '@/lib/woodblock-gallery'

import { useId, useRef, useState } from 'react'
import Image from 'next/image'
import styles from './WoodblockCollection.module.css'

const vintagePrints = [
  { title: 'The Sterling Project', img: '/images/commissions/sterling-project.jpg' },
  { title: 'Japanese Woodblocks', img: '/images/woodblocks/72263d_7f7cb930.jpg' },
]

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
  pageHeading: boolean
  year: string
  years: number[]
  prints: ArchivePrint[]
  studioEditions: StudioEdition[]
  shopifyStudio: boolean
}

export default function WoodblockCollection({ pageHeading, year, years, prints, studioEditions, shopifyStudio }: Props) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const router = useRouter()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const slides = prints.filter(print => Boolean(print.src))
  const activePrint = activeIndex === null ? undefined : slides[activeIndex]
  const Heading = pageHeading ? 'h1' : 'h2'
  const SectionHeading = pageHeading ? 'h2' : 'h3'

  function moveSlide(direction: number) {
    setActiveIndex(index => index === null ? null : (index + direction + slides.length) % slides.length)
  }

  return (
    <section aria-labelledby={`${id}-heading`}>
      <div className={styles.feature}>
        <div>
          <Heading id={`${id}-heading`} className={styles.title}>{year ? `Woodblocks from ${year}` : 'Browse Woodblocks by Year'}</Heading>
          <label className={styles.filter}>
            Choose a year
            <select value={year} onChange={event => {
              const selected = event.target.value
              router.push(selected ? `/woodblocks/${selected}` : '/woodblocks')
            }}>
              <option value="">Overview</option>
              {years.map(value => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          <nav aria-label="Woodblock archive years" className={styles.yearLinks}>
            {year && <Link href="/woodblocks">Overview</Link>}
            {years.map(value => (
              <Link key={value} href={`/woodblocks/${value}`} prefetch={false} aria-current={String(value) === year ? 'page' : undefined}>
                {value}
              </Link>
            ))}
          </nav>
        </div>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element -- Responsive WebP files are generated at build time. */}
          <img
            src={previewUrl('/images/woodblocks/storms-passing.webp', 384)}
            srcSet={`${previewUrl('/images/woodblocks/storms-passing.webp', 384)} 384w, ${previewUrl('/images/woodblocks/storms-passing.webp', 600)} 600w`}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            alt="The Ranchos de Taos mission beneath a clearing storm"
            width={600}
            height={905}
            sizes="(max-width: 444px) calc(100vw - 64px), 380px"
          />
          <figcaption><cite>Storm’s Passing</cite>, Woodblock, 18 × 12 in.</figcaption>
        </figure>
      </div>

      <hr className="dc-rule" />

      {year === '2016' && (
        <p>
          <a href="https://www.dcartpress.com/_files/ugd/72263d_263614916ae14ae2920c3bc25e6593ac.pdf">
            Original 2016 price list (PDF)
          </a>
        </p>
      )}
      <p role="status">
        {prints.length === 0 && `Prints for ${year} are coming soon.`}
      </p>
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

      <hr className="dc-rule" />
      <SectionHeading className={styles.sectionTitle}>Studio Editions</SectionHeading>
      <div className="art-grid">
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

      <hr className="dc-rule" />
      <SectionHeading className={styles.sectionTitle}>Vintage Prints</SectionHeading>
      <div className="art-grid">
        {vintagePrints.map(({ title, img }) => (
          <div key={img} className="art-card">
            <Image src={img} alt={title} width={300} height={220} style={{ width: '100%', height: 'auto', display: 'block' }} />
            <h4>{title}</h4>
          </div>
        ))}
      </div>
    </section>
  )
}
