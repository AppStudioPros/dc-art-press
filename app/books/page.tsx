import type { Metadata } from 'next'
import StoreCatalog from '@/components/StoreCatalog'
import PageHero from '@/components/PageHero'
import BooksContent from './BooksContent'
import { bookCategories } from './categories'

export async function generateMetadata({ searchParams }: PageProps<'/books'>): Promise<Metadata> {
  const { tab, book } = await searchParams
  const category = typeof tab === 'string' && Object.hasOwn(bookCategories, tab)
    ? bookCategories[tab as keyof typeof bookCategories]
    : undefined
  const porto = !category && book === 'esbocos-do-porto'
  return {
    title: category?.title ?? (porto ? 'Esbocos do Porto' : 'Books & Publications'),
    description: 'Browse hand-printed books, exhibit catalogs, and commissioned publications by Leon Loughridge at Dry Creek Art Press.',
    alternates: { canonical: category?.canonical ?? (porto ? '/books?book=esbocos-do-porto' : '/books') },
  }
}

export default function BooksPage() {
  return (
    <>
      <PageHero title="Books &amp; Publications" subtitle="Hand-printed editions, small studio books, exhibit catalogs, and commission booklets." />
      <div className="page-wrap" style={{ padding: '3rem 2rem' }}>
        <StoreCatalog handles={['editioned-books', 'small-edition-books', 'exhibit-catalogs', 'open-edition-books',
          'commissions', 'eagle-rock-ranch-watercolor-sketches', 'benson-hotel-paintings']}>
          <BooksContent />
        </StoreCatalog>
      </div>
    </>
  )
}
