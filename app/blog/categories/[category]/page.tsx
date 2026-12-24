import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogIndex from '../../BlogIndex'
import { blogFeed, categories, type Category } from '../../posts'

type Props = PageProps<'/blog/categories/[category]'>

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(categories).map(category => ({ category }))
}

async function getCategory(params: Props['params']) {
  const { category } = await params
  if (!Object.hasOwn(categories, category)) notFound()
  return category as Category
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategory(params)
  return {
    title: `${categories[category]} | Studio Blog`,
    description: `Posts about ${categories[category].toLowerCase()} by Leon Loughridge at Dry Creek Art Press.`,
    alternates: { canonical: `/blog/categories/${category}`, types: blogFeed },
  }
}

export default async function CategoryPage({ params }: Props) {
  return <BlogIndex category={await getCategory(params)} />
}
