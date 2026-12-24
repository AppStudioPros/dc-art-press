import type { Metadata } from 'next'
import { Suspense } from 'react'
import DevotionFolio from './DevotionFolio'
import styles from './DevotionFolio.module.css'

export const metadata: Metadata = {
  title: 'Traditions of Devotion',
  alternates: { canonical: '/TraditionsofDevotion' },
  description: 'Explore Leon Loughridge’s seven-print folio of the San Francisco de Asís Mission in Ranchos de Taos, along with watercolor studies and photographs of the hand-printing process.',
}

export default function TraditionsOfDevotionPage() {
  return (
    <article aria-labelledby="devotion-title" className={`page-wrap ${styles.project}`}>
      <header>
        <h1 id="devotion-title" className={styles.title}>Traditions of Devotion</h1>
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
            <dt>Exhibition</dt>
            <dd>
              Watch for a new exhibit venue to be announced in January. The collection was on display at <a href="https://mclarryfineart.com/exhibitions">McLarry Fine Art</a> in Santa Fe, New Mexico during October 2026.
            </dd>
          </div>
        </dl>
      </header>
      <Suspense>
        <DevotionFolio />
      </Suspense>
    </article>
  )
}
