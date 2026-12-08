import type { Metadata } from 'next'
import BookPreview from '../BookPreview'
import { catalogs } from '../publications'

export const metadata: Metadata = {
  title: 'Exhibit Catalogs',
  description: 'Open edition exhibit catalogs available from Dry Creek Art Press DCAP Bookstore.',
}

export default function ExhibitCatalogsPage() {
  return (
    <>
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-rye), serif', fontSize: '2rem', color: 'var(--body-text)', marginBottom: '1rem' }}>Exhibit Catalogs</h1>
        <h2 style={{ fontFamily: 'var(--font-playfair), serif', color: 'var(--gold)', fontSize: '1.3rem', marginBottom: '1.5rem' }}>Open Edition Books</h2>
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
    </>
  )
}
