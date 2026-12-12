'use client'

import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import ItemPreview from '@/components/ItemPreview'
import ProductGrid, { useListings } from '@/components/ProductGrid'

const collections = [
  {
    handle: 'pawel-kontny-drawings',
    title: 'Pawel Kontny Drawings', desc: 'A collection of drawings by Pawel Kontny.',
    img: '/images/book-previews/pawel-kontny-drawings.webp', alt: 'Ink sketch by Pawel Kontny',
  },
  {
    handle: 'kondo-chihiro',
    title: 'Kondo Chihiro', desc: 'Prints and works by Kondo Chihiro.',
    img: '/images/collections/kondo-chihiro.jpg', alt: 'Kondo Chihiro figure sketch with a red seal',
  },
  {
    handle: '20th-century-prints-drawings',
    title: '20th Century Prints & Drawings', desc: 'Collected prints and drawings from the 20th century.',
    img: '/images/books/rdavey.jpg', alt: 'Randall Davey etching of jockeys on racehorses',
  },
  {
    handle: 'a-japanese-sketchbook',
    title: 'A Japanese Sketchbook', desc: 'A sketchbook of Japanese imagery and study.',
    img: '/images/books/js-book.jpg', alt: 'Japanese sketchbook cover with brush lettering and a mountain illustration',
  },
  {
    handle: 'the-sterling-project',
    title: 'The Sterling Project', desc: 'Prints from The Sterling Project series.',
    img: '/images/collections/sterling-project.jpg', alt: 'Woodblock print from The Sterling Project series',
  },
  {
    handle: 'japanese-woodblocks',
    title: 'Japanese Woodblocks (1820–1960)', desc: 'Vintage Japanese woodblock prints from the collection.',
    img: '/images/collections/hirosada.jpg', alt: 'Woodblock portrait of a kabuki actor in a red collar by Utagawa Hirosada',
  },
]


export default function MoreCollections() {
  const selected = useSearchParams().get('collection')
  const active = collections.find(item => item.handle === selected)
  const products = useListings(...(active ? [active.handle] : ['ephemera', 'ephemera-store', 'booklets-publications']))
  const group = active?.title ?? 'Ephemera'

  function browse(handle?: string) {
    const url = new URL(window.location.href)
    if (handle) url.searchParams.set('collection', handle)
    else url.searchParams.delete('collection')
    window.history.pushState(null, '', url)
    document.getElementById('collection-title')?.focus()
  }

  return (
    <>
      <h2 id="collection-title" tabIndex={-1} style={{ scrollMarginTop: '6rem', fontSize: '1.5rem', marginBottom: '1rem' }}>{group}</h2>
      {active && <button className="collection-link" type="button" onClick={() => browse()}>← All collections and ephemera</button>}
      <ProductGrid key={group} products={products} group={group} compact={!active} />
      <hr className="dc-rule" />
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Collections</h2>
      <p style={{ marginBottom: '1.5rem' }}>Over the years, Leon has collected prints from various sources. As he says, they have found him.</p>
      <div className="art-grid">
        {collections.map(item => (
          <div key={item.handle} className="art-card">
            <ItemPreview group="Collections" title={item.title} src={item.img} alt={item.alt} description={item.desc}>
              <Image src={item.img} alt={item.alt} width={300} height={220} />
            </ItemPreview>
            <button type="button" className="collection-link" onClick={() => browse(item.handle)}>{item.title}</button>
            <p className="dims">{item.desc}</p>
          </div>
        ))}
      </div>
    </>
  )
}
