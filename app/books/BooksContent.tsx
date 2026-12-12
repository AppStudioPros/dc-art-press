'use client'

import { useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import CategoryTabs from '@/components/CategoryTabs'
import CommissionProjects from './CommissionProjects'
import { inStockFirst } from '@/lib/store'
import ProductGrid, { ProductCard, useListings } from '@/components/ProductGrid'
import PortoIllustrations from './PortoIllustrations'
import { editionedBooks, smallEditions } from './publications'
import { bookTabs } from './categories'
import styles from './BooksContent.module.css'

function editionInfo(title: string) {
  return editionedBooks.find(item => item.title.toLowerCase() === title.toLowerCase())
}

function EditionedBooks() {
  const listings = useListings('editioned-books')
  const products = listings && inStockFirst(listings.map(product => {
    const book = editionInfo(product.title)
    if (!product.variants.length && book?.status === 'Sold Out') return { ...product, soldOut: true }
    return product
  }))
  const showingPorto = useSearchParams().get('book') === 'esbocos-do-porto'

  const bookNavigation = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    if (!restoreFocus.current) return
    bookNavigation.current?.focus()
    restoreFocus.current = false
  }, [showingPorto])

  function selectPorto(open: boolean) {
    restoreFocus.current = true
    const url = new URL(window.location.href)
    if (open) url.searchParams.set('book', 'esbocos-do-porto')
    else url.searchParams.delete('book')
    window.history.pushState(null, '', url)
  }

  if (showingPorto) {
    return (
      <>
        <button ref={bookNavigation} type="button" className={styles.detailsButton} onClick={() => selectPorto(false)}>← All editioned books</button>
        <PortoIllustrations />
      </>
    )
  }

  return (
    <>
      <p className={styles.intro}>I print and bind these numbered editions in my studio. Each book begins with watercolor sketches, which I use to design the woodblocks or serigraphs that accompany the text.</p>
      <hr className="dc-rule" />
      <ProductGrid products={products} group="Editioned Books">
        {product => {
          const book = editionInfo(product.title)
          const details = [book?.format, book?.year].filter(Boolean).join(' · ')
          return (
            <ProductCard key={product.handle} product={product}
              group="Editioned Books" details={details} compact>
              <div className={styles.actions}>
                {product.handle === 'esbocos-do-porto' && <button ref={bookNavigation} type="button" onClick={() => selectPorto(true)}>Explore the illustrations</button>}
                {book?.promoUrl && <a href={book.promoUrl}>View promo sheet (PDF)</a>}
              </div>
            </ProductCard>
          )
        }}
      </ProductGrid>
    </>
  )
}

function PricedBooks({ small }: { small: boolean }) {
  const group = small ? 'Small Editions' : 'Exhibit Catalogs'
  const products = useListings(...(small ? ['small-edition-books'] : ['exhibit-catalogs', 'open-edition-books']))
  return (
    <>
      <p className={styles.intro}>{small
        ? 'Small editions from the studio, made with a mix of hand and digital printing.'
        : 'Open edition books and catalogs from exhibitions and woodblock series.'}</p>
      <hr className="dc-rule" />
      <ProductGrid products={products} group={group}>
        {product => {
          const book = small && smallEditions.find(item => item.title.toLowerCase() === product.title.toLowerCase())
          return <ProductCard key={product.handle} product={product} group={group} details={book ? book.author : undefined} compact />
        }}
      </ProductGrid>
    </>
  )
}

export default function BooksContent() {
  return (
    <CategoryTabs tabs={bookTabs} label="Book categories" id="browse-books" panelId="book-panel">
      {active => {
        switch (active) {
          case 'Editioned Books': return <EditionedBooks />
          case 'Small Editions': return <PricedBooks small />
          case 'Exhibit Catalogs': return <PricedBooks small={false} />
          case 'Commissions': return <CommissionProjects />
        }
      }}
    </CategoryTabs>
  )
}
