import { addressLines, phoneHref, socialUrl, visible, type SiteSettings } from '@/lib/site-settings/model'
import styles from './contact-details.module.css'

export default function ContactDetails({ settings, social = false }: { settings: SiteSettings; social?: boolean }) {
  return (
    <div className={styles.details}>
      {visible(settings.addresses).map(address => (
        <div key={address.id}>
          <strong>{address.label}</strong>
          <address>{addressLines(address).map((line, i) => <span key={i}>{line}</span>)}</address>
        </div>
      ))}
      {visible(settings.phones).map(entry => <div key={entry.id}>{entry.label}: <a href={phoneHref(entry.value)}>{entry.value}</a></div>)}
      {visible(settings.emails).map(entry => <div key={entry.id}>{entry.label}: <a href={'mailto:' + entry.value}>{entry.value}</a></div>)}
      {social && visible(settings.socials).length > 0 && (
        <ul aria-label="Social media">{visible(settings.socials).map(entry => <li key={entry.id}><a href={socialUrl(entry.value) ? entry.value : undefined}>{entry.label}</a></li>)}</ul>
      )}
    </div>
  )
}
