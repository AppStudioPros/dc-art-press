'use client'

import Image from 'next/image'
import Link from 'next/link'
import CategoryTabs from '@/components/CategoryTabs'
import ItemPreview from '@/components/ItemPreview'
import { aboutTabs } from '@/lib/categories'

const portrait = '/images/about/leon-with-print.jpg'
const portraitAlt = 'Leon Loughridge holding a print in his studio'
const processPhoto = '/images/process/72263d_bf508c20da074735960a0c7b4c118d3a~mv2.jpg'
const processPhotoAlt = 'Woodblock, brushes and ink on Leon Loughridge’s workbench'

const galleries = [
  { name: 'McLarry Fine Art', url: 'https://mclarryfineart.com/leon-loughridge', address: '225 Canyon Rd', city: 'Santa Fe, NM 87501', phone: '505-988-1161', email: 'info@mclarryfineart.com', note: 'A Tradition of Devotion, October 2026' },
  { name: 'Oh Be Joyful Gallery', url: 'https://ohbejoyfulgallery.com/artist/leon-loughridge', address: '409 3rd St', city: 'Crested Butte, CO 81224', phone: '970-349-5936', email: 'cb@ohbejoyfulgallery.com', note: null },
  { name: 'Ann Korologos Gallery', url: 'https://korologosgallery.com/artist/leon-loughridge/#works', address: '211 Midland Ave', city: 'Basalt, CO 81621', phone: '970-927-9668', email: 'art@korologosgallery.com', note: null },
  { name: 'Broadmoor Galleries', url: 'https://broadmoorgalleries.com/artist/leon-loughridge/', address: '1 Lake Ave', city: 'Colorado Springs, CO 80906', phone: '719-577-5744', email: null, note: 'Contact: Krista Reyes' },
  { name: 'Breckenridge Gallery', url: 'https://breckenridgegallery.com/artist/leon-loughridge', address: '124 S Main St', city: 'Breckenridge, CO 80424', phone: '970 453-2592', email: null, note: null },
  { name: 'Wild Horse Gallery', url: 'https://www.wildhorsegallery.com/', address: '802 Lincoln Ave, PO Box 770879', city: 'Steamboat Springs, CO 80477', phone: '970-879-5515', email: 'wildhorsegallery@wildhorsegallery.com', note: null },
]

