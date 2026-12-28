import { CommissionContactProvider } from '@/components/site-settings/CommissionContact'
import { getSiteSettings } from '@/lib/site-settings/server'
import { visible } from '@/lib/site-settings/model'
import type { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import StoreCatalog from '@/components/StoreCatalog'
import PageHero from '@/components/PageHero'
import { moreTabs, tabMetadata } from '@/lib/categories'
import { printCollections } from './collections'
import MoreCollections from './MoreCollections'

export async function generateMetadata({ searchParams }: PageProps<'/a-bit-more'>): Promise<Metadata> {
  const { tab } = await searchParams
  return {
    ...tabMetadata('/a-bit-more', 'A Bit More', moreTabs, tab),
    description: 'Browse prints, drawings, booklets and ephemera from Dry Creek Art Press. Explore galleries of woodblocks, watercolors, commissioned artwork and vintage prints.',
  }
}

export default async function ABitMorePage({ searchParams }: PageProps<'/a-bit-more'>) {
  const { tab, collection } = await searchParams
  if (tab === 'collections' || (!tab && collection)) {
    const target = printCollections.some(item => item.handle === collection) ? 'prints-drawings' : 'galleries'
    const params = new URLSearchParams({ tab: target })
    if (typeof collection === 'string') params.set('collection', collection)
    permanentRedirect(`/a-bit-more?${params}#browse-more`)
  }

  const settings = await getSiteSettings()
  return (
    <>
      <PageHero title="A Bit More" subtitle="Ephemera, booklets, collected prints and galleries of Leon’s work." />
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <StoreCatalog handles={[
          'ephemera', 'booklets-publications', ...printCollections.map(item => item.handle),
        ]}>
          <CommissionContactProvider email={visible(settings.emails)[0]?.value} phone={visible(settings.phones)[0]?.value}>
            <MoreCollections />
          </CommissionContactProvider>
        </StoreCatalog>
      </div>
    </>
  )
}
