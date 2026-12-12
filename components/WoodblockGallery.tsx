import WoodblockCollection from './WoodblockCollection'
import { woodblockYears } from './woodblockYears'
import { localArchive } from '@/lib/woodblock-gallery'

export default function WoodblockGallery() {
  return <WoodblockCollection years={woodblockYears} archive={localArchive} />
}
