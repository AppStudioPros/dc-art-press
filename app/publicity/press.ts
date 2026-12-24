type PressImage = {
  src: string
  width: number
  height: number
}

type PressEntry = {
  slug: string
  title: string
  publication: string
  date: string
  description?: string
  preview: string
  cover: PressImage
  scans: readonly PressImage[]
  pdf?: string
}

export const press: readonly PressEntry[] = [
  {
    slug: "the-magic-of-mokuhanga",
    title: "The Magic of Mokuhanga",
    publication: "Art of the West",
    date: "November 2026",
    description: "Feature article on mokuhanga, the Japanese technique of printing with water-based inks.",
    preview: "/images/press-previews/aotw-2026.webp",
    cover: { src: "/images/press-previews/aotw-2026.webp", width: 950, height: 1400 },
    scans: [
      { src: "/images/press-scans/the-magic-of-mokuhanga-page-1.webp", width: 2313, height: 3287 },
      { src: "/images/press-scans/the-magic-of-mokuhanga-page-2.webp", width: 1149, height: 1654 },
      { src: "/images/press-scans/the-magic-of-mokuhanga-page-3.webp", width: 1598, height: 2233 },
      { src: "/images/press-scans/the-magic-of-mokuhanga-page-4.webp", width: 1593, height: 2200 },
      { src: "/images/press-scans/the-magic-of-mokuhanga-page-5.webp", width: 1533, height: 2200 },
    ],
  },
  {
    slug: "from-brush-to-block",
    title: "From Brush to Block",
    publication: "Steamboat Magazine",
    date: "August 2025",
    description: "A two-page article about Leon Loughridge’s process and his exhibition at the Steamboat Art Museum.",
    preview: "/images/press-previews/steamboat-2025.webp",
    cover: { src: "/images/press-previews/steamboat-2025.webp", width: 1400, height: 1339 },
    scans: [
      { src: "/images/press-scans/from-brush-to-block-page-1.webp", width: 2100, height: 2907 },
      { src: "/images/press-scans/from-brush-to-block-page-2.webp", width: 2100, height: 2957 },
    ],
  },
  {
    slug: "eagle-rock-ranch-map",
    title: "Eagle Rock Ranch Map",
    publication: "The Flume",
    date: "August 2025",
    description: "An article in the Fairplay newspaper about the Eagle Rock Ranch fishing map.",
    preview: "/images/press-previews/flume-2025.webp",
    cover: { src: "/images/press-previews/flume-2025.webp", width: 1137, height: 768 },
    scans: [
      { src: "/images/press-scans/eagle-rock-ranch-map-page-1.webp", width: 2550, height: 3300 },
      { src: "/images/press-scans/eagle-rock-ranch-map-page-2.webp", width: 2550, height: 3300 },
    ],
  },
  {
    slug: "art-as-devotion",
    title: "Art As Devotion",
    publication: "Fine Art Connoisseur",
    date: "July / August 2023",
    description: "A review of the new woodblocks shown at Gerald Peters Gallery in Santa Fe, New Mexico, from June 30 through September 2, 2023.",
    preview: "/images/press-previews/fac-2023.webp",
    cover: { src: "/images/press-previews/fac-2023.webp", width: 1183, height: 1400 },
    scans: [
      { src: "/images/press-scans/art-as-devotion-page-1.webp", width: 2450, height: 1490 },
    ],
  },
  {
    slug: "spontaneous-creation",
    title: "Spontaneous Creation",
    publication: "Western Art Collector",
    date: "June 2023",
    description: "A review of the Sacred Ground exhibit, which opened June 30, 2023, at Gerald Peters Gallery in Santa Fe, New Mexico.",
    preview: "/images/press-previews/wac-jun-2023.webp",
    cover: { src: "/images/press-previews/wac-jun-2023.webp", width: 704, height: 900 },
    scans: [
      { src: "/images/press-scans/spontaneous-creation-page-1.webp", width: 2283, height: 3130 },
    ],
    pdf: "/pdfs/SacredGround-WesternArtCollector.pdf",
  },
  {
    slug: "woodblock-paintings",
    title: "Woodblock Paintings",
    publication: "Printmaking Today",
    date: "April / May 2023",
    description: "Claire Cuccio writes about Leon Loughridge’s woodblock paintings in the April/May issue of Printmaking Today.",
    preview: "/images/press-previews/pmt-2023.webp",
    cover: { src: "/images/press-previews/pmt-2023.webp", width: 922, height: 1400 },
    scans: [
      { src: "/images/press-scans/woodblock-paintings-page-1.webp", width: 1621, height: 2199 },
    ],
  },
  {
    slug: "the-ink-and-the-grain",
    title: "The Ink and the Grain",
    publication: "International Artist",
    date: "April 2023",
    description: "An article about the Moku Hanga print process.",
    preview: "/images/press-previews/ia-2023.webp",
    cover: { src: "/images/press-previews/ia-2023.webp", width: 880, height: 1244 },
    scans: [
      { src: "/images/press-scans/the-ink-and-the-grain-page-1.webp", width: 1384, height: 1800 },
      { src: "/images/press-scans/the-ink-and-the-grain-page-2.webp", width: 1856, height: 2419 },
      { src: "/images/press-scans/the-ink-and-the-grain-page-3.webp", width: 2537, height: 3300 },
    ],
    pdf: "/pdfs/TheInkAndTheGrain.pdf",
  },
  {
    slug: "layer-upon-layer",
    title: "Layer Upon Layer",
    publication: "Western Art Collector",
    date: "September 2021",
    description: "Article in conjunction with a Gerald Peters Gallery show and the summer residency at Bishop's Lodge, Santa Fe, NM.",
    preview: "/images/press-previews/wac-sep-2021.webp",
    cover: { src: "/images/press-scans/layer-upon-layer-cover.webp", width: 2381, height: 3220 },
    scans: [],
  },
  {
    slug: "small-works-great-wonders-ad",
    title: "Small Works Great Wonders Ad",
    publication: "National Cowboy & Western Heritage Museum",
    date: "November 2021",
    description: "Small Works Great Wonders ad.",
    preview: "/images/press-previews/cowboy-2021.webp",
    cover: { src: "/images/press-scans/small-works-great-wonders-ad-cover.webp", width: 2324, height: 3196 },
    scans: [],
  },
  {
    slug: "a-life-in-art",
    title: "A Life In Art",
    publication: "Southwest Art",
    date: "April 2012",
    preview: "/images/press-previews/swa-2012.webp",
    cover: { src: "/images/press-scans/a-life-in-art-cover.webp", width: 1698, height: 2169 },
    scans: [],
  },
  {
    slug: "colors-of-autumn",
    title: "Colors Of Autumn",
    publication: "Western Art Collector",
    date: "August 2010",
    preview: "/images/press-previews/wac-2010.webp",
    cover: { src: "/images/press-previews/wac-2010.webp", width: 308, height: 384 },
    scans: [],
  },
]
