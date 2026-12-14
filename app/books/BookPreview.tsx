import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'

type Props = {
  group: string
  title: string
  src?: string
  alt?: string
  details?: string
  description?: string
  height: number
  eager?: boolean
  showTitle?: boolean
}

export default function BookPreview({ group, title, src, alt, details, description, height, eager, showTitle = true }: Props) {
  const sizes = showTitle
    ? '(max-width: 400px) 100vw, (max-width: 768px) 50vw, (max-width: 1080px) 33vw, 340px'
    : '(max-width: 768px) calc(100vw - 64px), 160px'

  return (
    <ItemPreview
      group={group}
      title={title}
      src={src}
      alt={alt}
      details={details}
      description={description}
    >
      {src && (
        <span style={{ display: 'block', position: 'relative', height, background: '#F0EEE2', marginBottom: showTitle ? '0.75rem' : undefined }}>
          <Image src={src} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} style={{ objectFit: 'contain', marginBottom: 0 }} />
        </span>
      )}
      {(showTitle || !src) && title}
    </ItemPreview>
  )
}
