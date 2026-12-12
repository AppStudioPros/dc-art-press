import { connection } from 'next/server'
import { collection } from '@/lib/shopify'
import { woodblockImageAtWidth } from '@/lib/woodblock-images'
import { Purchase } from '@/components/Cart'
import type { Product } from '@/lib/store'
import type { Metadata } from 'next'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Coors Western Art Exhibit 2027',
  description: 'See Leon Loughridge’s work at the 2027 Coors Western Art Exhibit. Find dates for the Blue Jean Preview, Red Carpet Reception, and print demonstration.',
  alternates: { canonical: '/events/coors-western-art-exhibit' },
}

const coorsArtwork = [
  { title: 'Gorge Nightfall', src: '/images/exhibits/gorge-nocturne.webp' },
  { title: 'Mule Deer', src: '/images/exhibits/mule-deer.webp' },
  { title: 'Steeple Repair', src: '/images/exhibits/steeple-repair.webp' },
  { title: 'Ranchos Sunset', src: '/images/exhibits/ranchos-sunset.webp' },
]

export default async function CoorsExhibitPage() {
  await connection()
  const products = await collection('coors-western-art-exhibit-featured-artwork')
  const artwork: { title: string; src?: string; product?: Product }[] = products?.map(product => ({
    title: product.handle === 'gorge-nocturne-18x12' ? 'Gorge Nightfall' : product.title,
    src: product.image,
    product,
  })) ?? coorsArtwork
  return (
    <>
      <PageHero title="Coors Western Art Exhibit" subtitle="Artwork and a print demonstration by Leon Loughridge" />
      <section className="page-wrap coors-exhibit" style={{ padding: '2rem' }} aria-labelledby="exhibit-schedule">
        <h2 id="exhibit-schedule" className="coors-exhibit-title">January 2027 schedule</h2>
        <ul className="prose-dc" style={{ margin: '0 auto 2rem', maxWidth: '32rem', listStyle: 'disc', paddingInlineStart: '1.25rem' }}>
          <li><time dateTime="2027-01-06">January 6</time> · Blue Jean Preview</li>
          <li><time dateTime="2027-01-07">January 7</time> · Red Carpet Reception</li>
          <li><time dateTime="2027-01-07">January 7</time>, 10 a.m. to 1 p.m. Mountain time · Print demonstration during the symposium</li>
          <li><time dateTime="2027-01-08">January 8</time>–<time dateTime="2027-01-24">24</time> · Exhibit open</li>
        </ul>
        <h2 className="coors-exhibit-title">Featured artwork</h2>
        <div className="coors-exhibit-grid">
          {artwork.map(({ title, src, product }) => (
            <figure key={product?.handle ?? src}>
              <ItemPreview product={product} group="Coors Western Art Exhibit" title={title} src={src} alt={`${title} by Leon Loughridge`} className="coors-exhibit-image">
                {src ? <Image src={src.startsWith('https:') ? woodblockImageAtWidth(src, 560) : src} unoptimized={src.startsWith('https:')} alt={`${title} by Leon Loughridge`} fill sizes="(max-width: 600px) 45vw, (max-width: 1080px) 23vw, 235px" /> : title}
              </ItemPreview>
              <figcaption>{title}</figcaption>
              {product && <Purchase product={product} />}
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
