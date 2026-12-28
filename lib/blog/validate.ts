import { categories } from '@/app/blog/posts'
import { articleTags, bodyText, isContentUrl, type ArticleNode, type ArticleTag } from './content'

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function short(value: unknown, length: number): value is string {
  return typeof value === 'string' && value.length <= length
}

function validNodes(value: unknown, published: boolean): value is ArticleNode[] {
  let total = 0
  function visit(nodes: unknown, depth: number): boolean {
    if (depth > 20 || !Array.isArray(nodes)) return false
    return nodes.every(node => {
      if (++total > 7000) return false
      if (typeof node === 'string') return short(node, 30000)
      if (!object(node) || !articleTags.includes(node.tag as ArticleTag)) return false
      if (node.tag === 'br') return true
      if (node.tag === 'img') {
        return isContentUrl(node.src) && short(node.alt, 500) && (!published || Boolean(node.alt.trim())) &&
          [node.width, node.height].every(n => n === undefined || (typeof n === 'number' && Number.isInteger(n) && n > 0 && n <= 30000))
      }
      if (node.tag === 'a' && !isContentUrl(node.href)) return false
      return visit(node.children, depth + 1)
    })
  }
  return visit(value, 0)
}

export function validateStudioPost(data: unknown, publishing: boolean): string | null {
  if (!object(data)) return 'The post could not be read.'
  if (!short(data.title, 220) || !data.title.trim()) return 'Give the post a title.'
  if (!short(data.excerpt, 1000) || !short(data.byline, 120)) return 'Check the excerpt and author.'
  if (publishing && (!data.excerpt.trim() || !data.byline.trim())) return 'Add an excerpt and author before publishing.'
  if (['published', 'modified'].some(key => !short(data[key], 40) || !Number.isFinite(Date.parse(data[key] as string)))) return 'Choose a valid publication date.'
  if (!Array.isArray(data.categories) || !data.categories.every(key => typeof key === 'string' && Object.hasOwn(categories, key))) return 'Choose a valid category.'
  if (!short(data.cover, 2048) || (data.cover && !isContentUrl(data.cover)) || !short(data.coverAlt, 500)) return 'Check the featured image.'
  if (publishing && data.cover && !data.coverAlt.trim()) return 'Describe the featured image before publishing.'
  if (data.seoTitle !== undefined && !short(data.seoTitle, 220)) return 'Shorten the search title.'
  if (data.seoDescription !== undefined && !short(data.seoDescription, 600)) return 'Shorten the search description.'
  if (data.feedId !== undefined && !short(data.feedId, 240)) return 'The feed identifier is invalid.'
  if (data.showUpdated !== undefined && typeof data.showUpdated !== 'boolean') return 'The update display setting is invalid.'
  if (!validNodes(data.body, publishing)) return 'Check article images, links and formatting. Each published image needs a description.'
  if (publishing && !bodyText(data.body).trim()) return 'Add a paragraph or artwork before publishing.'
  return null
}
