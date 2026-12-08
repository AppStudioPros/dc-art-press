import type { Metadata } from 'next'
import { connection } from 'next/server'
import OriginalPrintsContent from './OriginalPrintsContent'
import WoodblockGallery from '@/components/WoodblockGallery'

export const metadata: Metadata = {
  title: 'Original Prints & Sketches',
  description: 'Browse Studio Edition woodblocks, annual woodblock galleries, serigraphs, etchings and watercolors by Leon Loughridge, and explore his vintage woodblock collections.',
  alternates: { canonical: '/original-prints-sketches' },
}

export default async function OriginalPrintsPage() {
  await connection()
  return <OriginalPrintsContent woodblocks={<WoodblockGallery />} />
}
