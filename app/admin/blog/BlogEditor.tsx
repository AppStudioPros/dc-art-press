'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { saveContent } from '../content-actions'
import { categories, postDate } from '@/app/blog/posts'
import ArticleBody from '@/app/blog/ArticleBody'
import articleStyles from '@/app/blog/blog.module.css'
import { type StudioPostData } from '@/lib/blog/content'
import { validateStudioPost } from '@/lib/blog/validate'
import VisualEditor, { uploadArtwork } from './VisualEditor'
import styles from './editor.module.css'

type Intent = 'draft' | 'publish' | 'unpublish' | 'restore'
const dateInput = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit' })

function slugify(title: string) {
  return title.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100)
}

export default function BlogEditor({ initial, initialVersion, initialSlug, publishAllowed, live, reservedSlugs }: {
  initial: StudioPostData
  initialVersion: number
  initialSlug: string
  publishAllowed: boolean
  live: boolean
  reservedSlugs: string[]
}) {
  const router = useRouter()
  const [data, setData] = useState(initial)
  const [slug, setSlug] = useState(initialSlug)
  const [manualSlug, setManualSlug] = useState(Boolean(initialSlug))
  const [version, setVersion] = useState(initialVersion)
  const [published, setPublished] = useState(live)
  const [preview, setPreview] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadingInline, setUploadingInline] = useState(false)
  const [message, setMessage] = useState('')
  const locked = useRef(false)
  const busy = saving || uploading || uploadingInline
  function update<K extends keyof StudioPostData>(key: K, value: StudioPostData[K]) {
    setData(previous => ({ ...previous, [key]: value }))
    setMessage('')
  }
  async function upload(file?: File) {
    if (!file) return
    setUploading(true); setMessage('')
    try { update('cover', await uploadArtwork(file)) }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Upload failed.') }
    finally { setUploading(false) }
  }
  async function save(intent: Intent) {
    if (busy || locked.current) return
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100 || slug === 'new') {
      setMessage('Choose a short URL with lowercase letters, numbers and hyphens.'); return
    }
    if (!initialSlug && reservedSlugs.includes(slug)) { setMessage('That URL belongs to an existing post. Choose another.'); return }
    const next = { ...data, modified: new Date().toISOString(), showUpdated: intent === 'publish' && published ? true : data.showUpdated }
    if (intent === 'draft' || intent === 'publish') {
      const problem = validateStudioPost(next, intent === 'publish')
      if (problem) { setMessage(problem); return }
    }
    if (intent === 'unpublish' && !window.confirm('Remove this post from the public blog and keep an editable draft?')) return
    if (intent === 'restore' && !window.confirm('Restore the preceding published version?')) return
    locked.current = true
    setSaving(true); setMessage('')
    try {
      const result = await saveContent('blog', slug, next, version, intent)
      if (!result.ok) { setMessage(result.error || 'The post could not be saved.'); return }
      if (result.version !== undefined) setVersion(result.version)
      if (intent === 'publish') setPublished(true)
      if (intent === 'unpublish') setPublished(false)
      if (intent === 'restore') {
        // Reload the authoritative restored revision into the editor.
        window.location.reload(); return
      }
      setData(next)
      setMessage(intent === 'publish' ? 'Published.' : intent === 'unpublish' ? 'Removed from the public blog.' : 'Draft saved.')
      if (!initialSlug) router.replace(`/admin/blog/${slug}`)
      else router.refresh()
    } catch { setMessage('The save could not be confirmed. Reload before retrying.') }
    finally { locked.current = false; setSaving(false) }
  }
  return <div className={styles.fields}>
    <div className={styles.heading}><h1>{initialSlug ? 'Edit studio post' : 'New studio post'}</h1><Link href="/admin/blog">All posts</Link></div>
    <div className={`admin-card ${styles.fields}`}>
      <label>Title<input maxLength={220} value={data.title} onChange={event => {
        update('title', event.target.value)
        if (!manualSlug) setSlug(slugify(event.target.value))
      }} /></label>
      <label>Post URL<span>/post/</span><input aria-label="Post URL slug" maxLength={100} readOnly={Boolean(initialSlug)} value={slug}
        onChange={event => { setManualSlug(true); setSlug(event.target.value) }} /></label>
      <div className={styles.pair}>
        <label>Author<input maxLength={120} value={data.byline} onChange={event => update('byline', event.target.value)} /></label>
        <label>Publication date<input type="date" value={dateInput.format(new Date(data.published))}
          onChange={event => { if (event.target.value) update('published', new Date(event.target.value + 'T18:00:00Z').toISOString()) }} /></label>
      </div>
      <label>Excerpt<textarea maxLength={1000} rows={3} value={data.excerpt} onChange={event => update('excerpt', event.target.value)} /></label>
      <fieldset><legend>Categories</legend><div className={styles.topics}>
        {(Object.keys(categories) as (keyof typeof categories)[]).map(key => <label key={key}><input type="checkbox" checked={data.categories.includes(key)}
          onChange={event => update('categories', event.target.checked ? [...data.categories, key] : data.categories.filter(item => item !== key))} />{categories[key]}</label>)}
      </div></fieldset>
    </div>
    <div className={`admin-card ${styles.fields}`}>
      <h2>Featured image</h2>
      <label>Upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy} onChange={event => void upload(event.target.files?.[0])} /></label>
      <label>Image URL<input value={data.cover} onChange={event => update('cover', event.target.value)} /></label>
      <label>Image description<input value={data.coverAlt} maxLength={500} onChange={event => update('coverAlt', event.target.value)} /></label>
      {data.cover && /^(?:https:\/\/|\/(?!\/))/.test(data.cover) &&
        /* eslint-disable-next-line @next/next/no-img-element */
        <img className={styles.featured} src={data.cover} alt={data.coverAlt} />}
    </div>
    <div className="admin-card"><h2>Article</h2><VisualEditor initial={initial.body} onChange={body => update('body', body)} onBusy={setUploadingInline} /></div>
    <details className="admin-card"><summary>Search and sharing</summary><div className={styles.fields}>
      <label>Search title<input maxLength={220} value={data.seoTitle ?? ''} onChange={event => update('seoTitle', event.target.value)} /></label>
      <label>Search description<textarea maxLength={600} value={data.seoDescription ?? ''} onChange={event => update('seoDescription', event.target.value)} /></label>
    </div></details>
    <div className={styles.actions}>
      <button type="button" className="admin-secondary" onClick={() => setPreview(!preview)} aria-expanded={preview}>{preview ? 'Close preview' : 'Preview'}</button>
      <button type="button" className="admin-secondary" disabled={busy} onClick={() => void save('draft')}>Save draft</button>
      {publishAllowed && <button type="button" className="admin-button" disabled={busy} onClick={() => void save('publish')}>{published ? 'Publish changes' : 'Publish post'}</button>}
      {publishAllowed && published && <button type="button" className="admin-secondary" disabled={busy} onClick={() => void save('unpublish')}>Unpublish</button>}
      {publishAllowed && version > 0 && <button type="button" className="admin-secondary" disabled={busy} onClick={() => void save('restore')}>Restore previous publication</button>}
      {published && <Link href={`/post/${slug}`} target="_blank" rel="noopener">View public post</Link>}
    </div>
    <p role="status" aria-live="polite">{busy ? 'Working…' : message}</p>
    {preview && <section className={styles.preview} aria-label="Private article preview">
      <article className={articleStyles.article}>
        <header className={articleStyles.heading}><h1 className="display">{data.title}</h1><p>{data.byline} · {postDate(data.published)}</p>
          <div className={articleStyles.topics}>{data.categories.map(key => <span key={key}>{categories[key]}</span>)}</div></header>
        <div className={articleStyles.body}><ArticleBody nodes={data.body} cover={data.cover} coverAlt={data.coverAlt} /></div>
      </article>
    </section>}
  </div>
}
