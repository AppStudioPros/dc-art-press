import StoreCatalog from '@/components/StoreCatalog'
import PageHero from '@/components/PageHero'
import type { Metadata } from 'next'
import MoreCollections from './MoreCollections'

export const metadata: Metadata = {
  title: 'A Bit More — Ephemera & Collections',
  description: 'Ephemera, booklets, calendars, and special collections from Dry Creek Art Press. Vintage Japanese prints, Pawel Kontny drawings, and more.',
}

export default function ABitMorePage() {
  return (
    <>
      <PageHero title="A Bit More" subtitle="Ephemera, collections, and the things that don't fit neatly anywhere else." accent="Dry Creek Art Press" />
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <StoreCatalog handles={[
          'ephemera', 'ephemera-store', 'booklets-publications', 'pawel-kontny-drawings', 'kondo-chihiro',
          '20th-century-prints-drawings', 'a-japanese-sketchbook', 'the-sterling-project', 'japanese-woodblocks',
        ]}>
          <MoreCollections />
        </StoreCatalog>
      </div>
    </>
  )
}
