import type { Metadata } from 'next'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'

export const metadata: Metadata = {
  title: 'A Tradition of Devotion — In The Works',
  description: 'Current project at Dry Creek Art Press — A Tradition of Devotion. Woodblocks and watercolors of the San Francisco de Asis Mission at Ranchos de Taos. Opening October 2026 at McLarry Fine Art, Santa Fe NM.',
}

const sections = [
  {
    heading: 'The Folio Prints',
    title: 'San Francisco de Asis',
    image: 'ranchos-folio-san-francisco-de-asis',
    details: 'Woodblock · 12 × 9 in.',
    description: [
      'The folio consists of 16 folios, 2 artist proofs. Each folio contains woodblocks and watercolors depicting the San Francisco de Asis Mission church at Ranchos de Taos, NM — one of the most painted and photographed adobe structures in North America.',
      'Approximate pricing: ~$2,600 for a set of seven prints.',
    ],
    height: '240px',
    imageFirst: true,
  },
  {
    heading: 'The Watercolors',
    title: 'The Lift',
    image: 'ranchos-watercolor-the-lift',
    details: 'Watercolor on Canson paper · 14 × 11 in.',
    description: ['On-site watercolor sketches painted during visits to the Ranchos de Taos mission. These companion works provide the initial color and composition studies for the woodblock editions.'],
    height: '200px',
  },
  {
    heading: 'In The Process',
    title: 'Assembling the Folio',
    image: 'ranchos-process-assembling-the-folio',
    alt: 'Leon Loughridge assembling the A Tradition of Devotion folio',
    description: ['The woodblock process begins with drawings and watercolor sketches made on-site. The image is then transferred to cherry wood blocks, carved, and hand-printed using the Japanese Moku Hanga method with rice paste and watercolor pigments.'],
    height: '200px',
    imageFirst: true,
  },
  {
    heading: 'Large Woodblocks',
    title: 'Ranchos Sunset',
    image: 'ranchos-sunset',
    details: 'Woodblock · 18 × 12 in.',
    description: ['Larger format woodblocks of the Ranchos de Taos mission — these take the most time and are produced in the smallest editions.'],
    height: '260px',
    imageFirst: true,
    wide: true,
  },
  {
    heading: 'Printing The Woodblocks',
    title: 'The Lift — Inking the Block',
    image: 'ranchos-printing-the-lift-inking',
    alt: 'Leon Loughridge inking the woodblock for The Lift',
    description: ['Using the Japanese Moku Hanga technique, each color is printed one at a time. Rice paste is mixed with watercolor pigment and brushed across the carved surface of the woodblock with stiff-haired brushes. Paper is registered to pins and the image transferred with a baren — a textured disk — allowing 4–5 colors to be printed in an afternoon.'],
    height: '200px',
  },
]

export default function InTheWorksPage() {
  return (
    <div className="page-wrap" style={{ padding: '2rem' }}>
      <h1 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '2.2rem', marginBottom: '0.5rem' }}>
        A Tradition Of Devotion
      </h1>
      <p style={{ fontSize: '0.85rem', color: '#888', fontStyle: 'italic', marginBottom: '2rem' }}>
        Opening October 16, 2026 at McLarry Fine Art — 225 Canyon Rd, Santa Fe NM 87501
      </p>

      {sections.map((section, index) => {
        const src = `/images/project-previews/${section.image}.webp`
        const alt = section.alt ?? `${section.title} by Leon Loughridge`
        const preview = (
          <figure style={{ marginBottom: section.wide ? '1rem' : undefined }}>
            <ItemPreview
              group="A Tradition of Devotion"
              title={section.title}
              src={src}
              alt={alt}
              details={section.details}
              description={section.description.join('\n\n')}
              style={{ position: 'relative', height: section.height, backgroundColor: 'var(--card-bg)', borderRadius: '2px' }}
            >
              <Image src={src} alt={alt} fill sizes={section.wide ? '100vw' : '(max-width: 768px) 100vw, 50vw'} style={{ objectFit: 'contain' }} />
            </ItemPreview>
            <figcaption style={{ fontSize: '0.8rem', marginTop: '0.35rem' }}>{section.title}</figcaption>
          </figure>
        )

        return (
          <section key={section.heading} style={{ marginBottom: index < sections.length - 1 ? '3rem' : undefined }}>
            {index > 0 && <hr className="dc-rule" />}
            <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '1rem' }}>{section.heading}</h2>
            <div className={section.wide ? undefined : 'dc-grid-2-xs'}>
              {section.imageFirst && preview}
              <div className="prose-dc">
                {section.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {!section.imageFirst && preview}
            </div>
          </section>
        )
      })}
    </div>
  )
}
