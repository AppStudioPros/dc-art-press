import type { Metadata } from 'next'
import { printTabs, tabMetadata } from '@/lib/categories'
import StoreCatalog from '@/components/StoreCatalog'
import { woodblockSections } from '@/components/woodblockYears'
import OriginalPrintsContent from './OriginalPrintsContent'
import WoodblockCollection from '@/components/WoodblockCollection'
import { localArchive } from '@/lib/woodblock-gallery'

export async function generateMetadata({ searchParams }: PageProps<'/original-prints-sketches'>): Promise<Metadata> {
  const { tab } = await searchParams
  return {
    ...tabMetadata('/original-prints-sketches', 'Original Prints & Sketches', printTabs, tab),
    description: 'Browse Studio Editions, Sacred Ground, woodblocks by year, serigraphs, etchings and watercolor sketches by Leon Loughridge.',
  }
}

export default function OriginalPrintsPage() {
  return (
    <StoreCatalog handles={[
      ...woodblockSections.map(section => section.handle),
      'serigraphs', 'etchings', 'watercolor-sketches-for-sale',
    ]}>
      <OriginalPrintsContent woodblocks={<WoodblockCollection archive={localArchive} />} />
    </StoreCatalog>
  )
}
