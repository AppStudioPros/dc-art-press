import type { Metadata } from 'next'
import PrintListings from '@/components/PrintListings'

export const metadata: Metadata = {
  title: 'Serigraphs',
  description: 'Hand printed serigraphs in small editions by Leon Loughridge. Printed at ArtGymDenver. Available from Dry Creek Art Press.',
}

export default function SerigraphsPage() {
  return (
    <>
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-fredericka), serif', fontSize: '2rem', color: 'var(--body-text)', marginBottom: '0.75rem' }}>Serigraphs</h1>
        <p style={{ maxWidth: '680px', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
          I create serigraphs from ink-drawn transparencies that I transfer to screens. Each color in the design gets its own transparency and screen. I pull all the prints by hand in small editions.
        </p>
        <p style={{ fontSize: '0.85rem', fontStyle: 'italic', color: '#888', marginBottom: '2rem' }}>
          Note: Some prints are gallery sales only and may not be available through this site.
        </p>
        <hr className="dc-rule" />
        <PrintListings category="Serigraphs" />
      </div>
    </>
  )
}
