import { notFound } from 'next/navigation'
import { requireMember } from '@/lib/cms/server'
import { emptyPost } from '@/lib/blog/content'
import { getStudioDraft, getStudioDraftList } from '@/app/blog/studio'
import BlogEditor from '../BlogEditor'

export const dynamic = 'force-dynamic'

export default async function EditStudioPost({ params }: { params: Promise<{ slug: string }> }) {
  const member = await requireMember()
  const { slug } = await params
  const isNew = slug === 'new'
  const [draft, posts] = await Promise.all([isNew ? Promise.resolve({ data: emptyPost(), version: 0 }) : getStudioDraft(slug), getStudioDraftList()])
  if (!draft) notFound()
  const live = posts.some(post => post.slug === slug && post.live)
  return <BlogEditor key={slug} initial={draft.data} initialVersion={draft.version} initialSlug={isNew ? '' : slug}
    publishAllowed={member.role !== 'user'} live={live} reservedSlugs={isNew ? posts.map(post => post.slug) : []} />
}
