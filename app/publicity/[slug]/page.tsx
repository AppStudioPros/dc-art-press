import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { press } from '../press'
import styles from '../publicity.module.css'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return press.map(({ slug }) => ({ slug }))
}

async function findEntry(params: Props['params']) {
  const { slug } = await params
  const entry = press.find(item => item.slug === slug)
  if (!entry) notFound()
  return entry
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await findEntry(params)
  const url = `/publicity/${entry.slug}`
  const description = entry.description ?? `${entry.title} appeared in ${entry.publication} in ${entry.date}.`
  return {
    title: entry.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: entry.title,
      url,
      description,
      images: [{ url: entry.cover.src, width: entry.cover.width, height: entry.cover.height }],
    },
  }
}

export default async function PublicityArticlePage({ params }: Props) {
  const entry = await findEntry(params)
  const coverAlt = `${entry.publication} image accompanying ${entry.title}`

  return (
    <article className="page-wrap" style={{ padding: '2rem' }}>
      <Link href="/publicity" className={styles.readLink}>← Publicity</Link>
      <header className={styles.heading}>
        <h1>{entry.title}</h1>
        <p className={styles.issue}>{entry.publication} · {entry.date}</p>
        {entry.description && <p>{entry.description}</p>}
        {entry.pdf && <a href={entry.pdf} className={styles.readLink}>Read the article (PDF)</a>}
      </header>

      <a href={entry.cover.src} className={styles.cover} aria-label={`Enlarge ${coverAlt}`}>
        <Image {...entry.cover} alt={coverAlt} sizes="(max-width: 495px) calc(100vw - 4rem), 420px" />
      </a>

      {entry.scans.length > 0 && (
        <section aria-labelledby="article-scans" className={styles.scans}>
          <h2 id="article-scans">Article scans</h2>
          {entry.scans.map((scan, index) => {
            const label = `Scan ${index + 1} from ${entry.title}`
            return (
              <figure key={scan.src}>
                <a href={scan.src} aria-label={`Open full-size image for ${label}`}>
                  <Image {...scan} alt={label} sizes="(max-width: 960px) calc(100vw - 4rem), 896px" />
                </a>
              </figure>
            )
          })}
        </section>
      )}
    </article>
  )
}
