import { stat } from 'node:fs/promises'
import { join } from 'node:path'
import { author, categories, coverImage, posts, type Post } from '../blog/posts'

export const dynamic = 'force-static'

const origin = 'https://www.dcartpress.com'

function xml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

async function feedItem(post: Post) {
  const url = `${origin}/post/${post.slug}`
  const cover = coverImage(post)
  const { size } = await stat(join(process.cwd(), 'public', cover))
  return `<item>
    <title>${xml(post.title)}</title>
    <description>${xml(post.excerpt)}</description>
    <link>${url}</link>
    <guid isPermaLink="false">${post.feedId ?? url}</guid>
    <pubDate>${new Date(post.published).toUTCString()}</pubDate>
    <dc:creator>${author}</dc:creator>
    ${post.categories.map(key => `<category>${xml(categories[key])}</category>`).join('')}
    <enclosure url="${origin}${cover}" length="${size}" type="image/webp" />
  </item>`
}

export async function GET() {
  const items = await Promise.all(posts.slice(0, 20).map(feedItem))
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom" version="2.0">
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
