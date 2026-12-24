'use client'

import { serigraphGallery } from '@/lib/print-galleries'
import ProductGrid, { useListings } from './ProductGrid'

export default function PrintListings({ category }: { category: 'Serigraphs' | 'Available Etchings' }) {
  const products = useListings(category === 'Serigraphs' ? 'serigraphs' : 'etchings')
  return <ProductGrid products={products} group={category} gallery={category === 'Serigraphs' ? serigraphGallery : undefined} />
}
