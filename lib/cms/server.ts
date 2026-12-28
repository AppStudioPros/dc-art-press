import 'server-only'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createServerClient } from '@supabase/ssr'
import { createClient } from '@supabase/supabase-js'
import { studioConfig } from './config'
import { validateStudioPost } from '@/lib/blog/validate'
import { validateEvent } from '@/lib/events/model'
import { validateSiteContent } from '@/lib/site-settings/model'

export type CmsKind = 'blog' | 'event' | 'settings' | 'home-images'
export type Member = { id: string; email: string; role: 'super_admin' | 'admin' | 'user' }
export type CmsRecord<T> = { slug: string; data: T; version: number; publishedAt: string | null }
type Row<T> = { slug: string; data: T; version: number; published_at: string | null }

export const studioSession = cache(async () => {
  const { url, key } = studioConfig()
  const jar = await cookies()
  return createServerClient(url, key, {
    cookieOptions: {
      name: 'dc-studio-session',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    },
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (changes) => {
        try {
          changes.forEach(({ name, value, options }) => jar.set(name, value, options))
        } catch {
          /* Proxy persists refreshed cookies for Server Components. */
        }
      },
    },
  })
})

export const currentMember = cache(async (): Promise<Member | null> => {
  const jar = await cookies()
  if (!jar.getAll().some((cookie) => cookie.name.startsWith('dc-studio-session'))) return null
  const db = await studioSession()
  const {
    data: { user },
  } = await db.auth.getUser()
  if (!user?.email_confirmed_at) return null
  const { data, error } = await db.rpc('dc_me')
  if (error) throw new Error('Unable to verify studio access.')
  return data || null
})
export async function requireMember() {
  const member = await currentMember()
  if (!member) redirect('/admin/login')
  return member
}
export async function requireManager() {
  const member = await requireMember()
  if (member.role === 'user') redirect('/admin')
  return member
}
export function contentError(kind: CmsKind, value: unknown, publish: boolean) {
  switch (kind) {
    case 'blog':
      return validateStudioPost(value, publish)
    case 'event':
      return validateEvent(value, publish)
    case 'settings':
    case 'home-images':
      return validateSiteContent(kind, value)
    default:
      return 'Unknown content type.'
  }
}
function record<T>(row: Row<T>): CmsRecord<T> {
  return { slug: row.slug, data: row.data, version: row.version, publishedAt: row.published_at }
}

export function publicStudio() {
  const { url, key } = studioConfig()
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
}
const readPublished = cache(async (kind: CmsKind, slug?: string) => {
  const db = publicStudio()
  const rows: Row<unknown>[] = []
  const pageSize = 200
  let cursor: string | null = null
  for (;;) {
    let query = db.from('dc_published').select('slug,data,version,published_at').eq('kind', kind)
    if (slug) query = query.eq('slug', slug)
    if (cursor) query = query.gt('slug', cursor)
    const { data, error } = await query.order('slug').limit(slug ? 1 : pageSize)
    if (error) throw new Error('Published studio content is unavailable.')
    rows.push(...(data || []))
    if (slug || !data || data.length < pageSize) break
    cursor = data[data.length - 1].slug
  }
  return rows.map((row) => {
    if (row.data !== null && contentError(kind, row.data, true)) {
      throw new Error('Published content could not be read.')
    }
    return record(row)
  })
})
export async function listPublished<T>(kind: CmsKind): Promise<CmsRecord<T | null>[]> {
  return (await readPublished(kind)) as CmsRecord<T | null>[]
}
export async function getPublished<T>(kind: CmsKind, slug: string): Promise<CmsRecord<T | null> | null> {
  return ((await readPublished(kind, slug))[0] as CmsRecord<T | null>) || null
}
const readDrafts = cache(async (kind: CmsKind, slug?: string) => {
  const member = await requireMember()
  if (member.role === 'user' && (kind === 'settings' || kind === 'home-images')) redirect('/admin')
  const db = await studioSession()
  const { data, error } = await db.rpc('dc_drafts', { k: kind, s: slug || null })
  if (error) throw new Error('Your saved drafts could not be loaded.')
  return ((data as Row<unknown>[]) || []).map((row) => {
    if (contentError(kind, row.data, false)) throw new Error('A saved draft could not be read.')
    return record(row)
  })
})
export async function listDrafts<T>(kind: CmsKind): Promise<CmsRecord<T>[]> {
  return (await readDrafts(kind)) as CmsRecord<T>[]
}
export async function getDraft<T>(kind: CmsKind, slug: string): Promise<CmsRecord<T> | null> {
  return ((await readDrafts(kind, slug))[0] as CmsRecord<T>) || null
}
