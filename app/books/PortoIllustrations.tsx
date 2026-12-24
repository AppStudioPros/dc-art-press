import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'
import styles from './PortoIllustrations.module.css'

type GalleryEntry = {
  image: string
  title: string
  alt: string
  details?: string
  description?: string
}

const illustrations: GalleryEntry[] = [
  {
    image: 'igreja-sao-francisco',
    title: 'Igreja Sao Francisco',
    alt: 'Sunlit stone steps and facades around the church courtyard',
    details: 'Moku hanga woodblock · 9 × 6.75 in.',
  },
  {
    image: 'rabelos',
    title: 'Rabelos',
    alt: 'Boats with white sails in front of a hillside of tiled roofs',
    details: 'Moku hanga woodblock · 9 × 7 in.',
  },
  {
    image: 'cais-da-riberia-evening',
    title: 'Cais da Riberia evening',
    alt: 'Illuminated buildings rising above the waterfront at dusk',
    details: 'Serigraph · 8 × 5.75 in.',
  },
  {
    image: 'rabelo-boats',
    title: 'Rabelo Boats',
    alt: 'A boat with a yellow sail on the Douro with city buildings behind it',
    details: 'Serigraph · 9.5 × 7 in.',
  },
  {
    image: 'boat-launch-office',
    title: 'Boat Launch Office',
    alt: 'A red-roofed office beside the river and a tall yellow building',
    details: 'Serigraph · 9 × 6 in.',
  },
  {
    image: 'muralha-fernandina',
    title: 'Muralha Fernandina',
    alt: 'A crumbling stone wall overlooking a bend in the river',
    details: 'Serigraph · 9 × 7 in.',
  },
  {
    image: 'cobble-stone-street',
    title: 'Cobble Stone Street',
    alt: 'Yellow and white buildings with balconies along a steep cobbled street',
    details: 'Serigraph · 9 × 5 in.',
  },
  {
    image: 'street-cafe',
    title: 'Street Cafe',
    alt: 'An orange cafe umbrella on a narrow street lined with tall buildings',
    details: 'Serigraph · 9.5 × 4.5 in.',
  },
  {
    image: 'gilded-cupid',
    title: 'Gilded Cupid',
    alt: 'A golden cupid figure framed by ornate scrollwork',
    details: 'Serigraph · 9 × 6.5 in.',
    description: 'Printed in four color layers with gold ink.',
  },
  {
    image: 'fortaleza-de-sao-joao-da-foz',
    title: 'Fortaleza de São João da Foz',
    alt: 'Massive stone fortifications against a clear blue sky',
    details: 'Serigraph · 6 × 5.25 in.',
  },
  {
    image: 'gaia-from-porto',
    title: 'Gaia from Porto',
    alt: 'A yellow facade and trees frame a view across the Douro to Gaia',
    details: 'Serigraph · 9 × 6.25 in.',
  },
  {
    image: 'memoria-hotel',
    title: 'Memoria Hotel',
    alt: 'Tall windows and balconies above a low golden stone wall',
    details: 'Serigraph · 7 × 5 in.',
  },
]

const process: GalleryEntry[] = [
  {
    image: 'the-ink-drawings',
    title: 'The Ink Drawings',
    alt: 'Two black ink drawings of a sailboat and the waterfront',
    description: 'Leon drew on seven sheets of clear plastic for Rabelo Boats, one for each color.',
  },
  {
    image: 'printing-the-colors',
    title: 'Printing The Colors',
    alt: 'A three-part view of the screen as ink is added and pulled across it',
    description: 'After exposing the drawing on the screen and washing it, Leon pulls ink across the mesh to print the image.',
  },
  {
    image: 'multiple-color-runs',
    title: 'Multiple Color Runs',
    alt: 'Two stages of the boat print show the yellow sail and stronger color in the second print',
    description: 'Each layer of color requires its own drawing and screen.',
  },
  {
    image: 'gilded-cupid-process',
    title: 'Gilded Cupid',
    alt: 'Four panels show the cupid image taking shape from pale tones to gold accents',
    description: 'Four color layers build up the background, define the figure, and add the final gold accents.',
  },
  {
    image: 'assembling-the-book',
    title: 'Assembling the book',
    alt: 'Cork cover panels, printed pages, a ruler, and a knife on a cutting mat',
    description: 'Leon sewed the printed pages into signatures, then attached them to the covers with folded end sheets.',
  },
  {
    image: 'the-woodblock-inserts',
    title: 'The woodblock inserts.',
    alt: 'A loose print of the church set into an open book below a finished cover',
    description: 'Leon secured the two woodblock prints to the book pages with a dab of rice paste at each upper corner.',
  },
]

function PortoGallery({ entries, isProcess = false }: { entries: GalleryEntry[]; isProcess?: boolean }) {
  const group = isProcess ? 'Esbocos do Porto process' : 'Esbocos do Porto illustrations'
  const sizes = isProcess
    ? '(max-width: 540px) calc((100vw - 96px) / 2), (max-width: 840px) calc((100vw - 110px) / 3), 160px'
    : '(max-width: 540px) calc((100vw - 96px) / 2), (max-width: 840px) calc((100vw - 110px) / 3), 240px'

  return (
    <ul className={isProcess ? `${styles.gallery} ${styles.process}` : styles.gallery}>
      {entries.map(({ image, ...entry }) => {
        const src = `/images/porto-book/${image}.webp`

        return (
          <li key={image}>
            <ItemPreview group={group} src={src} {...entry} className={styles.preview}>
              <span className={styles.image}>
                <Image src={src} alt="" fill sizes={sizes} />
              </span>
              <span className={styles.caption}>{entry.title}</span>
            </ItemPreview>
          </li>
        )
      })}
    </ul>
  )
}

export default function PortoIllustrations() {
  return (
    <div className={styles.book}>
      <h2 className={styles.title}>Esbocos do Porto</h2>
      <p className={styles.intro}>
        Leon Loughridge hand printed his Porto sketches as fourteen serigraphs and two woodblocks. The hand-bound hardcover opens flat and measures 11 × 8.5 inches. The 16-page book was printed in an edition of 24, plus one artist’s proof.
      </p>
      <h3 className={styles.heading}>The Illustrations</h3>
      <PortoGallery entries={illustrations} />
      <h3 className={styles.heading}>Creating the Book</h3>
      <PortoGallery entries={process} isProcess />
    </div>
  )
}
