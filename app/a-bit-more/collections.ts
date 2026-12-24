import { japaneseWorks, sterlingWorks } from '@/lib/vintage-woodblocks'
import { otherWoodblockGallery } from '@/lib/print-galleries'
import type { Artwork } from '@/components/GalleryGrid'

const sketchbook: Artwork[] = [
  { title: 'A Japanese Sketchbook', src: '/images/galleries/a-japanese-sketchbook.webp', details: 'Hanawa Yoshimasa · 1918' },
  { title: 'Page 2', src: '/images/galleries/sketchbook-2.webp', description: "Climbing Mt Hakusan in Kaga, sketching the scenery at the foot of the mountain." },
  { title: 'Page 3', src: '/images/galleries/sketchbook-3.webp', description: "The top of White Mountain" },
  { title: 'Page 4', src: '/images/galleries/sketchbook-4.webp', description: "The mountain village of Kaba is bustling/noisy." },
  { title: 'Page 5', src: '/images/galleries/sketchbook-5.webp', description: "The foot of Mt Hakusan, two rooms in Shirakawa Village" },
  { title: 'Page 6', src: '/images/galleries/sketchbook-6.webp', description: "The Baishan foothills" },
  { title: 'Page 7', src: '/images/galleries/sketchbook-7.webp', description: "stream at the foot of the mountain (upstream)" },
  { title: 'Page 8', src: '/images/galleries/sketchbook-8.webp', description: "Season of lush growth" },
  { title: 'Page 9', src: '/images/galleries/sketchbook-9.webp' },
  { title: 'Page 10', src: '/images/galleries/sketchbook-10.webp' },
  { title: 'Page 11', src: '/images/galleries/sketchbook-11.webp', description: "Baishan foothills, suspension bridge" },
  { title: 'Page 12', src: '/images/galleries/sketchbook-12.webp', description: "Baishan foothills" },
  { title: 'Page 13', src: '/images/galleries/sketchbook-13.webp', description: "Foothills of Mt Hakusan, Hakusan Village, two lodges" },
  { title: 'Page 14', src: '/images/galleries/sketchbook-14.webp', description: "At the foot of Mt Hakusan, Kento's old cedar." },
  { title: 'Page 15', src: '/images/galleries/sketchbook-15.webp', description: "Hakusanroku foothills, suspension bridge." },
  { title: 'Page 16', src: '/images/galleries/sketchbook-16.webp', description: "Hakusan, cherry blossom viewing." },
]

export const printCollections = [
  {
    handle: 'pawel-kontny-drawings',
    title: 'Pawel Kontny Drawings', desc: 'A collection of drawings by Pawel Kontny.',
    img: '/images/book-previews/pawel-kontny-drawings.webp', alt: 'Ink sketch by Pawel Kontny',
  },
  {
    handle: 'kondo-chihiro',
    title: 'Kondo Chihiro', desc: 'Prints and works by Kondo Chihiro.',
    img: '/images/collections/kondo-chihiro.jpg', alt: 'Kondo Chihiro figure sketch with a red seal',
  },
  {
    handle: '20th-century-prints-drawings',
    title: '20th Century Prints & Drawings', desc: 'Collected prints and drawings from the 20th century.',
    img: '/images/books/rdavey.jpg', alt: 'Randall Davey etching of jockeys on racehorses',
  },
] as const

export const galleries = [
  {
    handle: 'woodblocks', artwork: otherWoodblockGallery,
    title: 'Woodblocks', desc: 'Warm Evening and five woodblock illustrations from Gorge Songs.',
    img: '/images/woodblocks/warm-evening-9x6.jpg', alt: 'Warm Evening, a woodblock by Leon Loughridge',
  },
  {
    handle: 'watercolors',
    title: 'Watercolors', desc: 'Paintings and studies from the mountains, valleys and studios of the Southwest.',
    img: '/images/galleries/frozen-butte.webp', alt: 'Frozen Butte, a watercolor by Leon Loughridge',
  },
  {
    handle: 'commissions',
    title: 'Commissions', desc: 'Maps, paintings, prints and hand-bound books made for clients.',
    img: '/images/project-previews/commission-fishing-map.webp', alt: 'Watercolor study for the Eagle Rock Ranch fishing map',
  },
  {
    handle: 'a-japanese-sketchbook', artwork: sketchbook,
    title: 'A Japanese Sketchbook', desc: 'Hanawa Yoshimasa painted these pages on thin washi paper during a three-day ascent of Mount Hakusan in 1918.',
    img: '/images/books/js-book.jpg', alt: 'Japanese sketchbook cover with brush lettering and a mountain illustration',
  },
  {
    handle: 'the-sterling-project', artwork: sterlingWorks,
    title: 'The Sterling Project', desc: 'Prints from The Sterling Project series.',
    introduction: 'In 1936, Colorado artists began a two-year WPA project depicting the state’s history in woodblock prints. These 13 prints from Leon and Joan Loughridge’s collection measure 12½ × 17½ inches. The project folder is the last item in the gallery.',
    img: '/images/collections/sterling-project.jpg', alt: 'Woodblock print from The Sterling Project series',
  },
  {
    handle: 'japanese-woodblocks', artwork: japaneseWorks,
    title: 'Japanese Woodblocks (1820–1960)', desc: 'Vintage Japanese woodblock prints from the collection.',
    introduction: 'In these prints from Leon Loughridge’s collection, the artist designed the image, the engraver carved the blocks, and the printer brought the colors together on paper.',
    img: '/images/collections/hirosada.jpg', alt: 'Woodblock portrait of a kabuki actor in a red collar by Utagawa Hirosada',
  },
] as const
