'use client'

import ProductGrid, { useListings } from '@/components/ProductGrid'
import { woodblockImageAtWidth } from '@/lib/woodblock-images'
import { Purchase } from '@/components/Cart'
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

export default function CommissionProjects() {
  const projects = useListings('commissions')
  const sketches = useListings('eagle-rock-ranch-watercolor-sketches')
  const paintings = useListings('benson-hotel-paintings')
  const galleries: Record<string, typeof sketches> = {
    'commission-fishing-map': sketches,
    'commission-benson-hotel': paintings,
  }
  return (
    <>
      <p style={{ maxWidth: '700px', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
        Dry Creek Art Press accepts commissions for hand-printed booklets, maps, folios, and framed prints. Each commission project begins with a consultation and mock-up, then works through the design, printing, and binding process entirely by hand.
      </p>
      <p style={{ maxWidth: '700px', fontSize: '0.9rem', marginBottom: '2rem' }}>
        For commissions, special projects, and one-of-a-kind collaborations, contact <a href="mailto:Leon@DCArtPress.com" style={{ color: 'var(--accent)' }}>Leon@DCArtPress.com</a> or call <a href="tel:3039562994" style={{ color: 'var(--accent)' }}>303 956-2994</a>.
      </p>
      <hr className="dc-rule" />
      {(projects ?? commissions).map(project => {
        const c = commissions.find(item => item.title === project.title)
        const product = 'handle' in project ? project : undefined
        const src = product?.image ?? (c && `/images/project-previews/${c.image}.webp`)
        const title = project.title
        const alt = c?.alt ?? product?.alt ?? title
        const works = c && galleries[c.image]

        return (
          <section key={product?.handle ?? title}>
            <div className="dc-grid-2-sm" style={{ padding: '2rem 0', borderBottom: '1px solid var(--border)' }}>
              <ItemPreview
                group="Commissions"
                title={title}
                product={product}
                src={src}
                alt={alt}
                details={c && `${c.year} · ${c.client}`}
                description={product?.description || c?.type}
                style={{ position: 'relative', height: '220px', backgroundColor: 'var(--card-bg)', borderRadius: '2px' }}
              >
                {src ? <Image src={src.startsWith('https:') ? woodblockImageAtWidth(src, 800) : src} unoptimized={src.startsWith('https:')} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'contain' }} /> : title}
              </ItemPreview>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#999', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>{c?.year}</p>
                <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.3rem', marginBottom: '0.3rem' }}>{title}</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>{c?.client}</p>
                <p style={{ fontSize: '0.9rem' }}>{c?.type ?? product?.description}</p>
                {product && <Purchase product={product} />}
              </div>
            </div>
            {works && works.length > 0 && (
              <details style={{ padding: '1rem 0' }}>
                <summary className="collection-link">View {c?.client} artwork</summary>
                <ProductGrid products={works} group={title} />
              </details>
            )}
          </section>
        )
      })}
    </>
  )
}
