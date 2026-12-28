'use client'

import { useState } from 'react'
import { saveContent } from '@/app/admin/content-actions'
import { validateSiteContent, type HomeImages, type SiteSettings } from '@/lib/site-settings/model'
import styles from './editor.module.css'

export function moveRow<T>(items: T[], from: number, to: number) {
  if (to < 0 || to >= items.length || from === to) return items
  const next = [...items]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

export function RowControls({ index, count, label, onMove, onRemove }: {
  index: number; count: number; label: string; onMove: (position: number) => void; onRemove: () => void
}) {
  return <div className={styles.controls}>
    <button type="button" disabled={index === 0} aria-label={'Move ' + label + ' up'} onClick={() => onMove(index - 1)}>Move up</button>
    <button type="button" disabled={index === count - 1} aria-label={'Move ' + label + ' down'} onClick={() => onMove(index + 1)}>Move down</button>
    <button type="button" aria-label={'Remove ' + label} onClick={onRemove}>Remove</button>
  </div>
}

export function PublishControls({ kind, data, version: initialVersion, published, busy, onBusy }: {
  kind: 'settings' | 'home-images'; data: SiteSettings | HomeImages; version: number
  published: boolean; busy: boolean; onBusy: (value: boolean) => void
}) {
  const [version, setVersion] = useState(initialVersion)
  const [announcement, setAnnouncement] = useState('')
  const [error, setError] = useState('')
  const [canRestore, setCanRestore] = useState(published)
  async function save(intent: 'draft' | 'publish' | 'restore') {
    if (busy) return
    setAnnouncement('')
    const issue = intent === 'restore' ? null : validateSiteContent(kind, data)
    if (issue) { setError(issue); return }
    if (intent === 'restore' && !window.confirm('Restore the previous publication on the website?')) return
    setError('')
    onBusy(true)
    try {
      const result = await saveContent(kind, 'site', data, version, intent)
      if (!result.ok || result.version === undefined) {
        setError(result.error || 'Unable to save. Your edits are still on this page.')
        return
      }
      setVersion(result.version)
      setAnnouncement(intent === 'publish' ? 'Published.' : intent === 'restore' ? 'Previous revision restored.' : 'Draft saved.')
      if (intent === 'publish') setCanRestore(true)
      if (intent === 'restore') window.location.reload()
    } catch {
      setError('Unable to save. Check the connection and try again.')
    } finally { onBusy(false) }
  }
  return <div className={styles.save}>
    <div className="admin-toolbar">
      <button type="button" className="admin-secondary" disabled={busy} onClick={() => save('draft')}>Save draft</button>
      <button type="button" className="admin-button" disabled={busy} onClick={() => save('publish')}>Publish changes</button>
      {canRestore && <button type="button" className="admin-secondary" disabled={busy} onClick={() => save('restore')}>Restore previous publication</button>}
    </div>
    {error && <p role="alert" className="admin-notice">{error}</p>}
    <span role="status">{busy ? 'Saving…' : announcement}</span>
  </div>
}
