import type { Metadata } from 'next'
import StoreCatalog from '@/components/StoreCatalog'
import { woodblockYears } from '@/components/woodblockYears'
import OriginalPrintsContent from './OriginalPrintsContent'
import WoodblockGallery from '@/components/WoodblockGallery'

export const metadata: Metadata = {
  title: 'Original Prints & Sketches',
  description: 'Browse Studio Edition woodblocks, annual woodblock galleries, serigraphs, etchings and watercolors by Leon Loughridge, and explore his vintage woodblock collections.',
  alternates: { canonical: '/original-prints-sketches' },
}

export default function OriginalPrintsPage() {
  return (
    <StoreCatalog handles={[
      'studio-edition-woodblocks', 'woodblocks', 'woodblocks-sacred-ground', ...woodblockYears.map(year => `woodblocks-${year}`),
      'the-sterling-project', 'japanese-woodblocks', 'serigraphs', 'etchings',
      'watercolor-sketches-for-sale', 'watercolors-page-gallery', 'watercolors-gallery',
    ]}>
      <OriginalPrintsContent woodblocks={<WoodblockGallery />} />
    </StoreCatalog>
  )
}
