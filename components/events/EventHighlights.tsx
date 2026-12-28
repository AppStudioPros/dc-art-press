import { groupEvents } from '@/lib/events/model'
import { publishedEvents } from '@/lib/events/server'
import EventCarousel from './EventCarousel'

export default async function EventHighlights() {
  const { current, upcoming } = groupEvents(await publishedEvents())
  const events = [...current, ...upcoming].slice(0, 3)
  return events.length ? <EventCarousel events={events} /> : null
}