function Studio() {
  return (
    <div>
      <div className="dc-grid-with-photo" style={{ marginBottom: '2.5rem' }}>
        <div>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '1rem', color: 'var(--body-text)' }}>
            I am passionate about printmaking and watercolor sketching. I love the challenge of translating my watercolor sketches into hand-prints and figuring out different ways to present those creations. The passion is the process itself, the act of creation, resulting in a framed print, folio or book. The studio is where this all happens.
          </p>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '1rem', color: 'var(--body-text)' }}>
            Raised in Northern New Mexico, Leon Loughridge developed an early affinity for the Southwestern landscape. Stationed in Germany while in the army, he was able to travel extensively throughout Europe, visiting museums and filling journals with sketches.
          </p>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '1rem', color: 'var(--body-text)' }}>
            On his return to Colorado, Leon studied intaglio techniques and began selling his prints in mountain galleries. Today, Leon Loughridge owns the Dry Creek Art Press publishing company, where he utilizes his printmaking skills to make reduction woodblocks, etchings and limited edition books, hand-printed on a 1920 Vandercook Flatbed Letterpress.
          </p>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '1rem', color: 'var(--body-text)' }}>
            His work is exhibited nationally and collected by numerous institutions including the Denver Art Museum, the Denver Public Library, and the Colorado History Museum.
          </p>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, color: 'var(--body-text)' }}>
            The studio is located in South Denver and visitors are welcome. Please call or <Link href="/contact" style={{ textDecoration: 'underline' }}>make an appointment</Link> to make sure I am in the studio and not out sketching.
          </p>
          <ul aria-label="Artist biography and exhibition documents" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1rem', listStyle: 'none', padding: 0, marginTop: '1rem' }}>
            <li><a href="/pdfs/LeonLoughridge-Bio.pdf">Biography (PDF)</a></li>
            <li><a href="/pdfs/LeonLoughridge-ShortBio.pdf">Short biography (PDF)</a></li>
            <li><a href="/pdfs/LeonLoughridge-CollectionsAndExhibits.pdf">Collections and exhibitions (PDF)</a></li>
          </ul>
        </div>
        <ItemPreview group="About the Studio" title="Leon Loughridge" src={portrait} alt={portraitAlt} details="Artist and printmaker at Dry Creek Art Press" style={{ width: '200px' }}>
          <Image
            src={portrait}
            alt={portraitAlt}
            width={200}
            height={260}
            style={{ width: '200px', height: '260px', objectFit: 'cover', display: 'block' }}
          />
        </ItemPreview>
      </div>

      <hr className="dc-rule" />

      <h2 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontSize: '1.5rem', margin: '2rem 0 1.5rem' }}>Studio Spaces</h2>
      <div className="dc-grid-3">
        {[
          { name: 'Denver Studio', desc: 'Located in a remodeled garage in south central Denver, this is the hub for all DCArtPress creations and prints.', img: '/images/about/denver-studio.webp', width: 495, height: 265, alt: 'Printmaking workbench and tools in Leon Loughridge’s Denver studio' },
          { name: 'Mountain Studio', desc: 'An hour’s drive from Denver to the studio located at the base of Mt Blue Sky (Mt Evans). It is surrounded by inspiration and away from the internet.', img: '/images/about/mountain-studio.webp', width: 400, height: 219, alt: 'Leon Loughridge’s mountain studio surrounded by snow' },
          { name: 'Art Gym Denver', desc: "A printmaker's dream come true with litho presses, etching presses, complete serigraph facility, and fellow printmakers.", img: '/images/about/art-gym-denver-facade.jpg', alt: 'Art Gym Denver building exterior' },
        ].map(s => (
          <div key={s.name}>
            <ItemPreview group="Studio Spaces" title={s.name} src={s.img} alt={s.alt} description={s.desc} style={{ width: '100%', marginBottom: '0.75rem' }}>
              <Image src={s.img} alt={s.alt}
                width={s.width ?? 400}
                height={s.height ?? 160}
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ width: '100%', height: s.height ? 'auto' : '160px', objectFit: 'cover', display: 'block' }}
              />
            </ItemPreview>
            <h3 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontSize: '1rem', marginBottom: '0.4rem' }}>{s.name}</h3>
            <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.85rem', lineHeight: 1.75, color: 'var(--body-text)' }}>{s.desc}</p>
          </div>
        ))}
      </div>

      <section aria-labelledby="upcoming-events" style={{ marginTop: '2.5rem' }}>
        <hr className="dc-rule" />
        <h2 id="upcoming-events" style={{ fontFamily: 'var(--font-fredericka)', fontSize: '1.5rem', margin: '1.5rem 0 0.75rem' }}>Upcoming Events</h2>
        <Link href="/events/coors-western-art-exhibit" style={{ textDecoration: 'underline' }}>Coors Western Art Exhibit</Link>
      </section>
    </div>
  )
}

function Process() {
  return (
    <div style={{ maxWidth: '700px' }}>
      <ItemPreview group="About the Process" title="Woodblock printing tools" src={processPhoto} alt={processPhotoAlt} style={{ position: 'relative', width: '100%', height: '280px', marginBottom: '2rem', overflow: 'hidden', borderRadius: '2px' }}>
        <Image src={processPhoto} alt={processPhotoAlt} fill sizes="(max-width: 768px) 100vw, 700px" style={{ objectFit: 'cover' }} />
      </ItemPreview>
      <h3 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '0.75rem' }}>From carved block to pulled impression.</h3>
      <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.92rem', lineHeight: 1.9, color: 'var(--body-text)', marginBottom: '1rem' }}>
        At Dry Creek Art Press, every print is made by hand. Leon works primarily in woodblock — carving the image, inking by brush, and pressing to dampened paper one color at a time. The techniques vary — Moku Hanga, reduction relief, serigraph, intaglio — but the principle is the same: direct contact between artist, material, and paper.
      </p>
      <Link href="/process" style={{ display: 'inline-block', marginTop: '0.5rem', padding: '0.65rem 1.75rem', backgroundColor: 'var(--note-btn)', color: '#fff', textDecoration: 'none', fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-avenir), sans-serif' }}>
        Explore The Process →
      </Link>
    </div>
  )
}

