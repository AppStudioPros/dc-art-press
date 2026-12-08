import type { Metadata } from 'next'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'

export const metadata: Metadata = {
  title: 'Commissions',
  description: 'Commission projects from Dry Creek Art Press — hand-printed booklets, maps, and folio prints for organizations and private clients. Leon Loughridge, Denver Colorado.',
}

const commissions = [
  { year: 2025, title: 'Fishing Map', client: 'Eagle Rock Ranch, CO', type: 'Woodblock fly fishing map — Tarryall River', image: 'commission-fishing-map', alt: 'Watercolor study for the Eagle Rock Ranch fishing map' },
  { year: 2023, title: 'Painting Commission', client: 'Benson Hotel, Denver CO', type: '9 paintings for the hotel', image: 'commission-benson-hotel', alt: 'Holy Cross from the Benson Hotel painting commission' },
  { year: 2019, title: 'Lower Long House', client: 'American Board of Urology', type: 'Accordion fold booklet', image: 'commission-lower-long-house' },
  { year: 2018, title: 'Martinez Hacienda', client: 'Alianza de las Americas', type: '8-page booklet', image: 'commission-martinez-hacienda' },
  { year: 2017, title: 'Pecos Mission', client: 'Alianza de las Americas', type: 'Accordion booklet', image: 'commission-pecos-mission' },
  { year: 2015, title: "Couse's Easel", client: 'Couse Sharpe Foundation', type: 'Woodblock for Gala Fundraiser', image: 'commission-couses-easel' },
  { year: 2014, title: 'San Ignacio', client: 'Alianza de las Americas', type: '8-page booklet fund raiser', image: 'commission-san-ignacio' },
  { year: 2013, title: 'Touch Of Spring', client: 'Academy of Life Underwriting', type: 'Folio with woodblock', image: 'commission-touch-of-spring' },
]

export default function CommissionsPage() {
  return (
    <>
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '2rem', marginBottom: '1rem' }}>Commissions</h1>
        <p style={{ maxWidth: '700px', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
          Dry Creek Art Press accepts commissions for hand-printed booklets, maps, folios, and framed prints. Each commission project begins with a consultation and mock-up, then works through the design, printing, and binding process entirely by hand.
        </p>
        <p style={{ maxWidth: '700px', fontSize: '0.9rem', marginBottom: '2rem' }}>
          To inquire about a commission, contact <a href="mailto:Leon@DCArtPress.com" style={{ color: 'var(--accent)' }}>Leon@DCArtPress.com</a> or call <a href="tel:3039562994" style={{ color: 'var(--accent)' }}>303 956-2994</a>.
        </p>
        <hr className="dc-rule" />
        {commissions.map(c => {
          const src = `/images/project-previews/${c.image}.webp`
          const alt = c.alt ?? `${c.title} by Leon Loughridge`

          return (
            <div key={c.title} className="dc-grid-2-sm" style={{ padding: '2rem 0', borderBottom: '1px solid var(--border)' }}>
              <ItemPreview
                group="Commissions"
                title={c.title}
                src={src}
                alt={alt}
                details={`${c.year} · ${c.client}`}
                description={c.type}
                style={{ position: 'relative', height: '220px', backgroundColor: 'var(--card-bg)', borderRadius: '2px' }}
              >
                <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'contain' }} />
              </ItemPreview>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#999', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>{c.year}</p>
                <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.3rem', marginBottom: '0.3rem' }}>{c.title}</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>{c.client}</p>
                <p style={{ fontSize: '0.9rem' }}>{c.type}</p>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
