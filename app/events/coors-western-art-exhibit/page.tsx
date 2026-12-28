import EventPage, { generateMetadata as eventMetadata } from '../[slug]/page'
import { coorsSlug } from '@/lib/events/coors'

export const dynamic = 'force-dynamic'
export const generateMetadata = () => eventMetadata({ params: Promise.resolve({ slug: coorsSlug }) })

export default function CoorsExhibitPage() {
  return <EventPage params={Promise.resolve({ slug: coorsSlug })} />
}
