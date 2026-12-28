import 'server-only'
import { listPublished, getPublished, getDraft, listDrafts } from '@/lib/cms/server'
import { coors, coorsSlug } from './coors'
import { type ArtEvent, type ListedEvent } from './model'

export async function publishedEvents(): Promise<ListedEvent[]> {
  const records = await listPublished<ArtEvent>('event')
  const result = records.flatMap(row => row.data ? [{ slug: row.slug, data: row.data }] : [])
  if (!records.some(row => row.slug === coorsSlug)) result.push({ slug: coorsSlug, data: coors })
  return result
}

export async function publishedEvent(slug: string): Promise<ArtEvent | null> {
  const row = await getPublished<ArtEvent>('event', slug)
  return row ? row.data : slug === coorsSlug ? coors : null
}

export async function editableEvent(slug: string) {
  const row = await getDraft<ArtEvent>('event', slug)
  return row ?? (slug === coorsSlug ? { slug, data: coors, version: 0, publishedAt: 'legacy' } : null)
}

export async function editableEvents() {
  const rows = await listDrafts<ArtEvent>('event')
  return rows.some(row => row.slug === coorsSlug) ? rows : [...rows, { slug: coorsSlug, data: coors, version: 0, publishedAt: 'legacy' }]
}
