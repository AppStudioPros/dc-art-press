'use client'

import { useSearchParams } from 'next/navigation'
import type { ArchivePrint } from '@/lib/woodblock-gallery'

import { useId } from 'react'
import ProductGrid, { useListings } from './ProductGrid'
import WoodblockPrintGrid from './WoodblockPrintGrid'
import styles from './WoodblockCollection.module.css'

type Props = {
  years: number[]
  archive: ArchivePrint[]
}

export default function WoodblockCollection({ years, archive }: Props) {
  const id = useId()
  const requestedYear = useSearchParams().get('year')
  const year = years.find(value => String(value) === requestedYear)
  const prints = year ? archive.filter(print => print.year === year) : []

  const options = [
    { value: '', handle: 'studio-edition-woodblocks', label: 'Studio Editions' },
    { value: 'all', handle: 'woodblocks', label: 'All Woodblocks' },
    { value: 'sacred-ground', handle: 'woodblocks-sacred-ground', label: 'Sacred Ground' },
    ...years.map(value => ({ value: String(value), handle: `woodblocks-${value}`, label: String(value) })),
  ]
  const selected = options.find(option => option.value === requestedYear) ?? options[0]
  const products = useListings(selected.handle)
  const group = year ? `Woodblocks ${year}` : selected.label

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
      <ProductGrid key={selected.handle} group={group} products={products}
        fallback={prints.length ? <WoodblockPrintGrid prints={prints} /> : undefined} />
    </section>
  )
}