function ExhibitingGalleries() {
  return (
    <div>
      <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, maxWidth: '560px', marginBottom: '2rem', color: 'var(--body-text)' }}>
        Leon&apos;s work is exhibited at select fine art galleries across the West. Contact any of the galleries below to inquire about available works.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        {galleries.map(g => (
          <div key={g.name} style={{ padding: '1.5rem', border: '1px solid var(--border)', backgroundColor: 'var(--white)' }}>
            <h3 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontSize: '1rem', marginBottom: '0.3rem' }}>
              <ItemPreview group="Exhibiting Galleries" title={g.name} details={`${g.address} · ${g.city}`} description={g.note ?? undefined} style={{ textDecoration: 'underline' }}>
                {g.name}
              </ItemPreview>
            </h3>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '0.75rem' }}>
              {g.address}<br />{g.city}<br />
              <a href={`tel:${g.phone.replace(/\D/g, '')}`}>{g.phone}</a>
              {g.email && <><br /><a href={`mailto:${g.email}`} style={{ overflowWrap: 'anywhere' }}>{g.email}</a></>}
            </p>
            {g.note && <p style={{ fontSize: '0.82rem', marginBottom: '0.5rem' }}>{g.note}</p>}
            <a href={g.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', color: 'var(--accent)', textDecoration: 'underline', letterSpacing: '0.05em' }}>View Gallery →</a>
          </div>
        ))}
      </div>
    </div>
  )
}

function SpecialCollections() {
  return (
    <div style={{ maxWidth: '700px' }}>
      <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '1.5rem', color: 'var(--body-text)' }}>
        Over the years, I have collected prints from various sources — or should I say, they have found me. I keep saying &ldquo;no more&rdquo; and then turn the corner to find a print I can&apos;t live without.
      </p>
      <div style={{ borderTop: '1px solid var(--border)' }}>
        {[
          { name: 'Japanese Prints', href: '/a-bit-more?tab=galleries&collection=japanese-woodblocks#browse-more', img: '/images/collections/hirosada.jpg', alt: 'Japanese woodblock print by Utagawa Hirosada' },
          { name: 'Kondo Chihiro', href: '/a-bit-more?tab=prints-drawings&collection=kondo-chihiro#browse-more', img: '/images/collections/kondo-chihiro.jpg', alt: 'Print by Kondo Chihiro depicting a figure in a robe' },
          { name: 'Prints & Drawings', href: '/a-bit-more?tab=prints-drawings#browse-more', img: '/images/collections/horse-racing-etching.jpg', alt: 'Etching of galloping racehorses from the Dry Creek Art Press collection' },
        ].map(c => (
          <div key={c.name} style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border)' }}>
            <ItemPreview group="Special Collections" title={c.name} src={c.img} alt={c.alt} style={{ width: '100%', marginBottom: '1rem' }}>
              <Image src={c.img} alt={c.alt} width={700} height={200} style={{ width: '100%', height: '200px', objectFit: 'contain', background: '#F0EEE2', display: 'block' }} />
            </ItemPreview>
            <h3 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
              <Link href={c.href} style={{ textDecoration: 'underline' }}>{c.name}</Link>
            </h3>
          </div>
        ))}
      </div>
      <Link href="/contact" style={{ textDecoration: 'underline' }}>Ask Leon about the collection</Link>
    </div>
  )
}

export default function AboutContent() {
  return (
    <CategoryTabs tabs={aboutTabs} label="About Dry Creek Art Press" id="browse-about" panelId="about-panel">
      {active => {
        switch (active) {
          case 'About The Studio': return <Studio />
          case 'About The Process': return <Process />
          case 'Exhibiting Galleries': return <ExhibitingGalleries />
          case 'Special Collections': return <SpecialCollections />
        }
      }}
    </CategoryTabs>
  )
}
