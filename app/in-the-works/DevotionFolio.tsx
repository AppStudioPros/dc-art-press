'use client'

import Image from 'next/image'
import CategoryTabs from '@/components/CategoryTabs'
import ItemPreview from '@/components/ItemPreview'
import { devotionGalleries } from './devotion-galleries'
import styles from './DevotionFolio.module.css'

const tabs = devotionGalleries.map(gallery => gallery.heading)

function ExhibitGallery({ id, heading, images, introduction }: (typeof devotionGalleries)[number]) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className={styles.heading}>{heading}</h2>
      {introduction && <p className={styles.sectionIntro}>{introduction}</p>}
      <div className={styles.gallery}>
        {images.map(({ title, src, alt, details, description }, index) => {
          const captionId = `${id}-caption-${index + 1}`

          return (
            <figure key={src}>
              <ItemPreview
                group={heading}
                title={title}
                src={src}
                alt={alt}
                details={details}
                description={description}
                aria-describedby={captionId}
                className={styles.thumbnail}
              >
                <Image src={src} alt={alt} fill sizes="(max-width: 639px) 48vw, (max-width: 959px) 32vw, 320px" />
              </ItemPreview>
              <figcaption id={captionId} className={styles.caption}>
                <cite>{title}</cite>
                {details && <span>{details}</span>}
                {description && <span>{description}</span>}
              </figcaption>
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
