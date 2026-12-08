import type { Metadata } from 'next'
import { WatercolorGallery, WatercolorSketches } from '@/components/WatercolorListings'

export const metadata: Metadata = {
  title: 'Watercolors',
  description: 'Studio watercolors and on-site watercolor sketches by Leon Loughridge. Available sketches from Colorado and New Mexico. Dry Creek Art Press, Denver.',
}

export default function WatercolorsPage() {
  return (
    <>
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-fredericka), serif', fontSize: '2rem', color: 'var(--body-text)', marginBottom: '1.5rem' }}>Watercolors</h1>

        {/* Gallery */}
        <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '1rem' }}>Watercolors Gallery</h2>
        <WatercolorGallery standalone />

        <hr className="dc-rule" />

        {/* Watercolor Sketches for sale */}
        <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.4rem', margin: '2rem 0 1rem' }}>Watercolor Sketches</h2>
        <p style={{ fontSize: '0.85rem', fontStyle: 'italic', marginBottom: '1.5rem', color: '#777' }}>
          On-site watercolors from adventures around Colorado and New Mexico. Most are loose sheets without frame or matting.
        </p>
        <WatercolorSketches group="Watercolor Sketches" />
      </div>
    </>
  )
}
