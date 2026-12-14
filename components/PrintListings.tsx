'use client'

import ProductGrid, { useListings } from './ProductGrid'

export default function PrintListings({ category }: { category: 'Serigraphs' | 'Available Etchings' }) {
  const products = useListings(category === 'Serigraphs' ? 'serigraphs' : 'etchings')
  return <ProductGrid products={products} group={category} />
}
