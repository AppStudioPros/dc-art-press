'use client'

import { useSearchParams } from 'next/navigation'
import type { ArchivePrint } from '@/lib/woodblock-gallery'
import { inStockFirst } from '@/lib/store'
import { sacredGroundGallery } from '@/lib/print-galleries'
import { woodblockSections } from './woodblockYears'
import { useId } from 'react'
import ProductGrid, { useCatalog } from './ProductGrid'
import WoodblockPrintGrid from './WoodblockPrintGrid'
import styles from './WoodblockCollection.module.css'

// Sold-out editions identified in the original 2015 gallery and 2017 price list.
const historicalSellouts = new Set([
  'woodblock-2015-mountain-cathedral',
  'woodblock-2015-gnarled-aspen',
  'woodblock-2015-gilded-adobe-at-trampas',
  'woodblock-2017-gorge-trail',
  'woodblock-2017-moon-over-gorge',
  'woodblock-2017-wild-horses-below-mt-blanca',
  'woodblock-2018-bear-clouds',
  'woodblock-2018-middle-of-the-earth',
])

const options = [
  woodblockSections[0],
  { value: 'all', label: 'All Woodblocks' },
  ...woodblockSections.slice(1),
]

export default function WoodblockCollection({ archive }: { archive: ArchivePrint[] }) {
  const id = useId()
  const catalog = useCatalog()
  const requestedYear = useSearchParams().get('year')
  const selected = options.find(option => option.value === requestedYear) ?? options[0]
  const all = selected.value === 'all'
  const sections = woodblockSections.filter(section => all || section.value === selected.value)
  const year = Number(selected.value)
  const group = year ? `Woodblocks ${year}` : selected.label
  const listings = sections.flatMap(section => catalog[section.handle] ?? [])
  const gallery = all || selected.value === 'sacred-ground' ? sacredGroundGallery : []
  const missing = sections.some(section => !catalog[section.handle])
  const products = inStockFirst(listings.map(product => {
    if (!product.variants.length && historicalSellouts.has(product.handle)) return { ...product, soldOut: true }
    return product
  }))
  const prints = year && missing ? archive.filter(print => print.year === year) : []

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
        <p>I carve my designs into wood and print them by hand, building the image one color at a time. Browse my Studio Editions, explore Sacred Ground or choose a year to see earlier work.</p>
        <label className={styles.filter}>
          Browse
          <select value={selected.value} onChange={event => browse(event.target.value)}>
            {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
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
      {missing && (products.length > 0 || gallery.length > 0) && <p role="status">Some prints are temporarily unavailable. Please try again shortly.</p>}
      <ProductGrid key={selected.value} group={group} products={missing && !products.length ? null : products} gallery={gallery}
        fallback={prints.length ? <WoodblockPrintGrid prints={prints} /> : undefined} />
    </section>
  )
}
