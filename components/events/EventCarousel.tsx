'use client'

import Link from 'next/link'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { EventCard } from './EventViews'
import type { ListedEvent } from '@/lib/events/model'
import styles from './events.module.css'

const motionQuery = '(prefers-reduced-motion: reduce)'
function subscribeMotion(notify: () => void) {
  const media = window.matchMedia(motionQuery)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

export default function EventCarousel({ events }: { events: ListedEvent[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pageHidden, setPageHidden] = useState(false)
  const reduce = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => true)
  const rotating = events.length > 1 && !reduce && !paused && !hovering && !pageHidden
  const active = index % events.length

  useEffect(() => {
    const changed = () => setPageHidden(document.hidden)
    document.addEventListener('visibilitychange', changed)
    return () => document.removeEventListener('visibilitychange', changed)
  }, [])

  useEffect(() => {
    if (!rotating) return
    const id = window.setInterval(() => setIndex(current => (current + 1) % events.length), 7000)
    return () => window.clearInterval(id)
  }, [rotating, events.length])

  function move(delta: number) {
    setPaused(true)
    setIndex(current => (current + delta + events.length) % events.length)
  }

  return <section className={styles.highlights} aria-labelledby="event-highlights"
    onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
    onFocusCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(true) }}>
    <div className={styles.inner}>
      <div className={styles.heading}>
        <h2 id="event-highlights">Events &amp; Exhibitions</h2>
        <Link href="/events" className={styles.more}>View all events <span aria-hidden="true">→</span></Link>
      </div>
      <div id="featured-event-slide" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
        <EventCard event={events[active]} indexLink />
      </div>
      {events.length > 1 && <div className={styles.controls}>
        <button type="button" aria-label="Previous event" aria-controls="featured-event-slide" onClick={() => move(-1)}>←</button>
        <span>{active + 1} of {events.length}</span>
        <button type="button" aria-label="Next event" aria-controls="featured-event-slide" onClick={() => move(1)}>→</button>
        {!reduce && <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>}
      </div>}
    </div>
  </section>
}
