import type { Metadata } from 'next'
import BookPreview from '../BookPreview'
import { editionedBooks } from '../publications'

export const metadata: Metadata = {
  title: 'Editioned Books',
  description: 'Limited edition hand-printed and bound books by Leon Loughridge at Dry Creek Art Press. Available titles include Esboccos de Porto, Chaco Sojourn, Gorge Songs, and more.',
}

export default function EditionedBooksPage() {
  return (
    <>
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-rye), serif', fontSize: '2rem', color: 'var(--body-text)', marginBottom: '1rem' }}>Editioned Books</h1>
        <p style={{ maxWidth: '700px', fontSize: '0.9rem', marginBottom: '2rem' }}>
          The Editioned Books are printed in low numbered editions. The books evolve from a nebulous concept, work their way through various hand-print processes until they are finally bound at the DCArtPress studio. Woodblocks are designed and printed specifically for each book.
        </p>
        <hr className="dc-rule" />
        {editionedBooks.map((b, i) => (
          <div key={b.title} className="dc-grid-book-entry" style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border)' }}>
            <BookPreview
              group="Editioned Books" title={b.title} src={b.img} alt={b.alt} height={130} eager={i === 0} showTitle={false}
              details={[b.year, b.status, b.notes].filter(Boolean).join(' · ')} description={b.description}
            />
            <div>
              <h3 style={{ fontFamily: 'var(--font-playfair), serif', fontSize: '1.15rem', color: 'var(--body-text)', marginBottom: '0.3rem' }}>{b.title}</h3>
              <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.5rem' }}>{b.year}</p>
              {b.status === 'Available'
                ? <p style={{ fontSize: '0.85rem', color: 'var(--note-btn)', fontWeight: 500 }}>Available {b.notes ? `— ${b.notes}` : ''}</p>
                : <p style={{ fontSize: '0.85rem', color: '#999', fontStyle: 'italic' }}>Sold Out</p>}
              {b.status === 'Available' && (
                <a href="mailto:Leon@DCArtPress.com" style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--nav-link)', textDecoration: 'underline' }}>
                  Inquire →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
