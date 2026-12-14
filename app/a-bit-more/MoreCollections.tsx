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
import { collections } from './collections'

function CollectionItems({ active }: { active: (typeof collections)[number] }) {
  const products = useListings(...(active.artwork ? [] : [active.handle]))
  if (!active.artwork) return <ProductGrid products={products} group={active.title} />
  if (active.handle === 'a-japanese-sketchbook') {
    return (
      <>
        <p className={styles.intro}>{active.desc}</p>
        <GalleryGrid works={active.artwork} group={active.title} />
      </>
    )
  }
  return <WoodblockPrintGrid prints={active.artwork} label={active.title} showNotes />
}

function Collections() {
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
        <h2 className={styles.title}>Collections</h2>
        <p>Over the years, Leon has collected prints from various sources. As he says, they have found him.</p>
        <label className={styles.filter}>
          Browse
          <select ref={picker} value={active?.handle ?? ''} onChange={event => browse(event.target.value)}>
            <option value="">All Collections</option>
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
              <ItemPreview group="Collections" title={item.title} src={item.img} alt={item.alt} description={item.desc}>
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
      {tab => tab === 'Collections' ? <Collections /> : <Publications tab={tab} />}
    </CategoryTabs>
  )
}
