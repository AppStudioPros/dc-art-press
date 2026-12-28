'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, Search } from 'lucide-react'
import { categories, coverImage, postDate, type Category, type Post } from './posts'
import { getYears, searchPosts, sorting, type Filters } from './search'
import styles from './blog.module.css'

const defaults: Filters = { query: '', category: '', year: '', sort: 'newest' }

type Props = {
  posts: Post[]
  category?: Category
  articleText: Record<string, string>
}

export default function BlogBrowser({ category, articleText, posts }: Props) {
  const [filters, setFilters] = useState<Filters>({ ...defaults, category: category ?? '' })
  const availableYears = useMemo(() => getYears(posts), [posts])
  const articles = searchPosts(filters, articleText, posts)
  const filtered = Boolean(filters.query || filters.category || filters.year)

  useEffect(() => {
    function restore() {
      const { pathname, searchParams } = new URL(window.location.href)
      const topic = pathname.split('/').at(-1) ?? ''
      const year = searchParams.get('year') ?? ''
      const sort = searchParams.get('sort')
      setFilters({
        category: Object.hasOwn(categories, topic) ? topic : '',
        query: searchParams.get('q') ?? '',
        year: availableYears.includes(year) ? year : '',
        sort: sort === 'oldest' || sort === 'relevant' ? sort : 'newest',
      })
    }

    restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [availableYears])

  function update(changes: Partial<Filters>) {
    const next = { ...filters, ...changes }
    setFilters(next)
    const url = new URL(window.location.href)
    url.pathname = next.category ? `/blog/categories/${next.category}` : '/blog'
    if (next.query) url.searchParams.set('q', next.query)
    else url.searchParams.delete('q')
    if (next.year) url.searchParams.set('year', next.year)
    else url.searchParams.delete('year')
    if (next.sort === 'newest') url.searchParams.delete('sort')
    else url.searchParams.set('sort', next.sort)
    window.history.replaceState(null, '', url)
  }

  return (
    <>
      <div id="browse-blog" className={styles.filters} role="search" aria-label="Studio Blog">
        <label className={styles.search}>
          Search
          <span>
            <Search aria-hidden="true" size={18} />
            <input type="search" placeholder="Title or keyword" value={filters.query}
              onChange={event => update({ query: event.target.value })} />
          </span>
        </label>
        <label className={styles.category}>
          Category
          <span>
            <select value={filters.category} onChange={event => update({ category: event.target.value })}>
              <option value="">All categories</option>
              {Object.entries(categories).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
            <ChevronDown aria-hidden="true" size={16} />
          </span>
        </label>
        <label>
          Year
          <span>
            <select value={filters.year} onChange={event => update({ year: event.target.value })}>
              <option value="">All years</option>
              {availableYears.map(year => <option key={year}>{year}</option>)}
            </select>
            <ChevronDown aria-hidden="true" size={16} />
          </span>
        </label>
        <label>
          Sort by
          <span>
            <select value={filters.sort} onChange={event => update({ sort: event.target.value as Filters['sort'] })}>
              {Object.entries(sorting).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
            <ChevronDown aria-hidden="true" size={16} />
          </span>
        </label>
      </div>
      <div className={styles.status}>
        <span role="status">
          {filtered && (articles.length === 0 ? 'No posts found.' : `${articles.length} ${articles.length === 1 ? 'post' : 'posts'}`)}
        </span>
        {filtered && <button type="button" onClick={() => update(defaults)}>Clear filters</button>}
      </div>
      <div className={styles.cards}>
        {articles.map((post, index) => (
          <article key={post.slug}>
            <Link className={styles.card} href={`/post/${post.slug}`} aria-label={post.title}>
              {coverImage(post) && <div className={styles.cover}>
                <Image src={coverImage(post)} alt={post.coverAlt ?? ''} unoptimized={Boolean(post.cover)} fill loading={index === 0 ? 'eager' : 'lazy'}
                  sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 330px" />
              </div>}
              <div className={styles.summary}>
                <time dateTime={post.published}>{postDate(post.published)}</time>
                <h2 className="display">{post.title}</h2>
                <p>{post.excerpt}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  )
}
