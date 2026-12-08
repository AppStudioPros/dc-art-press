import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'
import { devotionGalleries } from './devotion-galleries'
import styles from './DevotionFolio.module.css'

export default function DevotionFolio({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? 'h1' : 'h2'
  const GalleryHeading = standalone ? 'h2' : 'h3'

  return (
    <article aria-labelledby="devotion-title" className={styles.project}>
      <header>
        <Title id="devotion-title" className={styles.title}>A Tradition of Devotion</Title>
        <div className={styles.intro}>
          <p>
            Every year, the San Francisco de Asís Mission in Ranchos de Taos receives a fresh coat of adobe. The tradition dates back to the mission’s construction in 1820.
          </p>
          <p>
            Leon Loughridge painted the annual repairs in watercolor over several years, then used those studies to make six woodblocks and a lithograph. He hand-printed the works and assembled them in custom folios at Dry Creek Art Press.
          </p>
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>Folio size and edition</dt>
            <dd>Sixteen folios and two artist proofs. Each folio holds seven hand-printed works on 14 × 11-inch paper.</dd>
          </div>
          <div>
            <dt>Pricing</dt>
            <dd>The studio estimated $2,600 for the set of seven prints.</dd>
          </div>
          <div>
            <dt>Exhibition</dt>
            <dd>
              The opening reception was October 16, 2026, at <a href="https://mclarryfineart.com/exhibitions">McLarry Fine Art</a> in Santa Fe, New Mexico. Select woodblocks were offered individually at the opening.
            </dd>
          </div>
        </dl>
      </header>

      {devotionGalleries.map(({ id, heading, images, introduction }) => (
        <section key={id} aria-labelledby={id} className={styles.section}>
          <GalleryHeading id={id} className={styles.heading}>{heading}</GalleryHeading>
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
      ))}
    </article>
  )
}
