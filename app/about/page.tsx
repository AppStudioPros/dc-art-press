import type { Metadata } from 'next'
import { connection } from 'next/server'
import PageHero from '@/components/PageHero'
import { aboutTabs, tabMetadata } from '@/lib/categories'
import AboutContent from './AboutContent'

export async function generateMetadata({ searchParams }: PageProps<'/about'>): Promise<Metadata> {
  const { tab } = await searchParams
  return {
    ...tabMetadata('/about', 'About Leon Loughridge', aboutTabs, tab),
    description: 'Visit Leon Loughridge’s studio, learn about his printmaking process and collections, and find galleries exhibiting his work.',
  }
}

export default async function AboutPage() {
  await connection()
  return (
    <>
      <PageHero title="About" subtitle="Leon Loughridge, Dry Creek Art Press, and the world of handmade printmaking." accent="Dry Creek Art Press" />
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <AboutContent />
      </div>
    </>
  )
}
