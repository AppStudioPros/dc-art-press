import type { Metadata } from 'next'
import BookPreview from '../BookPreview'
import { smallEditions } from '../publications'

export const metadata: Metadata = {
  title: 'Small Edition Books',
  description: 'Small edition and studio books available from Dry Creek Art Press. Titles by Leon Loughridge and others.',
}

export default function SmallEditionsPage() {
  return (
    <>
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-rye), serif', fontSize: '2rem', color: 'var(--body-text)', marginBottom: '1rem' }}>Small Edition Books</h1>
        <p style={{ maxWidth: '700px', fontSize: '0.9rem', marginBottom: '2rem' }}>
          Studio editions available from DCArtPress as well as exhibiting galleries. The edition sizes tend to be smaller for these books and they are usually experimental in nature.
        </p>
        <hr className="dc-rule" />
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
    </>
  )
}
