import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import tabs from '@/components/CategoryTabs.module.css'
import { categories, coverImage, postDate, posts, type Category } from './posts'
import styles from './blog.module.css'

export default function BlogIndex({ category }: { category?: Category }) {
  const articles = category ? posts.filter(post => post.categories.includes(category)) : posts

  return (
    <>
      <PageHero title="Studio Blog" subtitle="Notes, updates, and stories from the press room." accent="Dry Creek Art Press" />
      <div className={`page-wrap ${styles.archive}`}>
        <nav id="browse-blog" className={`${tabs.nav} ${styles.filters}`} aria-label="Blog categories">
          <Link href="/blog#browse-blog" aria-current={!category ? 'page' : undefined}>All Posts</Link>
          {Object.entries(categories).map(([slug, name]) => (
            <Link key={slug} href={`/blog/categories/${slug}#browse-blog`} aria-current={slug === category ? 'page' : undefined}>
              {name}
            </Link>
          ))}
        </nav>
        <div className={styles.cards}>
          {articles.map((post, index) => (
            <article key={post.slug}>
              <Link className={styles.card} href={`/post/${post.slug}`} aria-label={post.title}>
                <div className={styles.cover}>
                  <Image src={coverImage(post)} alt="" fill loading={index === 0 ? 'eager' : 'lazy'}
                    sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 330px" />
                </div>
                <div className={styles.summary}>
                  <time dateTime={post.published}>{postDate(post.published)}</time>
                  <h2 className="display">{post.title}</h2>
                  <p>{post.excerpt}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <Link href="/publicity" className={styles.press}>View press coverage</Link>
      </div>
    </>
  )
}
