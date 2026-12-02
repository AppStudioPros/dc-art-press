import type { Metadata } from 'next'
import WoodblockGallery from '@/components/WoodblockGallery'

export const metadata: Metadata = {
  title: 'Woodblocks',
  description: 'Hand printed reduction woodblocks in small editions by Leon Loughridge using the Japanese Moku Hanga technique. Available prints from Dry Creek Art Press, Denver Colorado.',
}

export default function WoodblocksPage() {
  return (
    <div className="page-wrap" style={{ padding: '2rem' }}>
      <WoodblockGallery pageHeading />
    </div>
  )
}
