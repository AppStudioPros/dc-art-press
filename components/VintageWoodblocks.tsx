import Image from 'next/image'
import { useId } from 'react'
import styles from './VintageWoodblocks.module.css'

const collections = [
  {
    title: 'The Sterling Project',
    description: 'Woodblock prints depicting Colorado history from a 1930s WPA arts project.',
    href: 'https://www.dcartpress.com/sterliingproject',
    image: '/images/collections/sterling-project.jpg',
  },
  {
    title: 'Japanese Woodblocks',
    description: 'Historic Japanese woodblock prints collected by Leon Loughridge.',
    href: 'https://www.dcartpress.com/collections',
    image: '/images/collections/japanese-woodblocks.jpg',
  },
]

export default function VintageWoodblocks() {
  const id = useId()

  return (
    <ul className={styles.grid}>
      {collections.map(({ title, description, href, image }, index) => {
        const titleId = `${id}-${index}-title`
        const descriptionId = `${id}-${index}-description`

        return (
          <li key={href}>
            <a className={styles.card} href={href} aria-labelledby={titleId} aria-describedby={descriptionId}>
              <Image
                alt=""
                className={styles.image}
                src={image}
                width={5100}
                height={5100}
                sizes="(max-width: 640px) calc(100vw - 4rem), (max-width: 950px) calc(50vw - 3rem), 428px"
              />
              <div className={styles.content}>
                <h2 id={titleId} className={styles.title}>{title}</h2>
                <p id={descriptionId}>{description}</p>
                <span className={styles.action}>View gallery <span aria-hidden="true">→</span></span>
              </div>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
