import Image from 'next/image'
import ItemPreview, { type PreviewEntry } from './ItemPreview'

export type Artwork = Pick<PreviewEntry, 'handle' | 'title' | 'src' | 'alt' | 'details' | 'description'>

export function GalleryCard({ work, group, compact }: { work: Artwork; group: string; compact?: boolean }) {
  const { title, src, alt, details } = work
  return (
    <div className="art-card">
      <ItemPreview group={group} {...work}>
        {src && (
          <Image src={src} alt={alt || title} width={310} height={260}
            style={{ width: '100%', height: compact ? 180 : 'auto', objectFit: 'contain' }} />
        )}
        <span className="product-title">{title}</span>
      </ItemPreview>
      {details && <p className="dims">{details}</p>}
    </div>
  )
}

export default function GalleryGrid({ works, group }: { works: Artwork[]; group: string }) {
  return (
    <div className="art-grid" role="region" aria-label={group}>
      {works.map(work => <GalleryCard key={work.src ?? work.title} work={work} group={group} />)}
    </div>
  )
}
