'use client'

import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import styles from './WatercolorGalleryBrowser.module.css'

const motionQuery = '(prefers-reduced-motion: reduce)'
const intervalMs = 4500

function watchReducedMotion(onChange: () => void) {
  const query = window.matchMedia(motionQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function step(track: HTMLElement, direction: 1 | -1, reducedMotion: boolean) {
  const max = track.scrollWidth - track.clientWidth
  if (max <= 1) return

  const current = track.scrollLeft
  const positions = Array.from(track.children, card => Math.min((card as HTMLElement).offsetLeft, max))
  const next = direction === 1
    ? positions.find(left => left > current + 1)
    : positions.reverse().find(left => left < current - 1)
  const target = next ?? (direction === 1 ? 0 : max)
  track.scrollTo({ left: target, behavior: reducedMotion || next === undefined ? 'instant' : 'smooth' })
}

export default function WatercolorGalleryBrowser({ children }: { children: ReactNode }) {
  const id = useId()
  const region = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const touching = useRef(false)
  const [view, setView] = useState<'Carousel' | 'Grid'>('Carousel')
  const [playOverride, setPlayOverride] = useState<boolean | null>(null)
  const reducedMotion = useSyncExternalStore(watchReducedMotion, () => window.matchMedia(motionQuery).matches, () => true)
  const playing = playOverride ?? !reducedMotion

  useEffect(() => {
    if (view !== 'Carousel' || !playing) return
    const timer = window.setInterval(() => {
      if (!track.current || !region.current || document.hidden || touching.current || document.querySelector('dialog[open]')) return
      if (region.current.querySelector(':focus-visible')) return
      if (window.matchMedia('(hover: hover)').matches && region.current.matches(':hover')) return
      const bounds = track.current.getBoundingClientRect()
      if (bounds.top >= window.innerHeight || bounds.bottom <= 0) return
      step(track.current, 1, reducedMotion)
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [playing, reducedMotion, view])

  function move(direction: 1 | -1) {
    if (track.current) step(track.current, direction, reducedMotion)
  }

  return (
    <section ref={region} aria-labelledby={id + '-heading'}>
      <h3 id={id + '-heading'} className={styles.heading}>Watercolors Gallery</h3>
      <div className={styles.toolbar}>
        <div className={styles.views} role="group" aria-label="Gallery view">
          {(['Carousel', 'Grid'] as const).map(option => (
            <button key={option} type="button" aria-pressed={view === option} aria-controls={id} onClick={() => setView(option)}>
              {option}
            </button>
          ))}
        </div>
        {view === 'Carousel' && (
          <div className={styles.arrows} role="group" aria-label="Carousel controls">
            <button type="button" aria-label="Previous watercolor" aria-controls={id} onClick={() => move(-1)}><ChevronLeft /></button>
            <button type="button" aria-label={playing ? 'Pause automatic scrolling' : 'Play automatic scrolling'} aria-controls={id} onClick={() => setPlayOverride(!playing)}>
              {playing ? <Pause /> : <Play />}
            </button>
            <button type="button" aria-label="Next watercolor" aria-controls={id} onClick={() => move(1)}><ChevronRight /></button>
          </div>
        )}
      </div>
      <div id={id} key={view} ref={track} className={view === 'Carousel' ? styles.track : 'art-grid'}
        onTouchStart={() => { touching.current = true }}
        onTouchEnd={() => { touching.current = false }}
        onTouchCancel={() => { touching.current = false }}
      >
        {children}
      </div>
    </section>
  )
}
