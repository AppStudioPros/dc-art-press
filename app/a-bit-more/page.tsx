import type { Metadata } from 'next'
import StoreCatalog from '@/components/StoreCatalog'
import PageHero from '@/components/PageHero'
import { moreTabs, tabMetadata } from '@/lib/categories'
import { collections } from './collections'
import MoreCollections from './MoreCollections'

export async function generateMetadata({ searchParams }: PageProps<'/a-bit-more'>): Promise<Metadata> {
  const { tab } = await searchParams
  return {
    ...tabMetadata('/a-bit-more', 'A Bit More', moreTabs, tab),
    description: 'Ephemera, booklets, calendars, and special collections from Dry Creek Art Press. Vintage Japanese prints, Pawel Kontny drawings, and more.',
  }
}

export default function ABitMorePage() {
  return (
    <>
      <PageHero title="A Bit More" subtitle="Ephemera, booklets, and prints and drawings from Leon’s collection." />
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <StoreCatalog handles={[
          'ephemera', 'ephemera-store', 'booklets-publications', ...collections.filter(item => !item.artwork).map(item => item.handle),
        ]}>
          <MoreCollections />
        </StoreCatalog>
      </div>
    </>
  )
}
