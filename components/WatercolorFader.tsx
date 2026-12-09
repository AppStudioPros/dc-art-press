'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'

const watercolors = [
  { src: '/images/watercolor-frozen-butte.png', title: 'Frozen Butte' },
  { src: '/images/watercolor-lupines.png', title: 'Lupines' },
  { src: '/images/watercolor-october-vail-valley.png', title: 'October Vail Valley' },
  { src: '/images/watercolor-san-luis-lakes.png', title: 'May San Luis Lakes' },
  { src: '/images/watercolor-summer-cabin.png', title: 'Mountain Cabin' },
  { src: '/images/watercolor-will-rogers-shrine.png', title: 'From Will Rogers Shrine' },
].map(item => ({ ...item, alt: `${item.title} — watercolor by Leon Loughridge` }))

export default function WatercolorFader() {
  const [current, setCurrent] = useState(0)
  const [next, setNext] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    if (paused || focused || next !== null) return
    const timer = setTimeout(() => setNext((current + 1) % watercolors.length), 4500)
    return () => clearTimeout(timer)
  }, [paused, focused, next, current])

  useEffect(() => {
    if (next === null) return
    const timer = setTimeout(() => {
      setCurrent(next)
      setNext(null)
    }, 900)
    return () => clearTimeout(timer)
  }, [next])

  const artwork = watercolors[current]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        position: 'relative',
        backgroundColor: '#F0EEE2',
        border: '1px solid rgba(162,111,76,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
        minHeight: '480px',
        overflow: 'hidden',
      }}
    >
      {/* Base image — always visible */}
      <ItemPreview
        group="Watercolor Sketches"
        {...artwork}
        items={watercolors}
        style={{
          width: 'fit-content',
          display: 'flex',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Image
          src={artwork.src}
          alt={artwork.alt}
          width={380}
          height={500}
          style={{
            width: 'auto',
            maxWidth: '100%',
            height: 'auto',
            maxHeight: '440px',
            display: 'block',
          }}
        />
      </ItemPreview>

      {/* Dissolve image — fades IN on top, creating cross-dissolve */}
      {next !== null && (
        <div aria-hidden="true" style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1.5rem',
          zIndex: 2,
          pointerEvents: 'none',
          animation: 'dissolve-in 0.9s ease-in-out forwards',
        }}>
          <Image
            src={watercolors[next].src}
            alt=""
            width={380}
            height={500}
            style={{
              width: 'auto',
              maxWidth: '100%',
              height: 'auto',
              maxHeight: '440px',
              display: 'block',
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes dissolve-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
