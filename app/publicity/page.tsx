import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ItemPreview from '@/components/ItemPreview'
import { press } from './press'
import styles from './publicity.module.css'

export const metadata: Metadata = {
  title: 'Publicity',
  alternates: { canonical: '/publicity' },
  description: 'Press coverage and publications featuring Leon Loughridge and Dry Creek Art Press. Features in Fine Art Connoisseur, Western Art Collector, International Artist, Printmaking Today, and more.',
}

export default function PublicityPage() {
  return (
    <>
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '2rem', marginBottom: '2rem' }}>Publicity</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {press.map(p => {
            const src = p.preview
            const alt = `Image accompanying ${p.title} in ${p.publication}`

            return (
              <article key={p.slug} className="dc-grid-pub-entry" style={{ padding: '2rem 0', borderBottom: '1px solid var(--border)' }}>
                <ItemPreview group="Publicity" title={p.title} src={src} alt={alt} details={`${p.publication} · ${p.date}`} description={p.description ?? undefined} style={{ position: 'relative', width: '100%', height: '160px', backgroundColor: 'var(--card-bg)', borderRadius: '2px' }}>
                  <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 200px" style={{ objectFit: 'contain' }} />
                </ItemPreview>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.2rem', marginBottom: '0.25rem' }}>{p.title}</h2>
                  <p style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--accent)', marginBottom: '0.25rem' }}>{p.publication}</p>
                  <p style={{ fontSize: '0.78rem', color: '#999', marginBottom: p.description ? '0.75rem' : 0 }}>{p.date}</p>
                  {p.description && <p style={{ fontSize: '0.9rem' }}>{p.description}</p>}
                  <Link href={`/publicity/${p.slug}`} className={styles.readLink} aria-label={`View ${p.title} in ${p.publication}`}>
                    View feature
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </>
  )
}
