import Link from 'next/link'
import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'
import PageHero from '@/components/PageHero'
import { dateRange, hour, type ArtEvent, type EventImage, type ListedEvent } from '@/lib/events/model'
import styles from './events.module.css'

export function EventArt({ image, crop = false }: { image: EventImage, crop?: boolean }) {
  if (!image.src) return null
  return <Image src={image.src} alt={image.alt} width={760} height={540}
    sizes="(max-width: 700px) 90vw, 480px" style={crop ? {
      objectFit: 'cover', objectPosition: (image.focalX ?? 50) + '% ' + (image.focalY ?? 50) + '%',
    } : undefined}
    unoptimized={image.src.startsWith('/api/media/') || image.src.startsWith('https://')} className={styles.art} />
}

export function EventCard({ event, indexLink = false }: { event: ListedEvent, indexLink?: boolean }) {
  const { data: e, slug } = event
  const preview = e.schedule.filter(item => item.start && item.start < e.start).sort((a, b) => a.start.localeCompare(b.start))[0]
  return <Link className={styles.card} href={indexLink ? '/events#event-' + slug : '/events/' + slug}>
    {e.cover.src && <div className={styles.cardImage} data-crop={!!e.cover.crop}><EventArt image={e.cover} crop={e.cover.crop} /></div>}
    <div className={styles.cardText}>
      {e.category && <span className={styles.category}>{e.category}</span>}
      <h3>{e.title}</h3>
      <p className={styles.dates}>{dateRange(e.start, e.end)}</p>
      {preview && <p>{preview.label} · {dateRange(preview.start, preview.end)}</p>}
      {e.venue && <p>{e.venue}</p>}
      {e.summary && <p>{e.summary}</p>}
      <span className={styles.more}>{indexLink ? 'View in Events' : 'View event details'} <span aria-hidden="true">→</span></span>
    </div>
  </Link>
}

export function EventDetail({ event: e, preview = false }: { event: ArtEvent, preview?: boolean }) {
  const scheduled = e.schedule.filter(s => s.label || s.start).slice().sort((a, b) => a.start.localeCompare(b.start))
  const coverIsInGallery = e.gallery.some(image => image.src === e.cover.src)
  return <>
    <PageHero title={e.title || 'Untitled event'} subtitle={e.summary} accent={e.category} />
    <article className={styles.detail}>
      {!preview && <Link href="/events" className={styles.back}>← All events</Link>}
      <p className={styles.dates}>{dateRange(e.start, e.end)}</p>
      {e.venue && <p className={styles.venue}>{e.venue}</p>}
      {e.address && <p>{e.address}</p>}
      {e.cover.src && !coverIsInGallery && <figure className={styles.cover}>
        <EventArt image={e.cover} />
        {(e.cover.caption || e.cover.credit) && <figcaption>{[e.cover.caption, e.cover.credit].filter(Boolean).join(' · ')}</figcaption>}
      </figure>}
      {e.description && <div className={styles.prose}>{e.description.split(/\n\s*\n/).map((text, i) => <p key={i}>{text}</p>)}</div>}
      {scheduled.length > 0 && <section>
        <h2>Schedule</h2>
        <ol className={styles.schedule}>
          {scheduled.map((s, i) => <li key={i}>
            <strong>{s.label}</strong>
            <span>{dateRange(s.start, s.end)}{s.startTime && <> · {hour(s.startTime)}{s.endTime && ' to ' + hour(s.endTime)} ({e.timezone.replaceAll('_', ' ')})</>}</span>
          </li>)}
        </ol>
      </section>}
      {e.link && <p><a href={e.link} className={styles.more}>Event information <span aria-hidden="true">↗</span></a></p>}
      {e.gallery.some(image => image.src) && <section>
        <h2>Featured artwork</h2>
        <div className="coors-exhibit-grid">
          {e.gallery.filter(image => image.src).map((image, i) => <figure key={i}>
            <ItemPreview group={e.title} title={image.caption || image.alt} src={image.src} alt={image.alt} className="coors-exhibit-image">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 600px) 45vw, 235px" unoptimized={image.src.startsWith('/api/media/') || image.src.startsWith('https://')} />
            </ItemPreview>
            {(image.caption || image.credit) && <figcaption>{[image.caption, image.credit].filter(Boolean).join(' · ')}</figcaption>}
          </figure>)}
        </div>
      </section>}
    </article>
  </>
}
