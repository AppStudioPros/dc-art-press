import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import { EventCard } from '@/components/events/EventViews'
import styles from '@/components/events/events.module.css'
import { publishedEvents } from '@/lib/events/server'
import { groupEvents } from '@/lib/events/model'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Events & Exhibitions',
  description: 'Exhibitions, receptions and demonstrations with Leon Loughridge.',
  alternates: { canonical: '/events' },
}

export default async function EventsPage() {
  const groups = groupEvents(await publishedEvents())
  return <>
    <PageHero title="Events & Exhibitions" subtitle="Exhibitions, receptions and demonstrations with Leon Loughridge." />
    <div className={styles.index}>
      {!groups.current.length && !groups.upcoming.length && <p>No upcoming events have been announced.</p>}
      {([['current', 'Happening now'], ['upcoming', 'Upcoming'], ['past', 'Past events']] as const).map(([key, title]) =>
        groups[key].length > 0 && <section key={key} aria-labelledby={'events-' + key}>
          <h2 id={'events-' + key}>{title}</h2>
          <ul>{groups[key].map(record => <li key={record.slug} id={'event-' + record.slug}><EventCard event={record} /></li>)}</ul>
        </section>)}
    </div>
  </>
}
