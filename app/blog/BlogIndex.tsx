import Link from 'next/link'
import PageHero from '@/components/PageHero'
import BlogBrowser from './BlogBrowser'
import type { Category } from './posts'
import { getStudioPosts, getPostSearchText } from './studio'
import { normalize } from './search'
import styles from './blog.module.css'

export default async function BlogIndex({ category }: { category?: Category }) {
  const posts = await getStudioPosts()
  const articles = await Promise.all(posts.map(async post => [post.slug, normalize(await getPostSearchText(post))] as const))

  return (
    <>
      <PageHero title="Studio Blog" subtitle="Notes, updates, and stories from the press room." accent="Dry Creek Art Press" />
      <div className={`page-wrap ${styles.archive}`}>
        <BlogBrowser posts={posts} category={category} articleText={Object.fromEntries(articles)} />
        <Link href="/publicity" className={styles.press}>View press coverage</Link>
      </div>
    </>
  )
}
