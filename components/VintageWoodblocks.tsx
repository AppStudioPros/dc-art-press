'use client'

import { useSearchParams } from 'next/navigation'
import { japaneseWorks, sterlingWorks } from '@/lib/vintage-woodblocks'
import ProductGrid, { useListings } from './ProductGrid'
import WoodblockPrintGrid from './WoodblockPrintGrid'
import galleryStyles from './WoodblockCollection.module.css'
import styles from './VintageWoodblocks.module.css'

const collections = [
  {
    id: 'sterling',
    title: 'The Sterling Project',
    description: 'In 1936, Colorado artists began a two-year WPA project depicting the state’s history in woodblock prints. These 13 prints from Leon and Joan Loughridge’s collection measure 12½ × 17½ inches. The project folder is the last item in the gallery.',
    works: sterlingWorks,
  },
  {
    id: 'japanese',
    title: 'Japanese Woodblocks',
    description: 'In these prints from Leon Loughridge’s collection, the artist designed the image, the engraver carved the blocks, and the printer brought the colors together on paper.',
    works: japaneseWorks,
  },
] as const

export default function VintageWoodblocks() {
  const selected = useSearchParams().get('collection')
  const collection = collections.find(item => item.id === selected) ?? collections[0]

  const products = useListings(collection.id === 'sterling' ? 'the-sterling-project' : 'japanese-woodblocks')
  const ordered = products?.slice().sort((a, b) =>
    Number(a.handle === 'the-sterling-project-project-folder') - Number(b.handle === 'the-sterling-project-project-folder')
  )

  function selectCollection(id: typeof collections[number]['id']) {
    const url = new URL(window.location.href)
    if (id === 'sterling') url.searchParams.delete('collection')
    else url.searchParams.set('collection', id)
    window.history.replaceState(null, '', url)
  }

  return (
    <section aria-labelledby="vintage-heading">
      <header className={galleryStyles.intro}>
        <h2 id="vintage-heading" className={galleryStyles.title}>Vintage Woodblocks</h2>
        <p>These collections bring together woodblocks made in 1930s Colorado and historic prints from Japan.</p>
        <div className={styles.choices} role="group" aria-label="Browse vintage collections">
          {collections.map(({ id, title }) => (
            <button
              key={id}
              type="button"
              aria-pressed={collection.id === id}
              aria-controls="vintage-listings"
              onClick={() => selectCollection(id)}
            >
              {title}
            </button>
          ))}
        </div>
      </header>

      <hr className="dc-rule" />

      <section id="vintage-listings" aria-label={collection.title}>
        <p className={styles.description}>{collection.description}</p>
        <ProductGrid key={collection.id} group={collection.title} products={ordered ?? null}
          fallback={<WoodblockPrintGrid prints={collection.works} label={collection.title} showNotes />} />
      </section>
    </section>
  )
}
