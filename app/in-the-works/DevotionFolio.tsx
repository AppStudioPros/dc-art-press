'use client'

import Image from 'next/image'
import { useListings } from '@/components/ProductGrid'
import { Purchase } from '@/components/Cart'
import { woodblockImageAtWidth } from '@/lib/woodblock-images'
import type { PreviewEntry } from '@/components/ItemPreview'
import CategoryTabs from '@/components/CategoryTabs'
import ItemPreview from '@/components/ItemPreview'
import { devotionGalleries } from './devotion-galleries'
import styles from './DevotionFolio.module.css'

const tabs = devotionGalleries.map(gallery => gallery.heading)

const liveGalleries: Record<string, string> = {
  'folio-prints': 'a-tradition-of-devotion-folio-prints',
  'folio-watercolors': 'a-tradition-of-devotion-watercolors',
  'large-woodblocks': 'a-tradition-of-devotion-large-woodblocks',
}

function ExhibitGallery({ id, heading, images, introduction }: (typeof devotionGalleries)[number]) {
  const products = useListings(liveGalleries[id])
  const entries: PreviewEntry[] = products?.map(product => {
    const title = product.handle === 'gorge-nocturne-18x12' ? 'Gorge Nightfall' : product.title
    const caption = images.find(image => image.title === title)
    return {
      product, title, src: product.image || caption?.src, alt: caption?.alt || product.alt,
      details: caption?.details, description: caption ? caption.description : product.description,
    }
  }) ?? images
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className={styles.heading}>{heading}</h2>
      {introduction && <p className={styles.sectionIntro}>{introduction}</p>}
      <div className={styles.gallery}>
        {entries.map(({ title, src, alt, details, description, product }, index) => {
          const captionId = `${id}-caption-${index + 1}`

          return (
            <figure key={product?.handle ?? src}>
              <ItemPreview
                group={heading}
                product={product}
                title={title}
                src={src}
                alt={alt}
                details={details}
                description={description}
                aria-describedby={captionId}
                className={styles.thumbnail}
              >
                {src ? <Image src={src.startsWith('https:') ? woodblockImageAtWidth(src, 680) : src} unoptimized={src.startsWith('https:')} alt={alt ?? title} fill sizes="(max-width: 639px) 48vw, (max-width: 959px) 32vw, 320px" /> : title}
              </ItemPreview>
              <figcaption id={captionId} className={styles.caption}>
                <cite>{title}</cite>
                {details && <span>{details}</span>}
                {description && <span>{description}</span>}
              </figcaption>
              {product && <Purchase product={product} />}
            </figure>
          )
        })}
      </div>
    </section>
  )
}

export default function DevotionFolio() {
  return (
    <CategoryTabs tabs={tabs} label="Exhibit galleries" id="browse-exhibit" panelId="exhibit-panel">
      {active => {
        const gallery = devotionGalleries.find(section => section.heading === active)
        return gallery && <ExhibitGallery key={gallery.id} {...gallery} />
      }}
    </CategoryTabs>
  )
}
