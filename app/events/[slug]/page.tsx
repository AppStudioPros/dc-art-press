import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EventDetail } from '@/components/events/EventViews'
import { publishedEvent } from '@/lib/events/server'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const event = await publishedEvent(slug)
  if (!event) return {}
  return {
    title: event.title + (event.start ? ' ' + event.start.slice(0, 4) : ''),
    description: event.searchDescription || event.summary || event.description.slice(0, 155) || undefined,
    alternates: { canonical: '/events/' + slug },
    openGraph: event.cover.src ? { images: [{ url: event.cover.src, alt: event.cover.alt }] } : undefined,
  }
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params
  const event = await publishedEvent(slug)
  if (!event) notFound()
  return <EventDetail event={event} />
}
