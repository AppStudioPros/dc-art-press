import type { PreviewEntry } from '@/components/ItemPreview'

type GalleryImage = PreviewEntry & { src: string; alt: string }

type Gallery = {
  id: string
  heading: string
  introduction?: string
  images: GalleryImage[]
}

function image(file: string, title: string, alt: string, details?: string): GalleryImage {
  return { src: `/images/project-previews/${file}.webp`, title, alt, details }
}

const inking = image('ranchos-printing-the-lift-inking', 'The Lift-Inking', 'Leon Loughridge inking the woodblock for The Lift')
const registering = image('ranchos-printing-the-lift-registering-the-paper', 'The Lift-Registering the Paper', 'Leon Loughridge aligning paper with the woodblock for The Lift')
const baren = image('ranchos-printing-the-lift-the-baren', 'The Lift-The Baren', 'Leon Loughridge applying pressure to the paper with a baren')

// Gallery titles, ordering and captions follow the live Ranchos de Taos galleries.
export const devotionGalleries: Gallery[] = [
  {
    id: 'folio-prints',
    heading: 'The Folio Prints',
    images: [
      {
        title: 'A Tradition of Devotion',
        src: '/images/galleries/a-tradition-of-devotion-folio.webp',
        alt: 'The hand-printed folio by Leon Loughridge',
        details: 'Six woodblocks and one lithograph',
      },
      image('ranchos-folio-san-francisco-de-asis', 'San Francisco de Asis', 'Woodblock print of the San Francisco de Asís Mission', 'Woodblock · 12 × 9 in.'),
      image('ranchos-folio-window-repair', 'Window Repair', 'Lithograph of window repairs at the mission', 'Lithograph · 12 × 9 in.'),
      // The McLarry Fine Art exhibition catalog lists this print as 12 × 7 inches.
      image('ranchos-folio-southwest-corner-repair', 'Southwest Corner Repair', 'Woodblock print of repairs at the southwest corner of the mission', 'Woodblock · 12 × 7 in.'),
      image('ranchos-folio-steeple-repair', 'Steeple Repair', 'Print of the mission steeple being repaired', 'Woodblock over lithograph · 12 × 9 in.'),
      image('ranchos-folio-east-wall-repair', 'East Wall Repair', 'Woodblock print of adobe repairs on the east wall of the mission', 'Woodblock · 12 × 9 in.'),
      image('ranchos-folio-the-lift', 'The Lift', 'Woodblock print of restoration work at the mission', 'Woodblock · 12 × 9 in.'),
      image('ranchos-folio-buttress-repair', 'Buttress Repair', 'Woodblock print of repairs to the mission buttress', 'Woodblock · 12 × 9 in.'),
    ],
  },
  {
    id: 'folio-process',
    heading: 'The Process',
    images: [
      image('ranchos-process-assembling-the-folio', 'Assembling the Folio', 'Leon Loughridge assembling the A Tradition of Devotion folio'),
      image('ranchos-process-assembling-the-folio-2', 'Assembling the folio', 'A second view of the folio assembly at Dry Creek Art Press'),
      { ...inking, title: 'The Lift', description: 'Applying a thin layer of ink to a small section of the block.' },
      { ...registering, title: 'The Lift', description: 'After the block is inked, the print is registered to the block using the “kento” tabs.' },
      { ...baren, title: 'The Lift', description: 'A baren, a circular disk wrapped with a bamboo leaf, applies pressure to the back of the paper.' },
    ],
  },
  {
    id: 'folio-watercolors',
    heading: 'The Watercolors',
    images: [
      {
        title: 'Steeple Repair',
        src: '/images/exhibits/steeple-repair.webp',
        alt: 'Workers repairing the steeple of the San Francisco de Asís Mission',
        details: 'Watercolor · 11.75 × 8.25 in.',
      },
      image('ranchos-watercolor-the-lift', 'The Lift', 'Watercolor study for The Lift by Leon Loughridge', 'Watercolor on Canson paper · 14 × 11 in.'),
      image('ranchos-watercolor-buttress-repair', 'Buttress Repair', 'Watercolor study of the mission buttress by Leon Loughridge', 'Watercolor · 14 × 11 in.'),
    ],
  },
  {
    id: 'large-woodblocks',
    heading: 'Large Woodblocks',
    images: [
      image('ranchos-gorge-nightfall', 'Gorge Nightfall', 'Woodblock print of the gorge at nightfall', 'Woodblock · 18 × 12 in.'),
      image('ranchos-storms-passing', 'Storms Passing', 'Woodblock print of storms passing over the mission', 'Woodblock · 18 × 12 in.'),
      image('ranchos-sunset', 'Ranchos Sunset', 'Woodblock print of the mission at sunset', 'Woodblock · 18 × 12 in.'),
    ],
  },
  {
    id: 'printing-the-woodblocks',
    heading: 'Printing The Woodblocks',
    introduction: 'Leon made the blocks and plate at Dry Creek Art Press and printed all six woodblocks and the lithograph by hand.',
    images: [
      { ...inking, description: 'Leon inks the block by hand each time he prints a color.' },
      { ...registering, description: 'Registration tabs on the block keep the paper aligned with each impression.' },
      { ...baren, description: 'A baren transfers the ink by pressing the paper against the inked block.' },
    ],
  },
  // The earlier In The Works page showed these alongside the folio plan.
  {
    id: 'project-studies',
    heading: 'Project Studies',
    images: [
      image('ranchos-process-lifting-paper', 'Lifting paper', 'A hand lifting printed paper from the press'),
      image('ranchos-watercolor-traditions', 'Traditions', 'Watercolor of workers replastering the adobe mission from scaffolding', 'Watercolor · 26 × 20 in.'),
    ],
  },
]
