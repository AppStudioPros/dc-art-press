import WoodblockCollection from './WoodblockCollection'
import { woodblockYears } from './woodblockYears'
import { getWoodblockGallery } from '@/lib/shopify-woodblocks'

export default async function WoodblockGallery() {
  const { archive, studio, shopifyStudio } = await getWoodblockGallery()
  const years = new Set(woodblockYears)
  for (const print of archive) {
    if (print.year) years.add(print.year)
  }

  return (
    <WoodblockCollection
      years={[...years].sort((a, b) => b - a)}
      archive={archive.filter(print => print.year)}
      studioEditions={studio}
      shopifyStudio={shopifyStudio}
    />
  )
}
