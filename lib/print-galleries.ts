import type { Artwork } from '@/components/GalleryGrid'

export type GalleryPrint = Artwork & { handle: string }

function print(handle: string, title: string, details: string, description?: string): GalleryPrint {
  return { handle, title, details, description, src: `/images/galleries/${handle}.webp` }
}

export const serigraphGallery: GalleryPrint[] = [
  print('pueblo-bonito-c900', 'Pueblo Bonito c900', 'Serigraph · 10 × 40 in.', 'Exhibited in NM ReImagined.'),
  print('serigraph-gorge-songs-gorge-sentinel', 'Gorge Sentinel', 'Serigraph · 8 × 21.5 in.', 'Foldout print from Gorge Songs, Folio Six.'),
  print('serigraph-gorge-songs-sullen-river-gorge', 'Sullen River Gorge', 'Serigraph · 8 × 10.5 in.', 'From Gorge Songs, Folio Seven.'),
  ...['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'].map(number => print(
    `serigraph-gorge-songs-folio-${number.toLowerCase()}-cover`,
    `Gorge Songs, Folio ${number} Cover`,
    'Serigraph · 8.5 × 11 in.',
  )),
]

export const sacredGroundGallery: GalleryPrint[] = [
  { handle: 'woodblock-2023-verde-trail', title: 'Verde Trail', details: 'Mokuhanga · Gorge Suite · 12 × 9 in.' },
  print('abo-mission-watercolor', 'Abo Mission', 'Watercolor · 16 × 11 in.'),
  print('canyon-evening-water-based-painting', 'Canyon Evening', 'Water-based paint on paper · 22 × 14 in.'),
]

export const otherWoodblockGallery: GalleryPrint[] = [
  { handle: 'woodblock-undated-warm-evening-9x6', title: 'Warm Evening', src: '/images/woodblocks/warm-evening-9x6.jpg', details: 'Woodblock · 9 × 6 in.' },
  print('woodblock-gorge-songs-thief-of-time', 'Thief Of Time', 'Walnut oil-based ink · 9 × 7 in.', 'From Gorge Songs, Folio Five.'),
  print('woodblock-gorge-songs-cebolla-mesa', 'Cebolla Mesa', 'Walnut oil-based ink · 7 × 4 in.', 'Frontispiece from Gorge Songs, Folio Six.'),
  print('woodblock-gorge-songs-an-airy-silence', 'An Airy Silence', 'Mokuhanga · 11 × 8.5 in.', 'From Gorge Songs, Folio Six.'),
  print('woodblock-gorge-songs-canyon-storm', 'Canyon Storm', 'Walnut oil-based ink · 7 × 4 in.', 'Frontispiece from Gorge Songs, Folio Seven.'),
  print('woodblock-gorge-songs-forgotten-winter', 'Forgotten Winter', 'Walnut oil-based ink · 8 × 10 in.', 'From Gorge Songs, Folio Seven.'),
]
