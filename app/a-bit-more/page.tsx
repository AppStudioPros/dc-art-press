import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'
import PageHero from '@/components/PageHero'
import type { Metadata } from 'next'
import BookPreview from '../books/BookPreview'
import { carvedInkedAndPressed } from '../books/publications'

export const metadata: Metadata = {
  title: 'A Bit More — Ephemera & Collections',
  description: 'Ephemera, booklets, calendars, and special collections from Dry Creek Art Press. Vintage Japanese prints, Pawel Kontny drawings, and more.',
}

const ephemera = [
  {
    title: '2026 Desktop Calendar — Watercolor Sketches', price: null, status: 'Out of Stock',
    img: '/images/home/calendar-2026.jpg', alt: 'Spiral-bound desktop calendar featuring Colorado watercolor sketches',
  },
  { ...carvedInkedAndPressed, status: 'Available' },
  {
    title: 'Aspen Fence Process Booklet', price: 65, status: 'Available',
    img: '/images/book-previews/aspen-fence-process-booklet.webp', alt: 'Aspen Fence booklet artwork with aspens and a split-rail fence',
  },
]

const collections = [
  {
    title: 'Pawel Kontny Drawings', desc: 'A collection of drawings by Pawel Kontny.',
    img: '/images/book-previews/pawel-kontny-drawings.webp', alt: 'Ink sketch by Pawel Kontny',
  },
  {
    title: 'Kondo Chihiro', desc: 'Prints and works by Kondo Chihiro.',
    img: '/images/collections/kondo-chihiro.jpg', alt: 'Kondo Chihiro figure sketch with a red seal',
  },
  {
    title: '20th Century Prints & Drawings', desc: 'Collected prints and drawings from the 20th century.',
    img: '/images/books/rdavey.jpg', alt: 'Randall Davey etching of jockeys on racehorses',
  },
  {
    title: 'A Japanese Sketchbook', desc: 'A sketchbook of Japanese imagery and study.',
    img: '/images/books/js-book.jpg', alt: 'Japanese sketchbook cover with brush lettering and a mountain illustration',
  },
  {
    title: 'The Sterling Project', desc: 'Prints from The Sterling Project series.',
    img: '/images/collections/sterling-project.jpg', alt: 'Woodblock print from The Sterling Project series',
  },
  {
    title: 'Japanese Woodblocks (1820–1960)', desc: 'Vintage Japanese woodblock prints from the collection.',
    img: '/images/collections/hirosada.jpg', alt: 'Woodblock portrait of a kabuki actor in a red collar by Utagawa Hirosada',
  },
]

export default function ABitMorePage() {
  return (
    <>
      <PageHero title="A Bit More" subtitle="Ephemera, collections, and the things that don't fit neatly anywhere else." accent="Dry Creek Art Press" />
      <div className="page-wrap" style={{ padding: '2rem' }}>


        {/* Ephemera */}
        <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>Ephemera</h2>
        <div className="art-grid" style={{ marginBottom: '3rem' }}>
          {ephemera.map((e, i) => (
            <div key={e.title} className="art-card">
              <h4>
                <BookPreview
                  group="Ephemera" title={e.title} src={e.img} alt={e.alt} height={180} eager={i === 0}
                  details={e.price === null ? e.status : `${e.status} · $${e.price.toFixed(2)}`}
                />
              </h4>
              {e.status === 'Available' && e.price
                ? <><p className="price">${e.price}</p><button className="buy-btn">Add to Cart</button></>
                : <p className="sold-out">{e.status}</p>}
            </div>
          ))}
        </div>

        <hr className="dc-rule" />

        {/* Collections */}
        <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.5rem', margin: '2rem 0 1.5rem' }}>Collections</h2>
        <p style={{ fontSize: '0.9rem', fontStyle: 'italic', marginBottom: '1.5rem', color: '#777' }}>
          Over the years, Leon has collected prints from various sources — or as he says, they have found him.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {collections.map(c => (
            <div key={c.title} style={{ border: '1px solid var(--border)', padding: '1.25rem', backgroundColor: 'var(--white)' }}>
              <h3 style={{ fontSize: '0.95rem', fontFamily: 'var(--font-avenir), serif', color: 'var(--body-text)', marginBottom: '0.4rem' }}>
                <ItemPreview group="Collections" title={c.title} src={c.img} alt={c.alt} description={c.desc}>
                  <span style={{ display: 'block', position: 'relative', height: '140px', background: '#F0EEE2', marginBottom: '0.75rem' }}>
                    <Image src={c.img} alt="" fill sizes="(max-width: 630px) 100vw, (max-width: 880px) 50vw, 340px" style={{ objectFit: 'contain' }} />
                  </span>
                  {c.title}
                </ItemPreview>
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#777' }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
