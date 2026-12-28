'use client'

import { useState } from 'react'
import { type SiteSettings, type ContactEntry, type AddressEntry } from '@/lib/site-settings/model'
import ContactDetails from './ContactDetails'
import { moveRow, PublishControls, RowControls } from './EditorControls'
import styles from './editor.module.css'

const contactGroups = [
  { key: 'phones', title: 'Phone numbers', singular: 'phone', type: 'tel', valueLabel: 'Phone number' },
  { key: 'emails', title: 'Public email addresses', singular: 'email', type: 'email', valueLabel: 'Email address' },
  { key: 'socials', title: 'Social media links', singular: 'social link', type: 'url', valueLabel: 'Profile URL' },
] as const

const addressFields = [
  ['label', 'Label'], ['street', 'Street address'], ['unit', 'Suite, box or second line'],
  ['city', 'City'], ['region', 'State or region'], ['postalCode', 'Postal code'], ['country', 'Country code'],
] as const

export default function SettingsEditor({ initial, version, published }: { initial: SiteSettings; version: number; published: boolean }) {
  const [data, setData] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [preview, setPreview] = useState(false)

  function setGroup<K extends keyof SiteSettings>(key: K, rows: SiteSettings[K]) {
    setData(current => ({ ...current, [key]: rows }))
  }

  return <div className={styles.editor}>
    <h1>Site settings</h1>
    <p>These details appear on Contact, in the footer and wherever the studio is listed. The first visible entry in each group is primary.</p>
    <fieldset className={styles.contacts} disabled={busy}>
      <section className={styles.panel}>
        <h2>Addresses</h2>
        <div className={styles.rows}>{data.addresses.map((row, i) => {
          const update = (patch: Partial<AddressEntry>) => setGroup('addresses', data.addresses.map(entry => entry.id === row.id ? { ...entry, ...patch } : entry))
          return <fieldset key={row.id} className={styles.row}>
            <legend>{row.label || 'Address ' + (i + 1)}</legend>
            <div className={styles.fields}>{addressFields.map(([key, title]) =>
              <label key={key}>{title}<input value={row[key]} maxLength={key === 'country' ? 2 : 200} onChange={event => update({ [key]: key === 'country' ? event.target.value.toUpperCase() : event.target.value })} /></label>
            )}</div>
            <label className={styles.toggle}><input type="checkbox" checked={row.visible} onChange={event => update({ visible: event.target.checked })} />Show on website</label>
            <RowControls index={i} count={data.addresses.length} label={row.label || 'address'}
              onMove={to => setGroup('addresses', moveRow(data.addresses, i, to))}
              onRemove={() => setGroup('addresses', data.addresses.filter(entry => entry.id !== row.id))} />
          </fieldset>
        })}</div>
        <button type="button" className={styles.add} onClick={() => setGroup('addresses', [...data.addresses, {
          id: crypto.randomUUID(), label: '', visible: true, street: '', unit: '', city: '', region: '', postalCode: '', country: 'US',
        }])}>Add address</button>
      </section>
      {contactGroups.map(group => {
        const entries = data[group.key]
        return <section className={styles.panel} key={group.key}>
          <h2>{group.title}</h2>
          <div className={styles.rows}>{entries.map((row, i) => {
            const update = (patch: Partial<ContactEntry>) => setGroup(group.key, entries.map(entry => entry.id === row.id ? { ...entry, ...patch } : entry))
            return <fieldset key={row.id} className={styles.row}>
              <legend>{row.label || group.singular + ' ' + (i + 1)}</legend>
              <div className={styles.fields}>
                <label>Label<input value={row.label} maxLength={100} onChange={event => update({ label: event.target.value })} /></label>
                <label>{group.valueLabel}<input type={group.type} value={row.value} onChange={event => update({ value: event.target.value })} /></label>
              </div>
              <label className={styles.toggle}><input type="checkbox" checked={row.visible} onChange={event => update({ visible: event.target.checked })} />Show on website</label>
              <RowControls index={i} count={entries.length} label={row.label || group.singular}
                onMove={to => setGroup(group.key, moveRow(entries, i, to))}
                onRemove={() => setGroup(group.key, entries.filter(entry => entry.id !== row.id))} />
            </fieldset>
          })}</div>
          <button type="button" className={styles.add} onClick={() => setGroup(group.key, [...entries, { id: crypto.randomUUID(), label: '', value: '', visible: true }])}>Add {group.singular}</button>
        </section>
      })}
    </fieldset>
    <button type="button" className={styles.add} aria-expanded={preview} onClick={() => setPreview(!preview)}>{preview ? 'Close preview' : 'Preview contact details'}</button>
    {preview && <section className={styles.panel} aria-label="Private preview"><h2>Contact details preview</h2><ContactDetails settings={data} social /></section>}
    <PublishControls kind="settings" data={data} version={version} published={published} busy={busy} onBusy={setBusy} />
  </div>
}
