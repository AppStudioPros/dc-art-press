'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef, useState, type ReactNode } from 'react'
import { saveContent } from '@/app/admin/content-actions'
import { EventCard, EventDetail } from '@/components/events/EventViews'
import { coorsSlug } from '@/lib/events/coors'
import { emptyImage, emptyItem, validateEvent, type ArtEvent, type EventImage, type ScheduleItem } from '@/lib/events/model'

type Intent = 'draft' | 'publish' | 'unpublish' | 'restore'
type Props = { initial: ArtEvent, slug: string, version: number, published: boolean, canPublish: boolean }

function Field({ label, children }: { label: string, children: ReactNode }) {
  return <label>{label}{children}</label>
}

function slugify(title: string) {
  return title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100)
}

function ImageFields({ title, image, change, upload, framing = false }: {
  title: string, image: EventImage, framing?: boolean, change: (image: EventImage) => void, upload: (file: File, complete: (url: string) => void) => Promise<void>
}) {
  return <fieldset>
    <legend>{title}</legend>
    {image.src && <p>Current image <span style={{ overflowWrap: 'anywhere' }}>{image.src.split('/').pop()}</span></p>}
    <Field label="Upload image"><input type="file" accept="image/jpeg,image/png,image/webp,image/avif"
      onChange={async event => { const file = event.target.files?.[0]; if (file) await upload(file, url => change({ ...image, src: url })) }} /></Field>
    <Field label="Image URL"><input value={image.src} onChange={e => change({ ...image, src: e.target.value })} /></Field>
    <Field label="Image description (alt text)"><input maxLength={500} value={image.alt} onChange={e => change({ ...image, alt: e.target.value })} /></Field>
    <Field label="Caption"><input maxLength={700} value={image.caption} onChange={e => change({ ...image, caption: e.target.value })} /></Field>
    {framing && <div>
      <label><input type="checkbox" checked={!!image.crop} onChange={e => change({ ...image, crop: e.target.checked })} /> Fill the listing image frame</label>
      {image.crop && <div className="admin-grid">{([['focalX', 'Horizontal focal point'], ['focalY', 'Vertical focal point']] as const).map(([field, label]) =>
        <Field key={field} label={label}><input type="range" min="0" max="100" value={image[field] ?? 50} onChange={e => change({ ...image, [field]: Number(e.target.value) })} /></Field>)}</div>}
    </div>}
    <Field label="Artwork credit"><input maxLength={300} value={image.credit} onChange={e => change({ ...image, credit: e.target.value })} /></Field>
  </fieldset>
}

