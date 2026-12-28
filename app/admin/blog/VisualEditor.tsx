'use client'

import { useCallback, useRef, useState, type ClipboardEvent } from 'react'
import { articleTags, editorMarkup, escapeMarkup, isContentUrl, type ArticleNode, type ArticleTag } from '@/lib/blog/content'
import styles from './editor.module.css'

function readNodes(parent: Node): ArticleNode[] {
  return Array.from(parent.childNodes).flatMap<ArticleNode>(node => {
    if (node.nodeType === Node.TEXT_NODE) return [node.textContent ?? '']
    if (!(node instanceof HTMLElement)) return []
    const aliases: Record<string, string> = { div: 'p', b: 'strong', i: 'em' }
    const original = node.tagName.toLowerCase()
    const tag = (aliases[original] ?? original) as ArticleTag
    if (['script', 'style', 'iframe', 'object', 'template'].includes(original)) return []
    if (!articleTags.includes(tag)) return readNodes(node)
    if (tag === 'br') return [{ tag }]
    if (tag === 'img') {
      const src = node.getAttribute('src')
      if (!isContentUrl(src)) return []
      const width = Number(node.getAttribute('width')), height = Number(node.getAttribute('height'))
      return [{ tag, src, alt: node.getAttribute('alt') ?? '', ...(width && height ? { width, height } : {}) }]
    }
    const children = readNodes(node)
    if (tag !== 'a') return [{ tag, children }]
    const href = node.getAttribute('href')
    return isContentUrl(href) ? [{ tag, href, children }] : children
  })
}

export async function uploadArtwork(file: File) {
  const form = new FormData()
  form.set('file', file)
  const response = await fetch('/api/admin/media', { method: 'POST', body: form })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || !isContentUrl(result.url)) throw new Error(result.error || 'The image upload failed.')
  return String(result.url)
}

