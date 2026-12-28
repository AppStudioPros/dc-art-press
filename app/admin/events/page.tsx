import Link from 'next/link'
import { editableEvents } from '@/lib/events/server'
import { dateRange } from '@/lib/events/model'

export default async function AdminEvents() {
  const events = await editableEvents()
  return <>
    <div className="admin-toolbar"><h1>Events</h1><Link className="admin-button" href="/admin/events/new">Add event</Link></div>
    <div className="admin-card">
      <ul className="admin-event-list">
        {events.filter(row => row.data).sort((a, b) => (b.data?.start || '').localeCompare(a.data?.start || '')).map(row =>
          <li key={row.slug}>
            <Link href={'/admin/events/' + row.slug}>{row.data!.title}</Link>
            <p>{[dateRange(row.data!.start, row.data!.end), row.publishedAt ? 'Published' : 'Draft'].filter(Boolean).join(' · ')}</p>
          </li>)}
      </ul>
    </div>
  </>
}
