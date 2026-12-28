import { notFound } from 'next/navigation'
import { requireMember } from '@/lib/cms/server'
import { editableEvent } from '@/lib/events/server'
import { emptyEvent } from '@/lib/events/model'
import EventEditor from '../EventEditor'

export default async function EventEditorPage({ params }: { params: Promise<{ slug: string }> }) {
  const member = await requireMember()
  const { slug } = await params
  const isNew = slug === 'new'
  const row = isNew ? null : await editableEvent(slug)
  if (!isNew && !row?.data) notFound()
  return <EventEditor key={slug} slug={isNew ? '' : slug} initial={row?.data || emptyEvent()}
    version={row?.version || 0} published={!!row?.publishedAt} canPublish={member.role !== 'user'} />
}
