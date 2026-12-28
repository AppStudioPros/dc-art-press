import { author, type Post } from '@/app/blog/posts'

export const articleTags = ['p', 'h2', 'h3', 'strong', 'em', 'u', 'blockquote', 'ul', 'ol', 'li', 'a', 'br', 'figure', 'figcaption', 'img'] as const
export type ArticleTag = typeof articleTags[number]
export type ArticleNode = string | {
  tag: ArticleTag
  children?: ArticleNode[]
  href?: string
  src?: string
  alt?: string
  width?: number
  height?: number
}

export type StudioPostData = Omit<Post, 'slug'> & {
  byline: string
  cover: string
  coverAlt: string
  body: ArticleNode[]
}

export function emptyPost(): StudioPostData {
  const now = new Date().toISOString()
  return { title: '', published: now, modified: now, excerpt: '', categories: [], byline: author,
    cover: '', coverAlt: '', body: [], seoTitle: '', seoDescription: '' }
}

export function isContentUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 2048 || /[\s\\\u0000-\u001f]/.test(value)) return false
  if (value.startsWith('/') && !value.startsWith('//')) return true
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password }
  catch { return false }
}

export function bodyText(nodes: ArticleNode[]): string {
  return nodes.map(node => {
    if (typeof node === 'string') return node
    if (node.tag === 'img') return node.alt ?? ''
    return bodyText(node.children ?? [])
  }).join(' ')
}

export function escapeMarkup(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

// Only this allowlisted serializer supplies HTML to the visual editor.
export function editorMarkup(nodes: ArticleNode[]): string {
  return nodes.map(node => {
    if (typeof node === 'string') return escapeMarkup(node)
    if (!articleTags.includes(node.tag)) return ''
    if (node.tag === 'br') return '<br>'
    if (node.tag === 'img') {
      if (!isContentUrl(node.src)) return ''
      const dimensions = node.width && node.height ? ` width="${Number(node.width)}" height="${Number(node.height)}"` : ''
      return `<img src="${escapeMarkup(node.src)}" alt="${escapeMarkup(node.alt ?? '')}"${dimensions}>`
    }
    const href = node.tag === 'a' && isContentUrl(node.href) ? ` href="${escapeMarkup(node.href)}"` : ''
    return `<${node.tag}${href}>${editorMarkup(node.children ?? [])}</${node.tag}>`
  }).join('')
}
