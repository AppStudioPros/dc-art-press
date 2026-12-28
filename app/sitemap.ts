import type { MetadataRoute } from 'next'
import { aboutTabs, moreTabs, printTabs, tabSlug } from '@/lib/categories'
import { categories } from './blog/posts'
import { getStudioPosts } from './blog/studio'
import { publishedEvents } from '@/lib/events/server'
import { bookTabs } from './books/categories'
import { press } from './publicity/press'

const BASE = 'https://www.dcartpress.com'
const now = new Date()

function tabUrls(path: string, tabs: readonly string[]) {
  // The first tab is already available at the parent URL.
  return tabs.slice(1).map(tab => ({ url: `${BASE}${path}?tab=${tabSlug(tab)}` }))
}

export const revalidate = 60
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, events] = await Promise.all([getStudioPosts(), publishedEvents()])
  return [
    { url: BASE, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/original-prints-sketches`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...tabUrls('/original-prints-sketches', printTabs),
    { url: `${BASE}/events` },
    ...events.map(event => ({ url: `${BASE}/events/${event.slug}` })),
    { url: `${BASE}/books`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    ...tabUrls('/books', bookTabs),
    { url: `${BASE}/books?book=esbocos-do-porto` },
    { url: `${BASE}/TraditionsofDevotion`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    ...tabUrls('/about', aboutTabs),
    { url: `${BASE}/publicity`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    ...press.map(entry => ({ url: `${BASE}/publicity/${entry.slug}` })),
    { url: `${BASE}/a-bit-more`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    ...tabUrls('/a-bit-more', moreTabs),
    { url: `${BASE}/process`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.75 },
    ...Object.keys(categories).map(category => ({ url: `${BASE}/blog/categories/${category}` })),
    ...posts.map(post => ({ url: `${BASE}/post/${post.slug}`, lastModified: post.modified })),
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.8 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/shipping-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
