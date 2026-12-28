'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'

import type { HomeSlide } from '@/lib/site-settings/model'

export default function HeroSlideshow({ slides }: { slides: HomeSlide[] }) {
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)
  const [focused, setFocused] = useState(false)

  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const delay = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (delay.current) clearTimeout(delay.current) }, [])

  const goTo = useCallback((next: number) => {
    if (delay.current) clearTimeout(delay.current)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(next)
      setFading(false)
      return
    }
    setFading(true)
    delay.current = setTimeout(() => {
      setCurrent(next)
      setFading(false)
    }, 400)
  }, [])

  const index = slides.length ? current % slides.length : 0
  const next = useCallback(() => goTo((index + 1) % slides.length), [index, goTo, slides.length])
  const prev = () => goTo((index - 1 + slides.length) % slides.length)

  useEffect(() => {
    if (slides.length < 2 || focused || paused || hovered) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setInterval> | undefined
    const schedule = () => {
      clearInterval(timer)
      if (!media.matches) timer = setInterval(next, 6000)
    }
    schedule()
    media.addEventListener('change', schedule)
    return () => { clearInterval(timer); media.removeEventListener('change', schedule) }
  }, [focused, paused, hovered, next, slides.length])

  const slide = slides[index]
  if (!slide) return null

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(380px, 75vh, 680px)',
        overflow: 'hidden',
        backgroundColor: '#1a1410',
      }}
    >
      {/* Full-bleed image with fade */}
      <ItemPreview
        group="Featured Woodblocks"
        title={slide.title}
        src={slide.src}
        alt={slide.alt}
        items={slides}
        style={{
          position: 'absolute',
          inset: 0,
          outlineOffset: '-4px',
        }}
      >
        <Image
          src={slide.src}
          alt={slide.alt}
          fill
          priority
          unoptimized={slide.src.startsWith('/api/media/') || /^https?:/.test(slide.src)}
          sizes="100vw"
          style={{
            objectFit: 'cover',
            objectPosition: slide.focalX + '% ' + slide.focalY + '%',
            opacity: fading ? 0 : 1,
            transition: 'opacity 0.4s ease-in-out',
          }}
        />
      </ItemPreview>

      {/* Text card — centered, frosted */}
      {(slide.heading || slide.body) && <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: fading
            ? 'translate(-50%, calc(-50% + 6px))'
            : 'translate(-50%, -50%)',
          width: '90%',
          maxWidth: '560px',
          padding: '1.75rem 2.25rem',
          background: 'rgba(78, 87, 75, 0.82)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(78,87,75,0.4)',
          borderRadius: '3px',
          textAlign: 'center',
          opacity: fading ? 0 : 1,
          transition: 'opacity 0.4s ease-in-out, transform 0.4s ease-in-out',
        }}
      >
        {/* Thin accent rule — centered */}
        <div style={{
          width: '36px',
          height: '2px',
          backgroundColor: '#A26F4C',
          margin: '0 auto 0.8rem',
        }} />
        <h2
          style={{
            fontFamily: 'var(--font-fredericka), serif',
            fontSize: 'clamp(1.5rem, 3vw, 2.4rem)',
            lineHeight: 1.2,
            color: '#F7F5F5',
            marginBottom: '0.55rem',
            letterSpacing: '0.01em',
          }}
        >
          {slide.heading}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-avenir), sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(0.85rem, 1.3vw, 0.95rem)',
            lineHeight: 1.75,
            color: 'rgba(247,245,245,0.82)',
          }}
        >
          {slide.body}
        </p>
      </div>}

      {slides.length > 1 && <>
      {/* Left arrow */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        style={{
          position: 'absolute',
          left: '1.25rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: '1px solid rgba(247,245,245,0.35)',
          borderRadius: '50%',
          width: '42px',
          height: '42px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color 0.2s, background 0.2s',
          backdropFilter: 'blur(4px)',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(247,245,245,0.8)'
          ;(e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)'
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(247,245,245,0.35)'
          ;(e.currentTarget as HTMLButtonElement).style.background = 'none'
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="rgba(247,245,245,0.85)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 2 4 7 9 12" />
        </svg>
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        aria-label="Next slide"
        style={{
          position: 'absolute',
          right: '1.25rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: '1px solid rgba(247,245,245,0.35)',
          borderRadius: '50%',
          width: '42px',
          height: '42px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color 0.2s, background 0.2s',
          backdropFilter: 'blur(4px)',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(247,245,245,0.8)'
          ;(e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)'
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(247,245,245,0.35)'
          ;(e.currentTarget as HTMLButtonElement).style.background = 'none'
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="rgba(247,245,245,0.85)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="5 2 10 7 5 12" />
        </svg>
      </button>

      {/* Dots — inside hero, bottom right */}
      <div
        style={{
          position: 'absolute',
          bottom: '1.25rem',
          right: '1.5rem',
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'center',
        }}
      >
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          style={{ background: 'rgba(0,0,0,.6)', border: '1px solid white', color: 'white', padding: '.15rem .55rem', borderRadius: '2px' }}>
          {paused ? 'Play' : 'Pause'}
        </button>
        {slides.map((item, i) => (
          <button
            key={item.id}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: i === index ? '24px' : '7px',
              height: '7px',
              borderRadius: '99px',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: i === index ? '#A26F4C' : 'rgba(247,245,245,0.45)',
              padding: 0,
              transition: 'width 0.3s ease, background-color 0.3s ease',
            }}
          />
        ))}
      </div>
      </>}
    </div>
  )
}
