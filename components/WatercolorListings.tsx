'use client'

import Image from 'next/image'
import ProductGrid, { ProductCard, useListings } from './ProductGrid'
import ItemPreview from '@/components/ItemPreview'
import WatercolorGalleryBrowser from './WatercolorGalleryBrowser'

const gallery = [
  { title: 'Mt. Sopris Morning', src: '/images/watercolors/watercolor-mt-sopris-morning.png', details: '14.5 × 19 in. on cotton rag board' },
  { title: 'From Will Rogers Shrine', src: '/images/watercolors/watercolor-will-rogers-shrine.png', details: '18.5 × 13 in. on cotton rag board' },
  { title: 'Lupines', src: '/images/watercolors/watercolor-lupines.png', details: '9 × 8 in. on Arches paper' },
  { title: 'Frozen Butte', src: '/images/watercolors/watercolor-frozen-butte.png', details: '17 × 13 in. on Arches cold press board' },
  { title: 'Snow Squall', src: '/images/watercolors/watercolor-snow-squall.png', details: '12 × 18 in. on heavy Arches watercolor board' },
  { title: 'October — Vail Valley', src: '/images/watercolors/watercolor-october-vail-valley.png', details: '18 × 12 in. on Arches rough watercolor paper' },
  { title: 'May — San Luis Lakes', src: '/images/watercolors/watercolor-san-luis-lakes.png', details: '18 × 12 in. on Arches rough watercolor paper' },
  { title: 'Summer Cabin', src: '/images/watercolors/watercolor-summer-cabin.png' },
  ...Array.from({ length: 20 }, (_, index) => {
    const number = index + 1
    const extension = number === 20 ? 'png' : 'jpg'
    return { title: `Watercolor Study ${number}`, src: `/images/watercolors/wc-gallery-${number}.${extension}` }
  }),
]
type Watercolor = { title: string; src: string; details?: string }

function WatercolorCard({ group, title, src, details }: Watercolor & { group: string }) {
  const alt = `${title} — watercolor by Leon Loughridge`

  return (
    <div className="art-card">
      <ItemPreview group={group} title={title} src={src} alt={alt} details={details}>
        <Image src={src} alt={alt} width={300} height={220} style={{ width: '100%', height: '180px', objectFit: 'contain', background: '#F0EEE2', display: 'block' }} />
      </ItemPreview>
      <h4>{title}</h4>
    </div>
  )
}

export function WatercolorGallery() {
  const products = useListings('watercolors-page-gallery', 'watercolors-gallery')
  const group = 'Watercolors Gallery'
  const studies = products?.length ? gallery.slice(8) : gallery
  return (
    <WatercolorGalleryBrowser>
      {products?.map(product => <ProductCard key={product.handle} group={group} product={product} compact />)}
      {studies.map(item => <WatercolorCard key={item.src} group={group} {...item} />)}
    </WatercolorGalleryBrowser>
  )
}

export function WatercolorSketches({ group }: { group: string }) {
  const products = useListings('watercolor-sketches-for-sale')
  return <ProductGrid products={products} group={group} compact />
}
