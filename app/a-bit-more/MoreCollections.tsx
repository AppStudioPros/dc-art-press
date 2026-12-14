'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import CategoryTabs from '@/components/CategoryTabs'
import GalleryGrid from '@/components/GalleryGrid'
import WoodblockPrintGrid from '@/components/WoodblockPrintGrid'
import ItemPreview from '@/components/ItemPreview'
import ProductGrid, { useListings } from '@/components/ProductGrid'
import styles from '@/components/WoodblockCollection.module.css'
import { moreTabs } from '@/lib/categories'
import { WatercolorGallery } from '@/components/WatercolorListings'
import CommissionProjects from './CommissionProjects'
import { galleries, printCollections } from './collections'

type Gallery = (typeof galleries)[number]
type PrintCollection = (typeof printCollections)[number]

function PrintListings({ collection }: { collection: PrintCollection }) {
  const products = useListings(collection.handle)
  return <ProductGrid products={products} group={collection.title} />
}

function CollectionItems({ active }: { active: Gallery | PrintCollection }) {
  switch (active.handle) {
    case 'commissions':
      return <CommissionProjects />
    case 'watercolors':
      return <WatercolorGallery />
    case 'a-japanese-sketchbook':
    case 'woodblocks':
      return (
        <>
          <p className={styles.intro}>{active.desc}</p>
          <GalleryGrid works={active.artwork} group={active.title} />
        </>
      )
    case 'the-sterling-project':
    case 'japanese-woodblocks':
      return (
        <>
          <p className={styles.intro}>{active.introduction}</p>
          <WoodblockPrintGrid prints={active.artwork} label={active.title} showNotes />
        </>
      )
    default:
      return <PrintListings collection={active} />
  }
}

function Collections({ tab }: { tab: 'Prints & Drawings' | 'Galleries' }) {
  const isGallery = tab === 'Galleries'
  const collections = isGallery ? galleries : printCollections
  const selected = useSearchParams().get('collection')
  const active = collections.find(item => item.handle === selected)
  const picker = useRef<HTMLSelectElement>(null)

  function browse(handle: string) {
    const url = new URL(window.location.href)
    if (handle) url.searchParams.set('collection', handle)
    else url.searchParams.delete('collection')
    window.history.pushState(null, '', url)
    if (picker.current !== document.activeElement) {
      picker.current?.focus({ preventScroll: true })
      document.getElementById('browse-more')?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }

  return (
    <>
      <header className={styles.intro}>
        <h2 className={styles.title}>{tab}</h2>
        <p>{isGallery
          ? 'Explore Leon’s artwork, commissioned projects and collection of vintage prints.'
          : 'Over the years, Leon has collected prints from various sources. As he says, they have found him.'}</p>
        <label className={styles.filter}>
          Browse
          <select ref={picker} value={active?.handle ?? ''} onChange={event => browse(event.target.value)}>
            <option value="">All {tab}</option>
            {collections.map(item => <option key={item.handle} value={item.handle}>{item.title}</option>)}
          </select>
        </label>
      </header>
      <hr className="dc-rule" />
      {active ? (
        <CollectionItems key={active.handle} active={active} />
      ) : (
        <div className="art-grid">
          {collections.map(item => (
            <div key={item.handle} className="art-card">
              <ItemPreview group={tab} title={item.title} src={item.img} alt={item.alt} description={item.desc}>
                <Image src={item.img} alt={item.alt} width={300} height={220} />
              </ItemPreview>
              <button type="button" className="collection-link" onClick={() => browse(item.handle)}>{item.title}</button>
              <p className="dims">{item.desc}</p>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function Publications({ tab }: { tab: 'Ephemera' | 'Booklets & Publications' }) {
  const ephemera = useListings('ephemera', 'ephemera-store')
  const booklets = useListings('booklets-publications')
  // The store's broader ephemera collection also includes the booklets.
  const bookletHandles = new Set(booklets?.map(item => item.handle))
  const products = tab === 'Ephemera'
    ? ephemera?.filter(item => !bookletHandles.has(item.handle)) ?? null
    : booklets

  return (
    <>
      <header className={styles.intro}>
        <h2 className={styles.title}>{tab}</h2>
      </header>
      <hr className="dc-rule" />
      <ProductGrid key={tab} products={products} group={tab} compact />
    </>
  )
}

export default function MoreCollections() {
  return (
    <CategoryTabs tabs={moreTabs} label="A Bit More categories" id="browse-more" panelId="more-panel">
      {tab => tab === 'Galleries' || tab === 'Prints & Drawings' ? <Collections tab={tab} /> : <Publications tab={tab} />}
    </CategoryTabs>
  )
}
