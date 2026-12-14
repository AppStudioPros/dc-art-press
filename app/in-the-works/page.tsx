import type { Metadata } from 'next'
import StoreCatalog from '@/components/StoreCatalog'
import DevotionFolio from './DevotionFolio'
import styles from './DevotionFolio.module.css'

export const metadata: Metadata = {
  title: 'A Tradition of Devotion — In The Works',
  alternates: { canonical: '/in-the-works' },
  description: 'Explore Leon Loughridge’s seven-print folio of the San Francisco de Asís Mission in Ranchos de Taos, along with watercolor studies and photographs of the hand-printing process.',
}

export default function InTheWorksPage() {
  return (
    <article aria-labelledby="devotion-title" className={`page-wrap ${styles.project}`}>
      <header>
        <h1 id="devotion-title" className={styles.title}>A Tradition of Devotion</h1>
        <div className={styles.intro}>
          <p>
            Every year, the San Francisco de Asís Mission in Ranchos de Taos receives a fresh coat of adobe. The tradition dates back to the mission’s construction in 1820.
          </p>
          <p>
            Leon Loughridge painted the annual repairs in watercolor over several years, then used those studies to make six woodblocks and a lithograph. He hand-printed the works and assembled them in custom folios at Dry Creek Art Press.
          </p>
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>Folio size and edition</dt>
            <dd>Sixteen folios and two artist proofs. Each folio holds seven hand-printed works on 14 × 11-inch paper.</dd>
          </div>
          <div>
            <dt>Pricing</dt>
            <dd>The studio estimated $2,600 for the set of seven prints.</dd>
          </div>
          <div>
            <dt>Exhibition</dt>
            <dd>
              The opening reception was October 16, 2026, at <a href="https://mclarryfineart.com/exhibitions">McLarry Fine Art</a> in Santa Fe, New Mexico. Select woodblocks were offered individually at the opening.
            </dd>
          </div>
        </dl>
      </header>
      <StoreCatalog handles={[
        'a-tradition-of-devotion-folio-prints', 'a-tradition-of-devotion-watercolors', 'a-tradition-of-devotion-large-woodblocks',
      ]}>
        <DevotionFolio />
      </StoreCatalog>
    </article>
  )
}
