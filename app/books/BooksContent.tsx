'use client'

import { useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import CategoryTabs from '@/components/CategoryTabs'
import CommissionProjects from '../commissions/CommissionProjects'
import DevotionFolio from '../in-the-works/DevotionFolio'
import BookPreview from './BookPreview'
import PortoIllustrations from './PortoIllustrations'
import { catalogs, editionedBooks, smallEditions } from './publications'
import { bookTabs } from './categories'
import styles from './BooksContent.module.css'

function inquiry(title: string) {
  return `mailto:Leon@DCArtPress.com?subject=${encodeURIComponent(title)}`
}

function EditionedBooks({ linkToLiveStore }: { linkToLiveStore: boolean }) {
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
      <div className="art-grid">
        {editionedBooks.map((book, index) => (
          <div key={book.title} className="art-card" style={{ opacity: book.status === 'Sold Out' ? 0.6 : 1 }}>
            <h4 className={styles.editionTitle}>
              <BookPreview group="Editioned Books" title={book.title} src={book.img} alt={book.alt}
                height={180} eager={index === 0} details={[book.format, book.year, book.price != null ? `$${book.price.toLocaleString('en-US')}` : undefined, book.status, book.notes].filter(Boolean).join(' · ')} description={book.description} />
            </h4>
            {(book.year || book.format) && <p className="dims">{[book.format, book.year].filter(Boolean).join(' · ')}</p>}
            {book.price != null && <p className="price">${book.price.toLocaleString('en-US')}</p>}
            <p className={book.status === 'Sold Out' ? 'sold-out' : 'price'}>{book.status === 'Available' ? book.notes ?? book.status : book.status}</p>
            <div className={styles.actions}>
              {book.title === 'Esbocos do Porto' && <button ref={bookNavigation} type="button" onClick={() => selectPorto(true)}>Explore the illustrations</button>}
              {book.promoUrl && <a href={book.promoUrl}>View promo sheet (PDF)</a>}
              {linkToLiveStore && book.bookstoreUrl && <a href={book.bookstoreUrl}>{book.bookstoreLabel ?? 'View in bookstore'}</a>}
              {book.status !== 'Sold Out' && <a href={inquiry(book.title)}>Inquire</a>}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function PricedBooks({ small, linkToLiveStore }: { small: boolean; linkToLiveStore: boolean }) {
  const group = small ? 'Small Editions' : 'Exhibit Catalogs'
  const items = small ? smallEditions : catalogs
  return (
    <>
      <p className={styles.intro}>{small
        ? 'Small editions from the studio, made with a mix of hand and digital printing.'
        : 'Open edition books and catalogs from exhibitions and woodblock series.'}</p>
      <div className="art-grid">
        {items.map((book, index) => {
          const author = 'author' in book ? book.author : undefined
          const price = book.price == null ? undefined : `$${book.price.toFixed(2)}`
          const bookstore = linkToLiveStore && book.status !== 'Confirm availability' ? book.bookstoreUrl ?? book.detailsUrl : undefined
          return (
            <div key={book.title} className="art-card">
              <h4>
                <BookPreview group={group} title={book.title} src={book.img} alt={book.alt} height={small ? 160 : 180}
                  eager={index === 0} description={book.description} details={[author, price, book.status === 'Out of stock' ? book.status : undefined].filter(Boolean).join(' · ')} />
              </h4>
              {author && <p className="dims">{author}</p>}
              {price && <p className="price">{price}</p>}
              {book.status === 'Out of stock'
                ? <p className="sold-out">Out of stock</p>
                : <a className={styles.bookLink} href={bookstore ?? inquiry(book.title)}>{bookstore ? 'View in bookstore' : 'Ask about this edition'}</a>}
            </div>
          )
        })}
      </div>
    </>
  )
}

export default function BooksContent({ linkToLiveStore }: { linkToLiveStore: boolean }) {
  return (
    <CategoryTabs tabs={bookTabs} label="Book categories" id="browse-books" panelId="book-panel">
      {active => {
        switch (active) {
          case 'Editioned Books': return <EditionedBooks linkToLiveStore={linkToLiveStore} />
          case 'Small Editions': return <PricedBooks small linkToLiveStore={linkToLiveStore} />
          case 'Exhibit Catalogs': return <PricedBooks small={false} linkToLiveStore={linkToLiveStore} />
          case 'A Tradition of Devotion': return <DevotionFolio />
          case 'Commissions': return <CommissionProjects />
        }
      }}
    </CategoryTabs>
  )
}
