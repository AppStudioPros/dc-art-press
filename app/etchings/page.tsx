import StoreCatalog from '@/components/StoreCatalog'
import type { Metadata } from 'next'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'
import PrintListings from '@/components/PrintListings'

export const metadata: Metadata = {
  title: 'Etchings',
  description: 'Intaglio prints using various techniques by Leon Loughridge. Available etchings from Dry Creek Art Press, Denver Colorado.',
}

export default function EtchingsPage() {
  return (
    <StoreCatalog handles={['etchings']}>
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <div className="dc-grid-2-sm" style={{ marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-fredericka), serif', fontSize: '2rem', color: 'var(--body-text)', marginBottom: '1rem' }}>Etchings</h1>
            <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
              I start by incising an image into a metal plate. I press ink into the incised lines, wipe the surface clean, and align damp paper with the plate before running it through the etching press. The pressure pushes the paper into the lines, transferring the ink to create the finished print.
            </p>
            <p style={{ fontSize: '0.9rem' }}>
              Intaglio printing is one of the oldest printmaking techniques, dating back to the 15th century.
            </p>
          </div>
          <ItemPreview group="Printmaking process" title="Printmaking at Dry Creek Art Press" src="/images/process/72263d_136cd6a7.jpg">
            <Image src="/images/process/72263d_136cd6a7.jpg" alt="Printmaking process at Dry Creek Art Press" width={540} height={200} style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }} />
          </ItemPreview>
        </div>
        <hr className="dc-rule" />
        <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.4rem', margin: '1.5rem 0 1rem' }}>Available Etchings</h2>
        <PrintListings category="Available Etchings" />
      </div>
    </StoreCatalog>
  )
}
