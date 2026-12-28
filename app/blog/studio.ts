import 'server-only'
import { cache, Children, Fragment, isValidElement, type ReactNode } from 'react'
import { getDraft, listDrafts, listPublished } from '@/lib/cms/server'
import { articleTags, bodyText, type ArticleNode, type ArticleTag, type StudioPostData } from '@/lib/blog/content'
import { author, coverImage, posts, type Post } from './posts'

const archive = new Map(posts.map(post => [post.slug, post]))

// The archived articles use plain JSX, internal links and BlogPhoto. Adapt that
// same source into editable nodes so even an older post opens with its full text.
function fromArchive(children: ReactNode): ArticleNode[] {
  return Children.toArray(children).flatMap<ArticleNode>(child => {
    if (typeof child === 'number' || typeof child === 'string') return [String(child)]
    if (!isValidElement<Record<string, unknown>>(child)) return []
    const props = child.props
    if (child.type === Fragment) return fromArchive(props.children as ReactNode)
    if (typeof props.src === 'string') {
      return [{ tag: 'img', src: props.src, alt: String(props.alt ?? ''), width: Number(props.width), height: Number(props.height) }]
    }
    const tag = typeof props.href === 'string' ? 'a' : child.type
    if (typeof tag !== 'string' || !articleTags.includes(tag as ArticleTag)) throw new Error('Unsupported archived article element')
    return [{ tag: tag as ArticleTag, ...(tag === 'a' ? { href: String(props.href) } : {}), children: fromArchive(props.children as ReactNode) }]
  })
}

const archiveBody = cache(async (slug: string) => {
  if (!archive.has(slug)) return []
  const { default: Article } = await import(`./articles/${slug}`)
  return fromArchive(Article())
})

export async function archiveDraft(slug: string): Promise<StudioPostData | null> {
  const post = archive.get(slug)
  if (!post) return null
  const body = await archiveBody(slug)
  const cover = coverImage(post)
  function findAlt(nodes: ArticleNode[]): string | undefined {
    for (const node of nodes) {
      if (typeof node === 'string') continue
      if (node.tag === 'img' && node.src === cover) return node.alt
      const inner = findAlt(node.children ?? [])
      if (inner) return inner
    }
  }
  return { ...post, byline: author, cover, coverAlt: findAlt(body) || post.title, body }
}

const publishedRecords = cache(async () => listPublished<StudioPostData>('blog'))

export const getStudioPosts = cache(async (): Promise<Post[]> => {
  const result = new Map(archive)
  for (const record of await publishedRecords()) {
    if (!record.data) {
      result.delete(record.slug)
      continue
    }
    const { title, excerpt, categories, cover, coverAlt, published, modified, showUpdated, feedId, byline, seoTitle, seoDescription } = record.data
    result.set(record.slug, { slug: record.slug, title, excerpt, categories, cover, coverAlt, published, modified, showUpdated, byline, seoTitle, seoDescription,
      feedId: archive.get(record.slug)?.feedId ?? feedId })
  }
  return [...result.values()].sort((a, b) => Date.parse(b.published) - Date.parse(a.published) || a.slug.localeCompare(b.slug))
})

export const getPostBody = cache(async (slug: string) => {
  const managed = (await publishedRecords()).find(row => row.slug === slug)
  return managed ? managed.data?.body ?? [] : archiveBody(slug)
})

export async function getPostSearchText(post: Post) {
  return [post.excerpt, bodyText(await getPostBody(post.slug))].join(' ')
}

export async function getStudioDraft(slug: string) {
  const row = await getDraft<StudioPostData>('blog', slug)
  const data = row?.data ?? await archiveDraft(slug)
  return data ? { data, version: row?.version ?? 0 } : null
}

export async function getStudioDraftList() {
  const [rows, live] = await Promise.all([listDrafts<StudioPostData>('blog'), getStudioPosts()])
  const result = new Map(live.map(post => [post.slug, { slug: post.slug, title: post.title, live: true }]))
  for (const row of rows) {
    if (row.data) result.set(row.slug, { slug: row.slug, title: row.data.title, live: result.has(row.slug) })
  }
  return [...result.values()]
}
