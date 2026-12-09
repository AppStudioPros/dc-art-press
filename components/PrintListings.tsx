import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'

const printsByCategory = {
  Serigraphs: [
    { title: 'Pueblo Arroyo', dims: '14 x 11', price: 525, status: 'Available', img: '/images/serigraphs/pueblo-arroyo.jpg' },
    { title: 'Summer Garden', dims: '14 x 11', price: null, status: 'Out of Stock', img: '/images/serigraphs/summer-garden.jpg' },
    { title: 'Summer Splendor', dims: '14 x 11', price: null, status: 'Out of Stock', img: '/images/serigraphs/summer-splendor.jpg' },
    { title: 'Summer Sparkle', dims: '14 x 11', price: null, status: 'Out of Stock', img: '/images/serigraphs/summer-sparkle.jpg' },
    { title: 'Snow Tracks Demo Booklet', dims: '', price: 45, status: 'Available', img: '/images/serigraphs/snow-tracks-booklet.jpg' },
    { title: 'Pecos Sunrise', dims: '14 x 11', price: null, status: 'Out of Stock', img: '/images/serigraphs/pecos-sunrise.jpg' },
  ],
  'Available Etchings': [
    { title: 'The Bear', dims: '8 x 6', price: 45, status: 'Available', img: '/images/etchings/the-bear.jpg' },
    { title: 'Covered Bridge Beaver Creek', dims: '9 x 6', price: 75, status: 'Available', img: '/images/etchings/covered-bridge.jpg' },
    { title: 'Main Street', dims: '12 x 9', price: null, status: 'Out of Stock', img: '/images/etchings/main-street.jpg' },
    { title: 'Mellow Yellow', dims: '6 x 9', price: 75, status: 'Available', img: '/images/etchings/mellow-yellow.jpg' },
    { title: 'Main Street Pair', dims: '9 x 12', price: null, status: 'Out of Stock', img: '/images/etchings/main-street-pair.jpg' },
    { title: 'Dragonfly', dims: '4 x 6', price: 30, status: 'Available', img: '/images/etchings/dragonfly.jpg' },
  ],
}

export default function PrintListings({ category }: { category: keyof typeof printsByCategory }) {
  return (
    <div className="art-grid">
      {printsByCategory[category].map(({ title, dims, price, status, img }) => {
        const alt = `${title} — print by Leon Loughridge`
        const priceLabel = status === 'Available' && price ? `$${price}` : undefined
        const details = [dims, priceLabel, status].filter(Boolean).join(' · ')

        return (
          <div key={title} className="art-card">
            <ItemPreview group={category} title={title} src={img} alt={alt} details={details}>
              <Image src={img} alt={alt} width={300} height={220} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </ItemPreview>
            <h4>{title}</h4>
            {dims && <p className="dims">{dims}</p>}
            {priceLabel
              ? <><p className="price">{priceLabel}</p><button type="button" className="buy-btn">Add to Cart</button></>
              : <p className="sold-out">{status}</p>}
          </div>
        )
      })}
    </div>
  )
}
