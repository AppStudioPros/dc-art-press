import { stat } from 'node:fs/promises'
import { join } from 'node:path'
import { author, categories, coverImage, type Post } from '../blog/posts'

import { getStudioPosts } from '../blog/studio'

export const dynamic = 'force-dynamic'

const origin = 'https://www.dcartpress.com'

function xml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

async function feedItem(post: Post) {
  const url = `${origin}/post/${post.slug}`
  const cover = coverImage(post)
  let media = ''
  if (cover) {
    const src = xml(new URL(cover, origin).href)
    // The existing archive has WebP enclosures with a byte length. Uploaded
    // artwork can use its thumbnail URL even when storage has no local file.
    const file = /^\/images\/blog\/[a-z0-9-]+\.webp$/.test(cover)
      ? await stat(join(process.cwd(), 'public', cover)).catch(() => null) : null
    media = file ? `<enclosure url="${src}" length="${file.size}" type="image/webp" />` : `<media:thumbnail url="${src}" />`
  }
  return `<item>
    <title>${xml(post.title)}</title>
    <description>${xml(post.excerpt)}</description>
    <link>${url}</link>
    <guid isPermaLink="false">${xml(post.feedId ?? url)}</guid>
    <pubDate>${new Date(post.published).toUTCString()}</pubDate>
    <dc:creator>${xml(post.byline || author)}</dc:creator>
    ${post.categories.map(key => `<category>${xml(categories[key])}</category>`).join('')}
    ${media}
  </item>`
}

export async function GET() {
  const posts = await getStudioPosts()
  const items = await Promise.all(posts.slice(0, 20).map(feedItem))
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:media="http://search.yahoo.com/mrss/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom" version="2.0">
  <channel>
    <title>DCArtPress</title>
    <description>Woodblocks and Editioned Books by Leon Loughridge</description>
    <link>${origin}/blog</link>
    <atom:link href="${origin}/blog-feed.xml" rel="self" type="application/rss+xml" />
    ${items.join('\n')}
  </channel>
</rss>`
  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
