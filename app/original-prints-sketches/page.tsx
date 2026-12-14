import type { Metadata } from 'next'
import { printTabs, tabMetadata } from '@/lib/categories'
import StoreCatalog from '@/components/StoreCatalog'
import { woodblockSections } from '@/components/woodblockYears'
import OriginalPrintsContent from './OriginalPrintsContent'
import WoodblockGallery from '@/components/WoodblockGallery'

export async function generateMetadata({ searchParams }: PageProps<'/original-prints-sketches'>): Promise<Metadata> {
  const { tab } = await searchParams
  return {
    ...tabMetadata('/original-prints-sketches', 'Original Prints & Sketches', printTabs, tab),
    description: 'Browse Studio Edition woodblocks, annual woodblock galleries, serigraphs, etchings and watercolors by Leon Loughridge, and explore his vintage woodblock collections.',
  }
}

export default function OriginalPrintsPage() {
  return (
    <StoreCatalog handles={[
      ...woodblockSections.map(section => section.handle),
      'serigraphs', 'etchings', 'watercolor-sketches-for-sale',
    ]}>
      <OriginalPrintsContent woodblocks={<WoodblockGallery />} />
    </StoreCatalog>
  )
}
