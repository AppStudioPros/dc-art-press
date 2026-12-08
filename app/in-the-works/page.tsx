import type { Metadata } from 'next'
import DevotionFolio from './DevotionFolio'
import styles from './DevotionFolio.module.css'

export const metadata: Metadata = {
  title: 'A Tradition of Devotion — In The Works',
  description: 'Explore Leon Loughridge’s seven-print folio of the San Francisco de Asís Mission in Ranchos de Taos, along with watercolor studies and photographs of the hand-printing process.',
}

export default function InTheWorksPage() {
  return (
    <div className={`page-wrap ${styles.standalone}`}>
      <DevotionFolio standalone />
    </div>
  )
}
