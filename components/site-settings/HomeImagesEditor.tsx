'use client'

import { useState } from 'react'
import Image from 'next/image'
import { imageUrl, type HomeImages, type HomeSlide } from '@/lib/site-settings/model'
import { moveRow, PublishControls, RowControls } from './EditorControls'
import styles from './editor.module.css'

export default function HomeImagesEditor({ initial, version, published }: { initial: HomeImages; version: number; published: boolean }) {
  const [slides, setSlides] = useState(initial.slides)
  const [busy, setBusy] = useState(false)
  const [uploading, setUploading] = useState('')
  const [error, setError] = useState('')
  const [mobile, setMobile] = useState(false)

  function update(id: string, patch: Partial<HomeSlide>) {
    setSlides(current => current.map(slide => slide.id === id ? { ...slide, ...patch } : slide))
  }

  async function upload(id: string, file?: File) {
    if (!file || uploading) return
    const form = new FormData()
    form.set('file', file)
    setUploading(id)
    setError('')
    try {
      const response = await fetch('/api/admin/media', { method: 'POST', body: form })
      const result = await response.json()
      if (!response.ok || typeof result.url !== 'string' || !imageUrl(result.url)) {
        throw Error(result.error || 'Unable to upload this image.')
      }
      update(id, { src: result.url })
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : 'Upload failed. Please try again.')
    } finally { setUploading('') }
  }

  return <div className={styles.editor}>
    <h1>Homepage images</h1>
    <p>Choose the artwork and captions for the featured slideshow.</p>
    <div className={styles.controls}>
      <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>Desktop preview</button>
      <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)}>Phone preview</button>
    </div>
    <fieldset className={styles.contacts} disabled={busy || !!uploading}>
      {slides.map((slide, i) => <fieldset key={slide.id} className={styles.row}>
        <legend>{slide.title || 'Slide ' + (i + 1)}</legend>
        {imageUrl(slide.src) && <figure className={styles.preview + (mobile ? ' ' + styles.phone : '')}>
          <Image unoptimized fill sizes="(max-width: 700px) 90vw, 700px" src={slide.src} alt={slide.alt}
            style={{ objectPosition: slide.focalX + '% ' + slide.focalY + '%' }} />
          {(slide.heading || slide.body) && <figcaption><strong>{slide.heading}</strong><span>{slide.body}</span></figcaption>}
        </figure>}
        <label>Upload artwork<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={event => {
          void upload(slide.id, event.target.files?.[0])
          event.target.value = ''
        }} /></label>
        {uploading === slide.id && <p role="status">Uploading artwork…</p>}
        <label>Image URL<input value={slide.src} onChange={event => update(slide.id, { src: event.target.value })} /></label>
        <div className={styles.fields}>
          <label>Artwork title<input value={slide.title} maxLength={180} onChange={event => update(slide.id, { title: event.target.value })} /></label>
          <label>Image description (alt text)<input value={slide.alt} maxLength={500} onChange={event => update(slide.id, { alt: event.target.value })} /></label>
        </div>
        <label>Slideshow heading<input value={slide.heading} maxLength={180} onChange={event => update(slide.id, { heading: event.target.value })} /></label>
        <label>Caption<textarea rows={2} value={slide.body} maxLength={700} onChange={event => update(slide.id, { body: event.target.value })} /></label>
        <div className={styles.fields}>
          <label>Horizontal focal point ({slide.focalX}%)<input type="range" min={0} max={100} value={slide.focalX} onChange={event => update(slide.id, { focalX: Number(event.target.value) })} /></label>
          <label>Vertical focal point ({slide.focalY}%)<input type="range" min={0} max={100} value={slide.focalY} onChange={event => update(slide.id, { focalY: Number(event.target.value) })} /></label>
        </div>
        <label className={styles.toggle}><input type="checkbox" checked={slide.visible} onChange={event => update(slide.id, { visible: event.target.checked })} />Show on homepage</label>
        <RowControls index={i} count={slides.length} label={slide.title || 'slide'} onMove={to => setSlides(moveRow(slides, i, to))}
          onRemove={() => setSlides(slides.filter(item => item.id !== slide.id))} />
      </fieldset>)}
      <button type="button" className={styles.add} onClick={() => setSlides([...slides, {
        id: crypto.randomUUID(), visible: true, src: '', title: '', alt: '', heading: '', body: '', focalX: 50, focalY: 50,
      }])}>Add slide</button>
    </fieldset>
    {error && <p role="alert" className="admin-notice">{error}</p>}
    <PublishControls kind="home-images" data={{ slides }} version={version} published={published} busy={busy || !!uploading} onBusy={setBusy} />
  </div>
}
