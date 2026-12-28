'use server'
import { revalidatePath } from 'next/cache'
import { archiveDraft } from '@/app/blog/studio'
import { coors, coorsSlug } from '@/lib/events/coors'
import { defaultSettings, defaultHomeImages } from '@/lib/site-settings/model'
import { currentMember, studioSession, contentError, type CmsKind } from '@/lib/cms/server'

type Intent = 'draft' | 'publish' | 'unpublish' | 'restore'
export async function saveContent(
  kind: CmsKind,
  slug: string,
  data: unknown,
  version: number,
  intent: Intent,
) {
  const member = await currentMember()
  if (!member || (member.role === 'user' && (intent !== 'draft' || !['blog', 'event'].includes(kind)))) {
    return { ok: false, error: 'Your account does not have permission for this change.' }
  }
  if (
    !['draft', 'publish', 'unpublish', 'restore'].includes(intent) ||
    typeof slug !== 'string' ||
    !/^[a-z0-9][a-z0-9-]{0,199}$/.test(slug) ||
    !Number.isSafeInteger(version) ||
    version < 0 ||
    !data ||
    JSON.stringify(data).length > 1000000
  ) {
    return { ok: false, error: 'Check the address and size of this entry.' }
  }
  const problem = contentError(kind, data, intent === 'publish')
  if (problem) return { ok: false, error: problem }
  const db = await studioSession()
  let baseline: unknown = null
  if (version === 0 || intent !== 'draft') {
    if (kind === 'blog') baseline = await archiveDraft(slug)
    if (kind === 'event' && slug === coorsSlug) baseline = coors
    if (kind === 'settings') baseline = defaultSettings
    if (kind === 'home-images') baseline = defaultHomeImages
  }
  const { data: revision, error } = await db.rpc('dc_save', {
    k: kind,
    s: slug,
    body: data,
    expected: version,
    intent,
    baseline,
  })
  if (error) {
    const message =
      error.code === '40001'
        ? 'Someone saved a newer revision. Reload this entry before saving.'
        : error.message.includes('earlier publication')
          ? 'There is no earlier publication to restore.'
          : 'The change could not be saved. Your work is still in the editor.'
    return { ok: false, error: message }
  }
  revalidatePath('/admin', 'layout')
  if (intent !== 'draft') revalidatePath('/', 'layout')
  return { ok: true, version: Number(revision) }
}
