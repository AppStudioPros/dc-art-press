'use client'

import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { createContext, Suspense, useCallback, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { woodblockImageAtWidth } from '@/lib/woodblock-images'
import { Purchase } from './Cart'
import type { Product } from '@/lib/store'
import styles from './ItemPreview.module.css'

export type PreviewEntry = {
  handle?: string
  title: string
  src?: string
  alt?: string
  details?: string
  description?: string
  product?: Product
  selectedVariant?: string
}

type Props = PreviewEntry & {
  group: string
  children: ReactNode
  className?: string
  style?: CSSProperties
  items?: readonly PreviewEntry[]
  'aria-describedby'?: string
}

type Viewer = {
  label: string
  entries: readonly PreviewEntry[]
  index: number
}

type PreviewContextValue = {
  register: (button: HTMLButtonElement, entry: PreviewEntry, items?: readonly PreviewEntry[]) => void
  open: (button: HTMLButtonElement) => void
}

const PreviewContext = createContext<PreviewContextValue | null>(null)

function LinkedPreviewLocation({ sync }: { sync: () => void }) {
  const params = useSearchParams()

  useEffect(() => {
    sync()
  }, [params, sync])

  return null
}

const broadmoorPrints = new Set(['summer-garden', 'summer-sparkle', 'summer-splendor'])

function PreviewDescription({ entry }: { entry: PreviewEntry }) {
  const text = entry.description
  if (!text) return null

  const essay = 'http://www.tfaoi.com/aa/3aa/3aa427.htm'
  const [before, after] = text.split(essay)
  return (
    <>
      <span>
        {before}
        {after !== undefined && (
          <> <a href="https://www.tfaoi.org/aa/3aa/3aa427.htm" target="_blank" rel="noopener noreferrer">Ira Moskowitz: Works on Paper</a>{after}</>
        )}
      </span>
      {entry.product && broadmoorPrints.has(entry.product.handle) && (
        <span>
          Contact James Oberloh at Broadmoor Galleries by{' '}
          <a href="mailto:jo@broadmoorgalleries.com">email</a> or call <a href="tel:7195775744">719-577-5744</a>.
        </span>
      )}
    </>
  )
}

function FullImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <p className={styles.imageError}>Image unavailable.</p>
  const image = src.startsWith('https://cdn.shopify.com/') ? woodblockImageAtWidth(src, 1600) : src

  return (
    <div className={styles.slideImage}>
      <Image
        src={image}
        alt={alt}
        unoptimized={image.startsWith('/api/media/') || /^https?:\/\//.test(image)}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 978px) calc(94vw - 26px), 894px"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

export function ItemPreviewProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const linkedHandle = useRef<string | null>(null)
  const byButton = useRef(new WeakMap<HTMLButtonElement, { entry: PreviewEntry; items?: readonly PreviewEntry[] }>())
  const pressedBackdrop = useRef(false)
  const [viewer, setViewer] = useState<Viewer | null>(null)
  const entry = viewer?.entries[viewer.index]

  const open = useCallback((button: HTMLButtonElement) => {
    const registered = byButton.current.get(button)
    if (!registered || !dialog.current || dialog.current.open) return
    const { entry: selected, items } = registered
    const group = button.dataset.previewGroup
    const scope = button.closest('main') ?? document
    const entries = items ?? Array.from(scope.querySelectorAll<HTMLButtonElement>('button[data-preview-group]'))
      .filter(trigger => trigger.dataset.previewGroup === group && trigger.getClientRects().length > 0 && !trigger.closest('[hidden], [inert]'))
      .map(trigger => byButton.current.get(trigger)?.entry)
      .filter((item): item is PreviewEntry => Boolean(item))
    const index = items
      ? entries.findIndex(item => item.title === selected.title && item.src === selected.src)
      : entries.indexOf(selected)

    opener.current = button
    setViewer(index < 0
      ? { label: group ?? '', entries: [selected], index: 0 }
      : { label: group ?? '', entries, index })
    dialog.current.showModal()
  }, [])

  const syncLinkedPreview = useCallback(() => {
    const handle = new URLSearchParams(window.location.search).get('product')
    if (linkedHandle.current === handle) return

    if (linkedHandle.current) {
      linkedHandle.current = null
      dialog.current?.close()
    }
    if (!handle || !dialog.current || dialog.current.open) return

    const trigger = Array.from(document.querySelectorAll<HTMLButtonElement>('button[data-preview-handle]'))
      .find(button => button.dataset.previewHandle === handle && byButton.current.has(button) &&
        button.getClientRects().length > 0 && !button.closest('[hidden], [inert]'))
    if (!trigger) return

    trigger.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
    linkedHandle.current = handle
    open(trigger)
  }, [open])

  const register = useCallback((button: HTMLButtonElement, item: PreviewEntry, items?: readonly PreviewEntry[]) => {
    byButton.current.set(button, { entry: item, items })
    const handle = item.product?.handle ?? item.handle
    if (handle && handle === new URLSearchParams(window.location.search).get('product')) {
      // The target card can mount after the URL changes as the catalog becomes available.
      queueMicrotask(syncLinkedPreview)
    }
  }, [syncLinkedPreview])

  const context = useMemo(() => ({ register, open }), [register, open])

  useEffect(() => {
    const closeOnHistory = () => {
      if (!linkedHandle.current && dialog.current?.open) dialog.current.close()
    }
    window.addEventListener('popstate', closeOnHistory)
    return () => window.removeEventListener('popstate', closeOnHistory)
  }, [])

  function move(direction: number) {
    dialog.current?.scrollTo({ top: 0 })
    setViewer(current => current && ({
      ...current,
      index: (current.index + direction + current.entries.length) % current.entries.length,
    }))
  }

  return (
    <PreviewContext.Provider value={context}>
      {children}
      <Suspense fallback={null}>
        <LinkedPreviewLocation sync={syncLinkedPreview} />
      </Suspense>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={viewer?.label || 'Item preview'}
        onPointerDown={event => {
          const bounds = event.currentTarget.getBoundingClientRect()
          pressedBackdrop.current = event.target === event.currentTarget && (
            event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom
          )
        }}
        onClick={event => {
          if (pressedBackdrop.current && event.target === event.currentTarget) dialog.current?.close()
          pressedBackdrop.current = false
        }}
        onClose={() => {
          if (dialog.current?.open) return
          const handle = linkedHandle.current
          linkedHandle.current = null
          if (handle) {
            const url = new URL(window.location.href)
            if (url.searchParams.get('product') === handle) {
              url.searchParams.delete('product')
              window.history.replaceState(null, '', url)
            }
          }
          setViewer(null)
          if (opener.current?.isConnected) opener.current.focus({ preventScroll: true })
          opener.current = null
        }}
        onKeyDown={event => {
          if (event.target instanceof HTMLSelectElement || !viewer || viewer.entries.length < 2) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            move(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>Close</button>
        {entry && viewer && (
          <>
            <figure className={entry.src ? undefined : styles.textOnly}>
              {entry.src && <FullImage key={entry.src} src={entry.src} alt={entry.alt || entry.title} />}
              <figcaption aria-live="polite">
                <cite>{entry.title}</cite>
                {entry.details && <span>{entry.details}</span>}
                <PreviewDescription entry={entry} />
              </figcaption>
            </figure>
            {entry.product && <Purchase key={entry.product.handle} product={entry.product} initialId={entry.selectedVariant} />}
            {viewer.entries.length > 1 && (
              <div className={styles.controls}>
                <button type="button" onClick={() => move(-1)}>Previous</button>
                <span aria-live="polite">{viewer.index + 1} of {viewer.entries.length}</span>
                <button type="button" onClick={() => move(1)}>Next</button>
              </div>
            )}
          </>
        )}
      </dialog>
    </PreviewContext.Provider>
  )
}

export default function ItemPreview({ group, handle, title, src, alt, details, description, product, selectedVariant, items, children, className, style, 'aria-describedby': describedBy }: Props) {
  const preview = useContext(PreviewContext)
  if (!preview) throw new Error('ItemPreview requires ItemPreviewProvider')

  return (
    <button
      ref={button => { if (button) preview.register(button, { handle, title, src, alt, details, description, product, selectedVariant }, items) }}
      type="button"
      data-preview-handle={product?.handle ?? handle}
      data-preview-group={group}
      data-preview-kind={src ? 'image' : 'details'}
      aria-haspopup="dialog"
      aria-label={`${src ? 'Enlarge' : 'Preview'} ${title}`}
      aria-describedby={describedBy}
      className={className ? `${styles.trigger} ${className}` : styles.trigger}
      style={style}
      onClick={event => preview.open(event.currentTarget)}
    >
      {children}
    </button>
  )
}
