'use client'

import ProductGrid, { useListings } from './ProductGrid'
import { GalleryCard, type Artwork } from './GalleryGrid'
import WatercolorGalleryBrowser from './WatercolorGalleryBrowser'

const gallery: Artwork[] = [
  { title: "March — Hay Barn", src: '/images/galleries/summer-cabin.webp', details: '18 × 12 in. · Arches rough watercolor paper' },
  { title: "Frozen Butte", src: '/images/galleries/frozen-butte.webp', details: '17 × 13 in. · Arches Cold Press Board' },
  { title: "From Will Rogers Shrine", src: '/images/galleries/from-will-rogers-shrine.webp', details: '18.5 × 13 in. · cotton rag board' },
  { title: "May — San Luis Lakes", src: '/images/galleries/may-san-luis-lakes.webp', details: '18 × 12 in. · Arches rough watercolor paper' },
  { title: "October — Vail Valley", src: '/images/galleries/october-vail-valley.webp', details: '18 × 12 in. · Arches rough watercolor paper' },
  { title: "Lupines", src: '/images/galleries/lupines.webp', details: '9 × 8 in. · Arches paper' },
  { title: "Snow Squall", src: '/images/galleries/snow-squall.webp', details: '12 × 18 in. · heavy Arches watercolor board' },
  { title: "Mt. Sopris Morning", src: '/images/galleries/mt-sopris-morning.webp', details: '14.5 × 19 in. · cotton rag board' },
  { title: "June — La Sauces", src: '/images/galleries/june-la-sauces.webp', details: '18 × 12 in. · Arches rough watercolor paper' },
  { title: "January — Ten Mile Range", src: '/images/galleries/january-ten-mile-range.webp', details: '18 × 12 in. · Arches rough watercolor paper' },
  { title: "July Gore Range Sunrise", src: '/images/galleries/july-gore-range-sunrise.webp', details: '18 × 12 in. · Arches rough watercolor paper' },
  { title: "From Swan Mountain", src: '/images/galleries/from-swan-mountain.webp', details: '22 × 14 in. · Arches rough watercolor paper' },
  { title: "Couse's Fireplace", src: '/images/galleries/couses-fireplace.webp', details: '8 × 6 in. · Couse Studio watercolor folio' },
  { title: "Blue Bench", src: '/images/galleries/blue-bench.webp', details: '8 × 6 in. · Couse Studio watercolor folio' },
  { title: "Couse's Desk", src: '/images/galleries/couses-desk.webp', details: '8 × 6 in. · Couse Studio watercolor folio' },
  { title: "Acoma Pueblo", src: '/images/galleries/acoma-pueblo-watercolor.webp', details: '18 × 12 in. · Arches rough paper' },
  { title: "August — Glenwood Canyon", src: '/images/galleries/august-glenwood-canyon.webp', details: '18 × 12 in. · Arches rough watercolor paper' },
  { title: "Golden Sentinels", src: '/images/galleries/golden-sentinels.webp', details: '18 × 12 in. · Arches rough watercolor paper' },
  { title: "Couse Studio Interior", src: '/images/galleries/couse-studio-interior.webp', details: '8 × 6 in. · Couse Studio watercolor folio' },
  { title: "Couse's Easel", src: '/images/galleries/couses-easel-watercolor.webp', details: '8 × 6 in. · Couse Studio watercolor folio' },
  ...[1, 2, 3, 4, 5, 8, 11, 13, 19].map(number => ({
    title: `Watercolor Study ${number}`,
    src: `/images/watercolors/wc-gallery-${number}.jpg`,
  })),
]

export function WatercolorGallery() {
  return (
    <WatercolorGalleryBrowser>
      {gallery.map(work => <GalleryCard key={work.src} work={work} group="Watercolors Gallery" compact />)}
    </WatercolorGalleryBrowser>
  )
}

export function WatercolorSketches({ group }: { group: string }) {
  const products = useListings('watercolor-sketches-for-sale')
  return <ProductGrid products={products} group={group} compact />
}
