import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import Link from 'next/link'
import ts from 'typescript'
import PageHero from '@/components/PageHero'
import BlogBrowser from './BlogBrowser'
import { posts, type Category } from './posts'
import { normalize } from './search'
import styles from './blog.module.css'

// Read the same article text used by the post pages when prerendering the archive.
async function articleText(slug: string) {
  const path = join(process.cwd(), 'app/blog/articles', `${slug}.tsx`)
  const source = ts.createSourceFile(path, await readFile(path, 'utf8'), ts.ScriptTarget.Latest)
  const text: string[] = []

  function visit(node: ts.Node) {
    if (ts.isJsxText(node)) text.push(node.text)
    else ts.forEachChild(node, visit)
  }

  visit(source)
  return normalize(text.join(' ').replace(/&(?:#x27|quot|amp);/g, ' '))
}

export default async function BlogIndex({ category }: { category?: Category }) {
  const articles = await Promise.all(posts.map(async post => [post.slug, await articleText(post.slug)] as const))

  return (
    <>
      <PageHero title="Studio Blog" subtitle="Notes, updates, and stories from the press room." accent="Dry Creek Art Press" />
      <div className={`page-wrap ${styles.archive}`}>
        <BlogBrowser category={category} articleText={Object.fromEntries(articles)} />
        <Link href="/publicity" className={styles.press}>View press coverage</Link>
      </div>
    </>
  )
}
