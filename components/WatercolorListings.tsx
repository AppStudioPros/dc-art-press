'use client'

import { useState } from 'react'
import Image from 'next/image'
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
const pageSize = 8
const standaloneGallery = [
  ...gallery.slice(0, pageSize - 1),
  { title: 'March — Hay Barn', src: '/images/print-previews/watercolor-march-hay-barn.webp', details: '18 × 12 in. on Arches rough watercolor paper' },
  ...gallery.slice(pageSize - 1),
]

const sketches = [
  { title: 'Setting Moon', price: 140, src: '/images/watercolors/setting-moon.jpg' },
  { title: 'Last Light Sketch', price: 180, src: '/images/watercolors/last-light-sketch.jpg' },
  { title: 'Lodge Pole Hillside', price: 120, src: '/images/watercolors/lodge-pole-hillside.jpg' },
]

type Watercolor = { title: string; src: string; details?: string; price?: number }

function WatercolorCard({ group, title, src, details, price }: Watercolor & { group: string }) {
  const alt = `${title} — watercolor by Leon Loughridge`
  const priceLabel = price ? `$${price}` : undefined

  return (
    <div className="art-card">
      <ItemPreview group={group} title={title} src={src} alt={alt} details={details ?? priceLabel}>
        <Image src={src} alt={alt} width={300} height={220} style={{ width: '100%', height: '180px', objectFit: 'contain', background: '#F0EEE2', display: 'block' }} />
      </ItemPreview>
      <h4>{title}</h4>
      {priceLabel && <><p className="price">{priceLabel}</p><button type="button" className="buy-btn">Add to Cart</button></>}
    </div>
  )
}

export function WatercolorGallery({ standalone = false }: { standalone?: boolean }) {
  const [shown, setShown] = useState(pageSize)
  if (!standalone) {
    return (
      <WatercolorGalleryBrowser>
        {gallery.map(item => <WatercolorCard key={item.src} group="Watercolors Gallery" {...item} />)}
      </WatercolorGalleryBrowser>
    )
  }

  const remaining = standaloneGallery.length - shown

  return (
    <>
      <div className="art-grid">
        {standaloneGallery.slice(0, shown).map(item => <WatercolorCard key={item.title} group="Watercolors Gallery" {...item} />)}
      </div>
      {remaining > 0 && (
        <div style={{ textAlign: 'center', margin: '1.5rem 0' }}>
          <button type="button" onClick={() => setShown(count => count + pageSize)} style={{ padding: '0.5rem 2rem', border: '1px solid var(--border)', backgroundColor: 'var(--white)', fontSize: '0.8rem', cursor: 'pointer', color: 'var(--accent)' }}>
            Show More Images ({remaining} remaining)
          </button>
        </div>
      )}
    </>
  )
}

export function WatercolorSketches({ group }: { group: string }) {
  return (
    <div className="art-grid">
      {sketches.map(item => <WatercolorCard key={item.title} group={group} {...item} />)}
    </div>
  )
}
