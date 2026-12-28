import { categories, type Post } from './posts'

export const sorting = { newest: 'Newest', oldest: 'Oldest', relevant: 'Relevant' }

export type Filters = {
  query: string
  category: string
  year: string
  sort: keyof typeof sorting
}

const publicationYear = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric' })
export function getYears(entries: Post[]) {
  return [...new Set(entries.map(post => publicationYear.format(new Date(post.published))))].sort().reverse()
}

export function normalize(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

function relevance(post: Post, body: string, phrase: string, words: string[]) {
  const title = normalize(post.title)
  const topics = normalize(post.categories.map(key => categories[key]).join(' '))
  let score = 0

  for (const word of words) {
    const inTitle = title.includes(word)
    const inTopics = topics.includes(word)
    const occurrences = body.split(word).length - 1
    if (!inTitle && !inTopics && !occurrences) return 0
    if (inTitle) score += 20
    if (inTopics) score += 4
    score += Math.min(occurrences, 8)
  }

  if (title === phrase) score += 100
  if (title.includes(phrase)) score += 40
  if (body.includes(phrase)) score += 10
  return score
}

export function searchPosts(filters: Filters, articleText: Record<string, string>, entries: Post[]) {
  const phrase = normalize(filters.query)
  const words = [...new Set(phrase.split(' '))]
  const matches = []

  for (const post of entries) {
    if (filters.category && !post.categories.some(key => key === filters.category)) continue
    if (filters.year && publicationYear.format(new Date(post.published)) !== filters.year) continue
    const score = phrase ? relevance(post, articleText[post.slug] ?? '', phrase, words) : 1
    if (score > 0) matches.push({ post, score })
  }

  matches.sort((a, b) => {
    if (filters.sort === 'relevant' && a.score !== b.score) return b.score - a.score
    const newestFirst = Date.parse(b.post.published) - Date.parse(a.post.published)
    return filters.sort === 'oldest' ? -newestFirst : newestFirst
  })
  return matches.map(match => match.post)
}
