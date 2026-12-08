'use client'
import { useState } from 'react'
import PageHero from '@/components/PageHero'
import BookPreview from './BookPreview'
import { catalogs, editionedBooks, smallEditions } from './publications'

const tabs = ['Editioned Books', 'Small Editions', 'Exhibit Catalogs', 'Commissions']

export default function BooksPage() {
  const [active, setActive] = useState(0)

  return (
    <>
      <PageHero title="Books &amp; Publications" subtitle="Hand-printed editions, small studio books, exhibit catalogs, and commission booklets." />
    <div className="page-wrap" style={{ padding: '3rem 2rem' }}>

      {/* Tab nav */}
      <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--border)', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActive(i)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: active === i ? '2px solid var(--accent)' : '2px solid transparent',
              padding: '0.75rem 1.5rem',
              cursor: 'pointer',
              fontFamily: 'var(--font-avenir), sans-serif',
              fontSize: '0.78rem',
              fontWeight: active === i ? 700 : 400,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: active === i ? 'var(--accent)' : 'var(--body-text)',
              marginBottom: '-1px',
              transition: 'all 0.2s',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {active === 0 && (
        <div>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, maxWidth: '640px', marginBottom: '2rem', color: 'var(--body-text)' }}>
            The Editioned Books are printed in low numbered editions. The books evolve from a nebulous concept, work their way through various hand-print processes until they are finally bound at the DCArtPress studio. Woodblocks are designed and printed specifically for each book.
          </p>
          <div className="art-grid">
            {editionedBooks.map((b, i) => (
              <div key={b.title} className="art-card" style={{ opacity: b.status === 'Sold Out' ? 0.6 : 1 }}>
                <h4 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontStyle: 'italic' }}>
                  <BookPreview
                    group="Editioned Books" title={b.title} src={b.img} alt={b.alt} height={180} eager={i === 0}
                    details={[b.year, b.status, b.notes].filter(Boolean).join(' · ')} description={b.description}
                  />
                </h4>
                <p className="dims">{b.year}</p>
                {b.status === 'Available'
                  ? <>
                      <p className="price" style={{ color: 'var(--note-btn)', fontSize: '0.8rem', fontWeight: 500 }}>{b.notes ?? 'Contact for pricing'}</p>
                      <a href="mailto:Leon@DCArtPress.com" className="buy-btn" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>Inquire →</a>
                    </>
                  : <p className="price" style={{ color: '#bbb', fontStyle: 'italic' }}>Sold Out</p>
                }
              </div>
            ))}
          </div>
        </div>
      )}

      {active === 1 && (
        <div>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, maxWidth: '640px', marginBottom: '2rem', color: 'var(--body-text)' }}>
            Studio editions available from DCArtPress as well as exhibiting galleries. The edition sizes tend to be smaller for these books and they are usually experimental in nature.
          </p>
          <div className="art-grid">
            {smallEditions.map((b, i) => (
              <div key={b.title} className="art-card">
                <h4>
                  <BookPreview
                    group="Small Editions" title={b.title} src={b.img} alt={b.alt} height={160} eager={i === 0}
                    details={`${b.author} · $${b.price.toFixed(2)}`}
                  />
                </h4>
                <p className="dims">{b.author}</p>
                <p className="price">${b.price}</p>
                <button className="buy-btn">Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {active === 2 && (
        <div>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, maxWidth: '640px', marginBottom: '2rem', color: 'var(--body-text)' }}>
            Open edition books and exhibit catalogs available from the DCArtPress bookstore. These publications accompany exhibitions and document the printmaking work.
          </p>
          <div className="art-grid">
            {catalogs.map((c, i) => (
              <div key={c.title} className="art-card">
                <h4>
                  <BookPreview group="Exhibit Catalogs" title={c.title} src={c.img} alt={c.alt} height={180} eager={i === 0} details={`$${c.price.toFixed(2)}`} />
                </h4>
                <p className="price">${c.price.toFixed(2)}</p>
                <button className="buy-btn">Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {active === 3 && (
        <div style={{ maxWidth: '640px' }}>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, marginBottom: '1.5rem', color: 'var(--body-text)' }}>
            Hand-printed booklets and prints created for organizations and private clients. From mock-up to design to print to binding — each commission is a complete hand-made production.
          </p>
          <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, marginBottom: '2rem', color: 'var(--body-text)' }}>
            To inquire about a commission, please reach out directly. Each project is discussed individually and quoted based on scope, edition size, and materials.
          </p>
          <a href="mailto:Leon@DCArtPress.com" style={{ display: 'inline-block', padding: '0.65rem 1.75rem', backgroundColor: 'var(--note-btn)', color: '#fff', textDecoration: 'none', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Inquire About a Commission
          </a>
        </div>
      )}
    </div>
    </>
  )
}
