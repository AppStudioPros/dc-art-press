'use client'

import { useSearchParams } from 'next/navigation'
import type { ArchivePrint, StudioEdition } from '@/lib/woodblock-gallery'

import { useId } from 'react'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'
import { woodblockImageAtWidth } from '@/lib/woodblock-images'
import WoodblockPrintGrid from './WoodblockPrintGrid'
import styles from './WoodblockCollection.module.css'

type Props = {
  years: number[]
  archive: ArchivePrint[]
  studioEditions: StudioEdition[]
  shopifyStudio: boolean
}

export default function WoodblockCollection({ years, archive, studioEditions, shopifyStudio }: Props) {
  const id = useId()
  const requestedYear = useSearchParams().get('year')
  const year = years.find(value => String(value) === requestedYear)
  const prints = year ? archive.filter(print => print.year === year) : []

  function browse(value: string) {
    const url = new URL(window.location.href)
    if (value) url.searchParams.set('year', value)
    else url.searchParams.delete('year')
    window.history.replaceState(null, '', url)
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
      {year && prints.length === 0 && <p role="status">No prints for {year}.</p>}
      {prints.length > 0 && <WoodblockPrintGrid key={year} prints={prints} />}

      {!year && (
        <div className="art-grid" role="region" aria-label="Studio Editions">
          {studioEditions.map(({ title, dims, edition, year, price, status, img, imageAlt, description }) => {
            const editionDetails = [dims, edition, year].filter(Boolean).join(' | ')
            const inquire = status === 'Availability to confirm' || (shopifyStudio && status === 'Available')
            const showPrice = price && (shopifyStudio ? status !== 'Out of Stock' : status === 'Available')
            const priceLabel = showPrice ? `$${price}` : undefined
            const details = [editionDetails, priceLabel, inquire ? undefined : status].filter(Boolean).join(' · ')
            const alt = imageAlt || `${title} by Leon Loughridge`
            const remote = img?.startsWith('https://')

            return (
              <div key={title} className="art-card">
                {img ? (
                  <>
                    <ItemPreview group="Studio Editions" title={title} src={img} alt={alt} details={details} description={description}>
                      <Image src={remote ? woodblockImageAtWidth(img, 640) : img} alt={alt} unoptimized={remote} width={300} height={220} style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </ItemPreview>
                    <h4>{title}</h4>
                  </>
                ) : (
                  <h4><ItemPreview group="Studio Editions" title={title} details={details} description={description}>{title}</ItemPreview></h4>
                )}
                {editionDetails && <p className="dims">{editionDetails}</p>}
                {description && <p className="dims">{description}</p>}
                {priceLabel && <p className="price">{priceLabel}</p>}
                {inquire ? (
                  <a className="dims" href={`mailto:Leon@DCArtPress.com?subject=${encodeURIComponent(title)}`} style={{ textDecoration: 'underline' }}>Ask about availability</a>
                ) : priceLabel ? (
                  <button className="buy-btn" type="button">Add to Cart</button>
                ) : (
                  <p className="sold-out">{status}</p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
