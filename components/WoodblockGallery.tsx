import { woodblockEditions } from '@/lib/shopify'
import { localArchive } from '@/lib/woodblock-gallery'
import WoodblockCollection from './WoodblockCollection'

export default async function WoodblockGallery() {
  const editions = await woodblockEditions()
  return <WoodblockCollection archive={localArchive} editions={editions} />
}
