export type EventImage = {
  src: string
  alt: string
  caption: string
  credit: string
  crop?: boolean
  focalX?: number
  focalY?: number
}

export type ScheduleItem = {
  label: string
  start: string
  end: string
  startTime: string
  endTime: string
}

export type ArtEvent = {
  title: string
  category: string
  summary: string
  searchDescription?: string
  description: string
  venue: string
  address: string
  timezone: string
  start: string
  end: string
  link: string
  cover: EventImage
  gallery: EventImage[]
  schedule: ScheduleItem[]
}

export type ListedEvent = { slug: string, data: ArtEvent }
export type GroupedEvents = { current: ListedEvent[], upcoming: ListedEvent[], past: ListedEvent[] }

export const emptyImage = (): EventImage => ({ src: '', alt: '', caption: '', credit: '' })
export const emptyItem = (): ScheduleItem => ({ label: '', start: '', end: '', startTime: '', endTime: '' })
export const emptyEvent = (): ArtEvent => ({
  title: '', category: 'Exhibition', summary: '', description: '', venue: '', address: '',
  timezone: 'America/Denver', start: '', end: '', link: '', cover: emptyImage(), gallery: [], schedule: [],
})

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function fields(value: Record<string, unknown>, limits: Record<string, number>) {
  return Object.entries(limits).every(([key, limit]) => typeof value[key] === 'string' && value[key].length <= limit)
}

export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(value + 'T12:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

export function validTimezone(value: string) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value })
    return !!value
  } catch {
    return false
  }
}

function safeUrl(value: string, local: boolean) {
  if (/[\s\\]/.test(value)) return false
  if (local && /^\/(?!\/)/.test(value)) return true
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password
  } catch {
    return false
  }
}

function imageError(image: unknown, publishing: boolean, cover: boolean) {
  if (!isObject(image) || !fields(image, { src: 2000, alt: 500, caption: 700, credit: 300 })) return 'Check the image fields.'
  if (image.crop !== undefined && typeof image.crop !== 'boolean') return 'Check the image framing.'
  for (const point of [image.focalX, image.focalY]) {
    if (point !== undefined && (typeof point !== 'number' || !Number.isFinite(point) || point < 0 || point > 100)) return 'Check the image focal point.'
  }
  if (image.src && !safeUrl(String(image.src), true)) return 'Use an uploaded image or an HTTPS image address.'
  if (publishing && !cover && !image.src) return 'Upload the gallery artwork or remove its empty entry.'
  if (publishing && image.src && !String(image.alt).trim()) return 'Add an image description for each artwork.'
  return null
}

function dateError(start: string, end: string) {
  if ((start && !validDate(start)) || (end && !validDate(end))) return 'Enter a valid calendar date.'
  if (end && (!start || end < start)) return 'Choose an end date on or after the start date.'
  return null
}

/** Use the same validation for server writes and the editor. Drafts may have an incomplete schedule. */
export function validateEvent(value: unknown, publishing: boolean): string | null {
  if (!isObject(value) || !fields(value, {
    title: 180, category: 100, summary: 600, description: 15000, venue: 240, address: 500,
    timezone: 100, start: 10, end: 10, link: 2000,
  })) return 'Check the event fields and text lengths.'
  if (value.searchDescription !== undefined && (typeof value.searchDescription !== 'string' || value.searchDescription.length > 300)) return 'Keep the search description under 300 characters.'
  const e = value as unknown as ArtEvent
  if (!e.title.trim()) return 'Give the event a title.'
  if (!validTimezone(e.timezone)) return 'Enter a venue time zone, such as America/Denver.'
  if (e.link && !safeUrl(e.link, true)) return 'Use an HTTPS link or a page on this site.'
  if (publishing && !e.start) return 'Choose when the event starts.'
  const dates = dateError(e.start, e.end)
  if (dates) return dates
  const cover = imageError(e.cover, publishing, true)
  if (cover) return cover
  if (!Array.isArray(e.gallery) || e.gallery.length > 30) return 'Use up to 30 gallery images.'
  for (const image of e.gallery) {
    const error = imageError(image, publishing, false)
    if (error) return error
  }
  if (!Array.isArray(e.schedule) || e.schedule.length > 80) return 'Use up to 80 schedule items.'
  for (const item of e.schedule) {
    if (!isObject(item) || !fields(item, { label: 240, start: 10, end: 10, startTime: 5, endTime: 5 })) return 'Check the schedule fields.'
    if (publishing && (!item.label.trim() || !item.start)) return 'Each schedule item needs a title and start date.'
    const error = dateError(item.start, item.end)
    if (error) return error
    if ([item.startTime, item.endTime].some(t => t && !/^([01]\d|2[0-3]):[0-5]\d$/.test(t))) return 'Check the times in the schedule.'
    if (item.endTime && !item.startTime) return 'Add the start time before an end time.'
    if (item.endTime && (!item.end || item.end === item.start) && item.endTime < item.startTime) return 'The end time precedes the start time.'
  }
  return null
}

function localDay(instant: Date, zone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: zone,
  }).formatToParts(instant)
  const part = (key: string) => parts.find(entry => entry.type === key)?.value
  return [part('year'), part('month'), part('day')].join('-')
}

export function eventBounds(e: ArtEvent) {
  const starts = [e.start, ...e.schedule.map(s => s.start)].filter(Boolean).sort()
  const ends = [e.end || e.start, ...e.schedule.map(s => s.end || s.start)].filter(Boolean).sort()
  return { first: starts[0] || '', last: ends[ends.length - 1] || '' }
}

export function groupEvents(records: ListedEvent[], now = new Date()): GroupedEvents {
  const groups: GroupedEvents = { current: [], upcoming: [], past: [] }
  const days = new Map<string, string>()
  for (const record of records) {
    const zone = record.data.timezone
    if (!days.has(zone)) days.set(zone, localDay(now, zone))
    const today = days.get(zone)!
    const { first, last } = eventBounds(record.data)
    if (!first) continue
    groups[last < today ? 'past' : first > today ? 'upcoming' : 'current'].push(record)
  }
  for (const key of ['current', 'upcoming', 'past'] as const) {
    groups[key].sort((a, b) => {
      const field = key === 'upcoming' ? 'first' : 'last'
      const order = eventBounds(a.data)[field].localeCompare(eventBounds(b.data)[field])
      return (key === 'past' ? -order : order) || a.data.title.localeCompare(b.data.title) || a.slug.localeCompare(b.slug)
    })
  }
  return groups
}

export function dateRange(start: string, end = '') {
  if (!validDate(start)) return ''
  const format = (day: string) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(day + 'T12:00:00Z'))
  return end && end !== start && validDate(end) ? format(start) + ' – ' + format(end) : format(start)
}

export function hour(value: string) {
  if (!value) return ''
  const [hours, minutes] = value.split(':').map(Number)
  return (hours % 12 || 12) + ':' + String(minutes).padStart(2, '0') + (hours < 12 ? ' a.m.' : ' p.m.')
}
