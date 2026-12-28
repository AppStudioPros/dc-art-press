import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { author, blogFeed, categories, coverImage, postDate } from '@/app/blog/posts'
import { getPostBody, getStudioPosts } from '@/app/blog/studio'
import ArticleBody from '@/app/blog/ArticleBody'
import styles from '@/app/blog/blog.module.css'

type Props = PageProps<'/post/[slug]'>

export const dynamic = 'force-dynamic'

async function getPost(params: Props['params']) {
  const { slug } = await params
  const post = (await getStudioPosts()).find(entry => entry.slug === slug)
  if (!post) notFound()
  return post
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params)
  const url = `/post/${post.slug}`
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: url, types: blogFeed },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.excerpt,
      images: coverImage(post) ? [coverImage(post)] : [],
      publishedTime: post.published,
      modifiedTime: post.modified,
      siteName: 'Dry Creek Art Press',
    },
  }
}

export default async function PostPage({ params }: Props) {
  const post = await getPost(params)
  const [body, posts] = await Promise.all([getPostBody(post.slug), getStudioPosts()])
  const index = posts.indexOf(post)
  const newer = posts[index - 1]
  const older = posts[index + 1]
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: `https://www.dcartpress.com/post/${post.slug}`,
    headline: post.title,
    author: { '@type': 'Person', name: !post.byline || post.byline === author ? 'Leon Loughridge' : post.byline,
      url: !post.byline || post.byline === author || post.byline === 'Leon Loughridge' ? 'https://www.dcartpress.com/about' : undefined },
    publisher: { '@type': 'Organization', name: 'Dry Creek Art Press' },
    datePublished: post.published,
    dateModified: post.modified,
    description: post.excerpt,
    image: coverImage(post) ? new URL(coverImage(post), 'https://www.dcartpress.com').href : undefined,
  }

  return (
    <article className={styles.article}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      }} />
      <header className={styles.heading}>
        <Link href="/blog#browse-blog">← Studio Blog</Link>
        <h1 className="display">{post.title}</h1>
        <p>
          {!post.byline || post.byline === author || post.byline === 'Leon Loughridge'
            ? <Link href="/about" rel="author">{post.byline || author}</Link> : <span>{post.byline}</span>}
          {' · '}<time dateTime={post.published}>{postDate(post.published)}</time>
          {post.showUpdated && <> · Updated <time dateTime={post.modified}>{postDate(post.modified)}</time></>}
        </p>
        {post.categories.length > 0 && (
          <nav className={styles.topics} aria-label="Filed under">
            {post.categories.map(category => (
              <Link key={category} href={`/blog/categories/${category}#browse-blog`}>{categories[category]}</Link>
            ))}
          </nav>
        )}
      </header>
      <div className={styles.body}>
        <ArticleBody nodes={body} cover={post.cover} coverAlt={post.coverAlt} />
      </div>
      <nav className={styles.neighbors} aria-label="More studio posts">
        {newer && <Link rel="next" href={`/post/${newer.slug}`}>← {newer.title}</Link>}
        {older && <Link rel="prev" href={`/post/${older.slug}`}>{older.title} →</Link>}
      </nav>
    </article>
  )
}