export default function VisualEditor({ initial, onChange, onBusy }: {
  initial: ArticleNode[]
  onChange: (body: ArticleNode[]) => void
  onBusy: (busy: boolean) => void
}) {
  const root = useRef<HTMLDivElement | null>(null)
  const initialBody = useRef(initial)
  const selection = useRef<Range | null>(null)
  const selectedImage = useRef<HTMLImageElement | null>(null)
  const [ready, setReady] = useState(false)
  const [tool, setTool] = useState<'image' | 'link' | null>(null)
  const [url, setUrl] = useState('')
  const [alt, setAlt] = useState('')
  const [caption, setCaption] = useState('')
  const [credit, setCredit] = useState('')
  const [message, setMessage] = useState('')
  const [uploading, setUploading] = useState(false)
  const attach = useCallback((element: HTMLDivElement | null) => {
    root.current = element
    if (element) {
      element.innerHTML = editorMarkup(initialBody.current)
      setReady(true)
    }
  }, [])

  function sync() { if (root.current) onChange(readNodes(root.current)) }
  function rememberSelection() {
    const current = window.getSelection()
    if (current?.rangeCount && root.current?.contains(current.anchorNode) && root.current.contains(current.focusNode)) selection.current = current.getRangeAt(0).cloneRange()
  }
  function focusSelection() {
    root.current?.focus()
    const current = window.getSelection()
    if (selection.current && root.current?.contains(selection.current.commonAncestorContainer) && current) {
      current.removeAllRanges()
      current.addRange(selection.current)
    }
  }
  function command(name: string, value?: string) {
    focusSelection()
    document.execCommand(name, false, value)
    rememberSelection()
    sync()
  }
  function openTool(next: 'image' | 'link', existing?: HTMLImageElement) {
    rememberSelection()
    selectedImage.current = existing ?? null
    setTool(next)
    setUrl(existing?.getAttribute('src') ?? '')
    setAlt(existing?.alt ?? '')
    setCaption(existing?.closest('figure')?.querySelector('figcaption')?.textContent ?? '')
    setCredit('')
    setMessage('')
  }
  async function upload(file?: File) {
    if (!file) return
    setUploading(true); onBusy(true); setMessage('')
    try { setUrl(await uploadArtwork(file)) }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Upload failed.') }
    finally { setUploading(false); onBusy(false) }
  }
  function insert() {
    if (!isContentUrl(url)) { setMessage('Use a secure web URL or an image path beginning with /.'); return }
    if (tool === 'link') {
      if (selection.current && !selection.current.collapsed) command('createLink', url)
      else command('insertHTML', editorMarkup([{ tag: 'a', href: url, children: [url] }]))
    } else {
      if (!alt.trim()) { setMessage('Add a short description of the artwork.'); return }
      const captionText = [caption.trim(), credit.trim()].filter(Boolean).join(' · ')
      const image = selectedImage.current
      if (image && root.current?.contains(image)) {
        if (image.getAttribute('src') !== url) { image.removeAttribute('width'); image.removeAttribute('height') }
        image.setAttribute('src', url)
        image.alt = alt
        const figure = image.closest('figure')
        if (figure) {
          const note = figure.querySelector('figcaption') ?? document.createElement('figcaption')
          if (captionText) { note.textContent = captionText; figure.append(note) } else note.remove()
        }
        sync()
      } else {
        const children: ArticleNode[] = [{ tag: 'img', src: url, alt }]
        if (captionText) children.push({ tag: 'figcaption', children: [captionText] })
        command('insertHTML', editorMarkup([{ tag: 'figure', children }, { tag: 'p', children: [{ tag: 'br' }] }]))
      }
    }
    setTool(null); setMessage('')
  }
  function paste(event: ClipboardEvent<HTMLDivElement>) {
    event.preventDefault()
    const text = event.clipboardData.getData('text/plain')
    if (!text) return
    const lines = text.split(/\r?\n/)
    command('insertHTML', lines.map(escapeMarkup).join('<br>'))
  }
  return <section aria-label="Article editor">
    <div className={styles.toolbar} role="group" aria-label="Article formatting">
      {([['Bold','bold'], ['Italic','italic'], ['List','insertUnorderedList'], ['Heading','formatBlock','h2'], ['Paragraph','formatBlock','p']] as const).map(([label, name, value]) =>
        <button key={label} type="button" className="admin-secondary" onMouseDown={event => event.preventDefault()} onClick={() => command(name, value)}>{label}</button>)}
      <button type="button" className="admin-secondary" onClick={() => openTool('link')}>Link</button>
      <button type="button" className="admin-secondary" onClick={() => openTool('image')}>Insert artwork</button>
    </div>
    <div ref={attach} className={styles.article} role="textbox" aria-label="Article body" aria-multiline="true"
      contentEditable={ready} aria-readonly={!ready} suppressContentEditableWarning onInput={sync} onPaste={paste}
      onDrop={event => event.preventDefault()} onMouseUp={rememberSelection} onKeyUp={rememberSelection} onBlur={rememberSelection}
      onClick={event => { if (event.target instanceof HTMLImageElement) openTool('image', event.target) }} />
    {tool && <div className="admin-card">
      <h3>{tool === 'link' ? 'Article link' : 'Artwork'}</h3>
      {tool === 'image' && <label>Upload artwork<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={uploading}
        onChange={event => void upload(event.target.files?.[0])} /></label>}
      <label>{tool === 'link' ? 'Link URL' : 'Image URL'}<input value={url} onChange={event => setUrl(event.target.value)} /></label>
      {tool === 'image' && <>
        <label>Image description<input value={alt} onChange={event => setAlt(event.target.value)} maxLength={500} /></label>
        <div className={styles.pair}><label>Caption<input value={caption} onChange={event => setCaption(event.target.value)} /></label>
          <label>Artwork credit<input value={credit} onChange={event => setCredit(event.target.value)} /></label></div>
      </>}
      <div className={styles.actions}><button type="button" className="admin-button" disabled={uploading} onClick={insert}>Apply</button>
        <button type="button" className="admin-secondary" disabled={uploading} onClick={() => setTool(null)}>Cancel</button></div>
      {message && <p role="alert">{message}</p>}
    </div>}
  </section>
}
