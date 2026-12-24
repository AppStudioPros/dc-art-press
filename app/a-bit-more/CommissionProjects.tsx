'use client'

import GalleryGrid, { type Artwork } from '@/components/GalleryGrid'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'

const commissions = [
  { year: 2025, title: 'Fishing Map', client: 'Eagle Rock Ranch, CO', type: 'Fly-fishing map of the Tarryall River, illustrated with twelve watercolors painted on the ranch', image: 'commission-fishing-map', alt: 'Watercolor study for the Eagle Rock Ranch fishing map' },
  { year: 2023, title: 'Painting Commission', client: 'Benson Hotel, Aurora, CO', type: '9 paintings for the hotel', image: 'commission-benson-hotel', alt: 'Holy Cross from the Benson Hotel painting commission' },
  { year: 2019, title: 'Lower Long House', client: 'American Board of Urology', type: 'Accordion fold booklet', image: 'commission-lower-long-house' },
  { year: 2018, title: 'Martinez Hacienda', client: 'Alianza de las Americas', type: '8-page booklet', image: 'commission-martinez-hacienda' },
  { year: 2017, title: 'Pecos Mission', client: 'Alianza de las Americas', type: 'Accordion booklet', image: 'commission-pecos-mission' },
  { year: 2015, title: "Couse's Easel", client: 'Couse Sharpe Foundation', type: 'Woodblock for Gala Fundraiser', image: 'commission-couses-easel' },
  { year: 2014, title: 'San Ignacio', client: 'Alianza de las Americas', type: '8-page booklet fund raiser', image: 'commission-san-ignacio' },
  { year: 2013, title: 'Touch Of Spring', client: 'Academy of Life Underwriting', type: 'Folio with woodblock', image: 'commission-touch-of-spring' },
]

const paintings = [
  { title: "Traverse Peak", src: '/images/galleries/benson-traverse-peak.webp', description: "A view of Traverse Peak from the Vail Golf Course." },
  { title: "Crested Butte", src: '/images/galleries/benson-crested-butte.webp', description: "Crested Butte seen from Washington Gulch." },
  { title: "West Sopris Peak", src: '/images/galleries/benson-west-sopris-peak.webp', description: "West Sopris Peak in spring." },
  { title: "Ashcroft", src: '/images/galleries/benson-ashcroft.webp', description: "A view of the historic town of Ashcroft." },
  { title: "Mount of the Holy Cross", src: '/images/galleries/benson-mount-of-the-holy-cross.webp' },
  { title: "Crestone", src: '/images/galleries/benson-crestone.webp', description: "Crestone seen from the San Luis Lakes." },
  { title: "Mt Daly", src: '/images/galleries/benson-mt-daly.webp', description: "Mount Daly during morning showers." },
  { title: "Officer's Gulch", src: '/images/galleries/benson-officers-gulch.webp', description: "Officer's Gulch in the Ten Mile Range." },
  { title: "Mount Blue Sky", src: '/images/galleries/benson-mount-blue-sky.webp', description: "A summer day below Mount Blue Sky, formerly known as Mount Evans." },
]

const galleries: Record<string, Artwork[]> = {
  'commission-fishing-map': Array.from({ length: 14 }, (_, index) => {
    const number = String(index + 1).padStart(2, '0')
    return {
      title: `Eagle Rock Ranch Watercolor Sketch ${number}`,
      src: `/images/galleries/eagle-rock-ranch-watercolor-sketch-${number}.webp`,
      details: 'Field watercolor · 8 × 6 in.',
      description: 'A study along the Tarryall River for the Eagle Rock Ranch fishing map.',
    }
  }),
  'commission-benson-hotel': paintings.map(work => ({ ...work, details: 'Vinyl acrylic · 22 × 14 in.' })),
}

export default function CommissionProjects() {
  return (
    <>
      <p style={{ maxWidth: '700px', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
        Dry Creek Art Press accepts commissions for hand-printed booklets, maps, folios, and framed prints. Each commission project begins with a consultation and mock-up, then works through the design, printing, and binding process entirely by hand.
      </p>
      <p style={{ maxWidth: '700px', fontSize: '0.9rem', marginBottom: '2rem' }}>
        For commissions, special projects, and one-of-a-kind collaborations, contact <a href="mailto:Leon@DCArtPress.com" style={{ color: 'var(--accent)' }}>Leon@DCArtPress.com</a> or call <a href="tel:3039562994" style={{ color: 'var(--accent)' }}>303 956-2994</a>.
      </p>
      <hr className="dc-rule" />
      {commissions.map(c => {
        const src = `/images/project-previews/${c.image}.webp`
        const title = c.title
        const alt = c.alt ?? title
        const works = galleries[c.image]

        return (
          <section key={c.image}>
            <div className="dc-grid-2-sm" style={{ padding: '2rem 0', borderBottom: '1px solid var(--border)' }}>
              <ItemPreview
                group="Commissions"
                handle={c.image}
                title={title}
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
                <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.3rem', marginBottom: '0.3rem' }}>{title}</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>{c.client}</p>
                <p style={{ fontSize: '0.9rem' }}>{c.type}</p>
              </div>
            </div>
            {works && works.length > 0 && (
              <details style={{ padding: '1rem 0' }}>
                <summary className="collection-link">View {c.client} artwork</summary>
                <GalleryGrid works={works} group={title} />
              </details>
            )}
          </section>
        )
      })}
    </>
  )
}
