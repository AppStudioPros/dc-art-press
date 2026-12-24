import type { Metadata } from 'next'
import BlogIndex from './BlogIndex'
import { blogFeed } from './posts'

export const metadata: Metadata = {
  title: 'Studio Blog',
  description: 'Follow Leon Loughridge as he sketches, carves woodblocks, prints in color, and binds books at Dry Creek Art Press.',
  alternates: { canonical: '/blog', types: blogFeed },
}

export default function BlogPage() {
  return <BlogIndex />
}
