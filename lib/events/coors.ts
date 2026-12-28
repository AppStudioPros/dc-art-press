import { emptyEvent, emptyImage, emptyItem, type ArtEvent } from './model'

export const coorsSlug = 'coors-western-art-exhibit'
const artwork = [
  ['Gorge Nightfall', 'gorge-nocturne'],
  ['Mule Deer', 'mule-deer'],
  ['Steeple Repair', 'steeple-repair'],
  ['Ranchos Sunset', 'ranchos-sunset'],
].map(([title, file]) => ({
  ...emptyImage(), src: '/images/exhibits/' + file + '.webp', alt: title + ' by Leon Loughridge', caption: title, credit: 'Leon Loughridge',
}))

export const coors: ArtEvent = {
  ...emptyEvent(),
  title: 'Coors Western Art Exhibit',
  summary: 'Artwork and a print demonstration by Leon Loughridge',
  searchDescription: 'See Leon Loughridge’s work at the 2027 Coors Western Art Exhibit. Find dates for the Blue Jean Preview, Red Carpet Reception, and print demonstration.',
  start: '2027-01-08', end: '2027-01-24',
  cover: { ...artwork[0] }, gallery: artwork,
  schedule: [
    { ...emptyItem(), label: 'Blue Jean Preview', start: '2027-01-06' },
    { ...emptyItem(), label: 'Red Carpet Reception', start: '2027-01-07' },
    { ...emptyItem(), label: 'Print demonstration during the symposium', start: '2027-01-07', startTime: '10:00', endTime: '13:00' },
    { ...emptyItem(), label: 'Exhibit open', start: '2027-01-08', end: '2027-01-24' },
  ],
}
