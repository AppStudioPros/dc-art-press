import { notFound } from 'next/navigation'
import WoodblockCollection from './WoodblockCollection'
import { woodblockYears } from './woodblockYears'
import { getWoodblockGallery } from '@/lib/shopify-woodblocks'

export default async function WoodblockGallery({ pageHeading = false, year = '' }: { pageHeading?: boolean; year?: string }) {
  if (year && !/^\d{4}$/.test(year)) notFound()

  const { archive, studio, shopifyStudio } = await getWoodblockGallery()
  const years = new Set(woodblockYears)
  for (const print of archive) {
    if (print.year) years.add(print.year)
  }

  const selectedYear = Number(year)
  if (year && !years.has(selectedYear)) notFound()

  return (
    <WoodblockCollection
      key={year}
      pageHeading={pageHeading}
      year={year}
      years={[...years].sort((a, b) => b - a)}
      prints={archive.filter(print => year ? print.year === selectedYear : print.selected)}
      studioEditions={studio}
      shopifyStudio={shopifyStudio}
    />
  )
}