export default function EventEditor({ initial, slug: initialSlug, version: initialVersion, published, canPublish }: Props) {
  const router = useRouter()
  const [event, setEvent] = useState(initial)
  const [slug, setSlug] = useState(initialSlug)
  const [version, setVersion] = useState(initialVersion)
  const [isPublished, setPublished] = useState(published)
  const [preview, setPreview] = useState(false)
  const [modifiedSlug, setModifiedSlug] = useState(false)
  const [busy, setBusy] = useState(false)
  const locked = useRef(false)
  const [message, setMessage] = useState('')

  function update<K extends keyof ArtEvent>(key: K, value: ArtEvent[K]) {
    setEvent(current => ({ ...current, [key]: value }))
  }

  function replaceItem(index: number, key: keyof ScheduleItem, value: string) {
    setEvent(current => ({ ...current, schedule: current.schedule.map((item, i) => i === index ? { ...item, [key]: value } : item) }))
  }

  function replaceImage(index: number, image: EventImage) {
    setEvent(current => ({ ...current, gallery: current.gallery.map((item, i) => i === index ? image : item) }))
  }

  async function upload(file: File, complete: (url: string) => void) {
    setBusy(true)
    setMessage('Uploading image…')
    try {
      const body = new FormData()
      body.append('file', file)
      body.append('kind', 'event')
      const response = await fetch('/api/admin/media', { method: 'POST', body })
      const data = await response.json()
      if (!response.ok || !data.url) throw new Error(data.error || 'Upload failed.')
      complete(data.url)
      setMessage('Image uploaded. Save the event to keep your changes.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Upload failed.')
    } finally { setBusy(false) }
  }

  function showPreview() {
    const error = validateEvent(event, false)
    if (error) { setMessage(error); return }
    setMessage('')
    setPreview(true)
  }

  async function save(intent: Intent) {
    if (busy || locked.current) return
    const id = initialSlug || slug
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || id === 'new' || (!initialSlug && id === coorsSlug)) {
      setMessage('Choose an available URL using lowercase letters, numbers and hyphens.'); return
    }
    if (intent === 'draft' || intent === 'publish') {
      const error = validateEvent(event, intent === 'publish')
      if (error) { setMessage(error); return }
    }
    if (intent === 'unpublish' && !window.confirm('Remove this event from the public website? Its draft will remain available.')) return
    if (intent === 'restore' && !window.confirm('Restore the previous publication? This updates the public site.')) return
    locked.current = true
    setBusy(true)
    setMessage('')
    try {
      const result = await saveContent('event', id, event, version, intent)
      if (!result.ok) { setMessage(result.error || 'The event could not be saved.'); return }
      if (typeof result.version === 'number') setVersion(result.version)
      if (intent === 'publish' || intent === 'unpublish') setPublished(intent === 'publish')
      if (intent === 'restore') { window.location.reload(); return }
      setMessage({ draft: 'Draft saved.', publish: 'Event published.', unpublish: 'Event unpublished.' }[intent])
      if (!initialSlug) router.replace('/admin/events/' + id)
      else router.refresh()
    } catch { setMessage('The event could not be saved. Refresh and try again.') }
    finally { locked.current = false; setBusy(false) }
  }

  return <>
    <p><Link href="/admin/events">← Events</Link></p>
    <h1>{initialSlug ? 'Edit event' : 'Add event'}</h1>
    <div className="admin-toolbar">
      <button className="admin-secondary" type="button" disabled={busy} onClick={() => preview ? setPreview(false) : showPreview()}>{preview ? 'Return to editor' : 'Private preview'}</button>
      <button className="admin-secondary" type="button" disabled={busy} onClick={() => save('draft')}>Save draft</button>
      {canPublish && <button className="admin-button" type="button" disabled={busy} onClick={() => save('publish')}>{isPublished ? 'Publish changes' : 'Publish event'}</button>}
    </div>
    {message && <p role="status" className="admin-notice">{message}</p>}
    {preview ? <div className="admin-card" onClick={e => { if ((e.target as HTMLElement).closest('a')) e.preventDefault() }}>
      <h2>Listing preview</h2><EventCard event={{ slug: slug || 'preview', data: event }} />
      <h2>Event page preview</h2><EventDetail event={event} preview />
    </div> : <fieldset disabled={busy} className="admin-card">
      <legend>Event details</legend>
      <Field label="Event title"><input value={event.title} maxLength={180} onChange={e => {
        update('title', e.target.value)
        if (!initialSlug && !modifiedSlug) setSlug(slugify(e.target.value))
      }} /></Field>
      <Field label="Event URL"><input value={slug} disabled={!!initialSlug} maxLength={100} onChange={e => { setModifiedSlug(true); setSlug(e.target.value) }} /></Field>
      <Field label="Event type"><input list="event-types" maxLength={100} value={event.category} onChange={e => update('category', e.target.value)} />
        <datalist id="event-types">{['Exhibition', 'Reception', 'Demonstration', 'Workshop', 'Artist talk'].map(type => <option key={type} value={type} />)}</datalist>
      </Field>
      <Field label="Short description"><textarea value={event.summary} maxLength={600} rows={2} onChange={e => update('summary', e.target.value)} /></Field>
      <Field label="Full details"><textarea value={event.description} maxLength={15000} rows={5} onChange={e => update('description', e.target.value)} /></Field>
      <div className="admin-grid">
        <Field label="Main event starts"><input type="date" value={event.start} onChange={e => update('start', e.target.value)} /></Field>
        <Field label="Main event ends (optional)"><input type="date" min={event.start} value={event.end} onChange={e => update('end', e.target.value)} /></Field>
        <Field label="Venue"><input value={event.venue} maxLength={240} onChange={e => update('venue', e.target.value)} /></Field>
        <Field label="Venue address"><input value={event.address} maxLength={500} onChange={e => update('address', e.target.value)} /></Field>
        <Field label="Venue time zone"><input list="event-time-zones" value={event.timezone} onChange={e => update('timezone', e.target.value)} />
          <datalist id="event-time-zones">{['America/Denver', 'America/Los_Angeles', 'America/Chicago', 'America/New_York', 'America/Phoenix', 'Europe/London'].map(zone => <option key={zone} value={zone} />)}</datalist>
        </Field>
        <Field label="Event or registration link"><input value={event.link} onChange={e => update('link', e.target.value)} /></Field>
      </div>
      <details><summary>Search description</summary>
        <Field label="Description for search results (optional)"><textarea value={event.searchDescription || ''} maxLength={300} onChange={e => update('searchDescription', e.target.value)} /></Field>
      </details>
      <fieldset><legend>Schedule</legend>
        {event.schedule.map((item, index) => <fieldset key={index}>
          <legend>Schedule item {index + 1}</legend>
          <Field label="Activity"><input value={item.label} maxLength={240} onChange={e => replaceItem(index, 'label', e.target.value)} /></Field>
          <div className="admin-grid">
            {([['start', 'Start date'], ['end', 'End date'], ['startTime', 'Start time'], ['endTime', 'End time']] as const).map(([field, label]) =>
              <Field label={label} key={field}><input type={field.endsWith('Time') ? 'time' : 'date'} value={item[field]} onChange={e => replaceItem(index, field, e.target.value)} /></Field>)}
          </div>
          <button type="button" className="admin-secondary" onClick={() => update('schedule', event.schedule.filter((_, i) => i !== index))}>Remove schedule item</button>
        </fieldset>)}
        <button type="button" className="admin-secondary" onClick={() => update('schedule', [...event.schedule, emptyItem()])}>Add schedule item</button>
      </fieldset>
      <ImageFields title="Listing image" framing image={event.cover} change={image => update('cover', image)} upload={upload} />
      <fieldset><legend>Featured artwork</legend>
        {event.gallery.map((image, index) => <div key={index}>
          <ImageFields title={'Artwork ' + (index + 1)} image={image} change={value => replaceImage(index, value)} upload={upload} />
          <button type="button" className="admin-secondary" onClick={() => update('gallery', event.gallery.filter((_, i) => i !== index))}>Remove artwork</button>
        </div>)}
        <button type="button" className="admin-secondary" onClick={() => update('gallery', [...event.gallery, emptyImage()])}>Add artwork</button>
      </fieldset>
    </fieldset>}
    {initialSlug && canPublish && <div className="admin-toolbar">
      {isPublished && <button type="button" className="admin-secondary" disabled={busy} onClick={() => save('unpublish')}>Unpublish</button>}
      {version > 0 && <button type="button" className="admin-secondary" disabled={busy} onClick={() => save('restore')}>Restore previous publication</button>}
    </div>}
  </>
}
