import StoreCatalog from '@/components/StoreCatalog'
import type { Metadata } from 'next'
import CommissionProjects from './CommissionProjects'

export const metadata: Metadata = {
  title: 'Commissions',
  description: 'Commission projects from Dry Creek Art Press — hand-printed booklets, maps, and folio prints for organizations and private clients. Leon Loughridge, Denver Colorado.',
}

export default function CommissionsPage() {
  return (
    <div className="page-wrap" style={{ padding: '2rem' }}>
      <h1 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '2rem', marginBottom: '1rem' }}>Commissions</h1>
      <StoreCatalog handles={['commissions', 'eagle-rock-ranch-watercolor-sketches', 'benson-hotel-paintings']}>
        <CommissionProjects />
      </StoreCatalog>
    </div>
  )
}
