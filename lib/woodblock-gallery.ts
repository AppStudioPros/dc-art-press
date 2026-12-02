export type ArchivePrint = {
  title: string
  src?: string
  imageAlt?: string
  year?: number
  dimensions?: string
  editionSize?: number
  selected?: boolean
  series?: string
  technique?: string
  note?: string
}

export const localArchive: ArchivePrint[] = [
  { title: 'Warm Evening', dimensions: '9 × 6', src: '/images/woodblocks/warm-evening-9x6.jpg', selected: true },
  // ── 2023 ──────────────────────────────────────────────────────────────
  { title: "Viejo San Acacio", year: 2023, src: "/images/woodblocks/archive/2023/viejo-san-acacio.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  { title: "Rio Grande Gorge Track", year: 2023, src: "/images/woodblocks/archive/2023/rio-grande-gorge-track.webp", dimensions: "11.5 × 18.5 in.", technique: "Moku Hanga" },
  { title: "Gorge Nocturne", year: 2023, src: "/images/woodblocks/archive/2023/gorge-nocturne.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  { title: "Snowy Plateau", year: 2023, src: "/images/woodblocks/archive/2023/snowy-plateau.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  { title: "Old Rio Pueblo Road", year: 2023, src: "/images/woodblocks/archive/2023/old-rio-pueblo-road.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  { title: "March Dance", year: 2023, src: "/images/woodblocks/archive/2023/march-dance.webp", dimensions: "14.75 × 20 in.", technique: "Moku Hanga" },
  { title: "Quarai Mission", year: 2023, src: "/images/woodblocks/archive/2023/quarai-mission.webp", dimensions: "9 × 12 in.", technique: "Moku Hanga" },
  { title: "Fields Of Gold", year: 2023, src: "/images/woodblocks/archive/2023/fields-of-gold.webp", dimensions: "9 × 6 in.", technique: "Moku Hanga" },
  { title: "Spirits Of Abo", year: 2023, src: "/images/woodblocks/archive/2023/spirits-of-abo.webp", dimensions: "18 × 12 in.", technique: "Moku Hanga" },
  { title: "Idle Clouds", year: 2023, src: "/images/woodblocks/archive/2023/idle-clouds.webp", dimensions: "10.5 × 4.5 in.", technique: "Moku Hanga" },
  { title: "Snow Angel", year: 2023, src: "/images/woodblocks/archive/2023/snow-angel.webp", dimensions: "9.5 × 5.5 in.", technique: "Moku Hanga" },
  { title: "Sunrise, Broadmoor Motif", year: 2023, src: "/images/woodblocks/archive/2023/sunrise-broadmoor-motif.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  { title: "Moon Rise, Broadmoor Motif", year: 2023, src: "/images/woodblocks/archive/2023/moon-rise-broadmoor-motif.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  // ── 2022 ──────────────────────────────────────────────────────────────
  { title: "Afternoon Thunderheads", year: 2022, src: "/images/woodblocks/archive/2022/afternoon-thunderheads.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga", note: "Original listing: Broadmoor Gallery Only." },
  { title: "Evening Enchantment", year: 2022, src: "/images/woodblocks/archive/2022/evening-enchantment.webp", dimensions: "10.5 × 4.5 in.", technique: "Moku Hanga", note: "Original listing: Oh Be Joyful Gallery. Printed on handmade Japanese paper from 1900. Exhibited at the Coors Western Art Show." },
  { title: "Frosty Moon", year: 2022, src: "/images/woodblocks/archive/2022/frosty-moon.webp", dimensions: "10.5 × 4.5 in.", technique: "Moku Hanga", note: "Original listing: Oh Be Joyful Gallery. Exhibited at the Coors Western Art Show." },
  { title: "November Tapestry", year: 2022, src: "/images/woodblocks/archive/2022/november-tapestry.webp", dimensions: "4 × 9 in.", technique: "Moku Hanga", note: "Original listing: DCArtPress Bookstore." },
  { title: "March Ascent", year: 2022, src: "/images/woodblocks/archive/2022/march-ascent.webp", dimensions: "16 × 7 in.", technique: "Moku Hanga", note: "Sold out at the Coors Western Art Show." },
  { title: "Frosty Streamers", year: 2022, src: "/images/woodblocks/archive/2022/frosty-streamers.webp", dimensions: "10.5 × 4.5 in.", technique: "Moku Hanga", note: "Original listing: Oh Be Joyful Gallery. Printed on handmade Japanese paper from 1900. Exhibited at the Coors Western Art Show." },
  { title: "Viejo San Acacio", year: 2022, src: "/images/woodblocks/archive/2022/viejo-san-acacio.webp", dimensions: "9 × 12 in.", technique: "Moku Hanga", series: "Sacred Ground", note: "Listed for the June 30, 2023 Sacred Ground exhibition at Gerald Peters Gallery." },
  { title: "Moon Crossing", year: 2022, src: "/images/woodblocks/archive/2022/moon-crossing.webp", dimensions: "18 × 12 in.", technique: "Moku Hanga", note: "Original listing: Breckenridge Gallery." },
  // ── 2021 ──────────────────────────────────────────────────────────────
  { title: "Sunset Chapel", year: 2021, src: "/images/woodblocks/archive/2021/sunset-chapel.webp", dimensions: "7.5 × 7.5 in.", technique: "Moku Hanga", selected: true },
  { title: "San Geronimo", year: 2021, src: "/images/woodblocks/archive/2021/san-geronimo.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  { title: "Old Man Coyote", year: 2021, src: "/images/woodblocks/archive/2021/old-man-coyote.webp", dimensions: "8 × 5 in.", technique: "Moku Hanga", series: "Chaco Sojourn" },
  { title: "La Sauses", year: 2021, src: "/images/woodblocks/archive/2021/la-sauses.webp", dimensions: "7.5 × 7.5 in.", technique: "Moku Hanga" },
  { title: "Forlorn Souls Study", year: 2021, src: "/images/woodblocks/archive/2021/forlorn-souls-study.webp", dimensions: "10.5 × 4.5 in.", technique: "Moku Hanga" },
  { title: "Chaco Flight", year: 2021, src: "/images/woodblocks/archive/2021/chaco-flight.webp", dimensions: "4 × 10 in.", technique: "Moku Hanga", series: "Chaco Sojourn" },
  { title: "Bishop's Chapel", year: 2021, src: "/images/woodblocks/archive/2021/bishops-chapel.webp", dimensions: "20 × 20 in.", technique: "Moku Hanga", note: "Created for and installed at the Bishop’s Lodge Casitas." },
  { title: "Ascension Study", year: 2021, src: "/images/woodblocks/archive/2021/ascension-study.webp", dimensions: "10.5 × 4.5 in.", technique: "Moku Hanga" },
  { title: "Ascension", year: 2021, src: "/images/woodblocks/archive/2021/ascension.webp", dimensions: "11 × 11 in.", technique: "Moku Hanga" },
  { title: "Afternoon Chapel", year: 2021, src: "/images/woodblocks/archive/2021/afternoon-chapel.webp", dimensions: "7.5 × 7.5 in.", technique: "Moku Hanga" },
  // ── 2020 ──────────────────────────────────────────────────────────────
  { title: "Aspen Mtn McLains Flat", year: 2020, src: "/images/woodblocks/archive/2020/aspen-mtn-mclains-flat.webp", dimensions: "7.5 × 7.5 in.", technique: "Moku Hanga" },
  { title: "Morning Float", year: 2020, src: "/images/woodblocks/archive/2020/morning-float.webp", dimensions: "7 × 10 in.", technique: "Moku Hanga" },
  { title: "Flurries At The Broadmoor", year: 2020, src: "/images/woodblocks/archive/2020/flurries-at-the-broadmoor.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  { title: "Emile", year: 2020, src: "/images/woodblocks/archive/2020/emile.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga" },
  { title: "Evening Iris", year: 2020, src: "/images/woodblocks/archive/2020/evening-iris.webp", dimensions: "7 × 5 in.", technique: "Moku Hanga", note: "Printed on handmade Japanese paper from 1900." },
  { title: "Summer Lily", year: 2020, src: "/images/woodblocks/archive/2020/summer-lily.webp", dimensions: "8 × 5 in.", technique: "Moku Hanga", note: "Printed on handmade Japanese paper from 1900." },
  { title: "Sunny Iris", year: 2020, src: "/images/woodblocks/archive/2020/sunny-iris.webp", dimensions: "7 × 5 in.", technique: "Moku Hanga", note: "Printed on handmade Japanese paper from 1900." },
  // ── 2019 ──────────────────────────────────────────────────────────────
  { title: "Pecos Mission 1780", year: 2019, src: "/images/woodblocks/archive/2019/pecos-mission-1780.webp", dimensions: "6.25 × 16.25 in.", technique: "Moku Hanga", series: "Reimagining New Mexico", note: "Printed on handmade Japanese paper from 1910. Exhibited at Gerald Peters Gallery in Santa Fe, New Mexico." },
  { title: "Chaco Canyon Sunrise", year: 2019, src: "/images/woodblocks/archive/2019/chaco-canyon-sunrise.webp", dimensions: "6.5 × 16.5 in.", technique: "Moku Hanga", series: "Reimagining New Mexico", note: "Printed on handmade Japanese paper from 1900. Exhibited at Gerald Peters Gallery in Santa Fe, New Mexico." },
  { title: "Passing Time", year: 2019, src: "/images/woodblocks/archive/2019/passing-time.webp", dimensions: "14 × 11 in.", technique: "Moku Hanga", note: "Shown at the 2020 Coors Western Art Show." },
  { title: "Lodgepole Sunset", year: 2019, src: "/images/woodblocks/archive/2019/lodgepole-sunset.webp", dimensions: "10.5 × 4.5 in.", technique: "Moku Hanga", note: "Printed on Shiramine paper." },
  { title: "Pecos Reconstruction 1694", year: 2019, src: "/images/woodblocks/archive/2019/pecos-reconstruction-1694.webp", dimensions: "12 × 9 in.", technique: "Moku Hanga", series: "Reimagining New Mexico", note: "Printed on handmade Japanese paper from 1900. Exhibited at Gerald Peters Gallery in Santa Fe, New Mexico." },
  { title: "Lower Cliff House", year: 2019, src: "/images/woodblocks/archive/2019/lower-cliff-house.webp", dimensions: "10.5 × 4.5 in.", technique: "Moku Hanga", series: "Reimagining New Mexico", note: "Exhibited at Gerald Peters Gallery in Santa Fe, New Mexico." },
  { title: "Frijoles Canyon", year: 2019, src: "/images/woodblocks/archive/2019/frijoles-canyon.webp", dimensions: "16 × 7 in.", technique: "Moku Hanga", series: "Reimagining New Mexico", note: "Exhibited at Gerald Peters Gallery in Santa Fe, New Mexico." },
  { title: "Cicuye Morning", year: 2019, src: "/images/woodblocks/archive/2019/cicuye-morning.webp", dimensions: "16 × 20 in.", technique: "Moku Hanga", series: "Reimagining New Mexico", note: "Exhibited at Gerald Peters Gallery in Santa Fe, New Mexico." },
  // ── 2018 ──────────────────────────────────────────────────────────────
  { title: "Wet Mtn Hay", year: 2018, src: "/images/woodblocks/archive/2018/wet-mtn-hay.webp", dimensions: "16 × 7 in.", technique: "Moku Hanga" },
  { title: "Moon Gorge", year: 2018, src: "/images/woodblocks/archive/2018/moon-gorge.webp", dimensions: "14 × 6 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Moon Crossing", year: 2018, src: "/images/woodblocks/archive/2018/moon-crossing.webp", dimensions: "6.5 × 4 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Middle of the Earth", year: 2018, src: "/images/woodblocks/archive/2018/middle-of-the-earth.webp", dimensions: "11 × 8.5 in.", technique: "Moku Hanga", series: "Gorge Songs" },
  { title: "Humpbacked Hills", year: 2018, src: "/images/woodblocks/archive/2018/humpbacked-hills.webp", dimensions: "8.5 × 11 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Sunset", year: 2018, src: "/images/woodblocks/archive/2018/sunset.webp", dimensions: "8.5 × 11 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Cliffs Edge", year: 2018, src: "/images/woodblocks/archive/2018/cliffs-edge.webp", dimensions: "14 × 11 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Cedar Smoke", year: 2018, src: "/images/woodblocks/archive/2018/cedar-smoke.webp", dimensions: "7 × 9 in.", technique: "Moku Hanga", series: "Gorge Songs" },
  { title: "Butte Sunset", year: 2018, src: "/images/woodblocks/archive/2018/butte-sunset.webp", dimensions: "16 × 7 in.", technique: "Moku Hanga", note: "Shown at the 2019 Coors Western Art Exhibit." },
  { title: "Morning Walk, Brooklyn Bridge", year: 2018, src: "/images/woodblocks/archive/2018/morning-walk-brooklyn-bridge.webp", dimensions: "16 × 7 in.", technique: "Moku Hanga", note: "Shown at the American Masters exhibition at the Salmagundi Club in New York City." },
  { title: "Bear Clouds", year: 2018, src: "/images/woodblocks/archive/2018/bear-clouds.webp", dimensions: "7 × 4 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  // ── 2017 ──────────────────────────────────────────────────────────────
  { title: "Wild Rivers", year: 2017, src: "/images/woodblocks/archive/2017/wild-rivers.webp", dimensions: "9 × 7 in.", technique: "Walnut oil-based ink", series: "Gorge Songs", note: "Featured print in Folio One." },
  { title: "White Waters", year: 2017, src: "/images/woodblocks/archive/2017/white-waters.webp", dimensions: "7 × 9 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Mono tone", year: 2017, src: "/images/woodblocks/archive/2017/mono-tone.webp", dimensions: "7 × 12 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Gorge Trail", year: 2017, src: "/images/woodblocks/archive/2017/gorge-trail.webp", dimensions: "17 × 11 in.", technique: "Moku Hanga", series: "Gorge Songs", note: "Featured print in Folio Two." },
  { title: "Gorge Song", year: 2017, src: "/images/woodblocks/archive/2017/gorge-song.webp", dimensions: "8.5 × 21 in.", technique: "Moku Hanga", series: "Gorge Songs" },
  { title: "Fractured Gorge", year: 2017, src: "/images/woodblocks/archive/2017/fractured-gorge.webp", dimensions: "9 × 7 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Whispers of White Water", year: 2017, src: "/images/woodblocks/archive/2017/whispers-of-white-water.webp", dimensions: "7.75 × 11.75 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Hawk Circles", year: 2017, src: "/images/woodblocks/archive/2017/hawk-circles.webp", dimensions: "6 × 7 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Book Of Origins", year: 2017, src: "/images/woodblocks/archive/2017/book-of-origins.webp", dimensions: "7 × 10 in.", technique: "Walnut oil-based ink", series: "Gorge Songs" },
  { title: "Wild Horses Below Mt Blanca", year: 2017, src: "/images/woodblocks/archive/2017/wild-horses-below-mt-blanca.webp", dimensions: "7.5 × 8 in.", technique: "Moku Hanga", note: "Shown at the 2018 Coors Western Art Exhibit." },
  { title: "Moon Over Gorge", year: 2017, src: "/images/woodblocks/archive/2017/moon-over-gorge.webp", dimensions: "16 × 7 in.", technique: "Moku Hanga", series: "Gorge Songs" },
  { title: "Above Bear Lake", year: 2017, src: "/images/woodblocks/archive/2017/above-bear-lake.webp", dimensions: "22 × 14 in.", technique: "Moku Hanga" },
  // ── 2016 ──────────────────────────────────────────────────────────────
  { title: 'Senora de la Paz', src: '/images/woodblocks/archive/2016/senora-de-la-paz.webp', year: 2016, dimensions: '6 × 6 in.', editionSize: 36 },
  { title: 'Last Spruce', src: '/images/woodblocks/archive/2016/last-spruce.webp', year: 2016, dimensions: '16 × 7 in.', editionSize: 21 },
  { title: 'Winters Hay', src: '/images/woodblocks/archive/2016/winters-hay.webp', year: 2016, dimensions: '9 × 12 in.', editionSize: 18 },
  { title: 'Peak Study', src: '/images/woodblocks/archive/2016/peak-study.webp', year: 2016, dimensions: '10 × 8 in.', editionSize: 15 },
  { title: 'Peak Nocturne', src: '/images/woodblocks/archive/2016/peak-nocturne.webp', year: 2016, dimensions: '10 × 8 in.', editionSize: 8 },
  { title: 'Golden Sentinels', src: '/images/woodblocks/archive/2016/golden-sentinels.webp', year: 2016, dimensions: '18 × 12 in.', editionSize: 14 },
  { title: 'Barn Study', src: '/images/woodblocks/archive/2016/barn-study.webp', year: 2016, dimensions: '8 × 10 in.', editionSize: 14 },
  { title: 'Aspen Stand', src: '/images/woodblocks/archive/2016/aspen-stand.webp', year: 2016, dimensions: '12 × 9 in.', editionSize: 26 },
  { title: 'Aglow', src: '/images/woodblocks/archive/2016/aglow.webp', year: 2016, dimensions: '14 × 11 in.', editionSize: 16 },
  // ── 2015 ──────────────────────────────────────────────────────────────
  { title: 'Shady Vista', src: '/images/woodblocks/archive/2015/shady-vista.webp', year: 2015, dimensions: '6.5 × 16.5' },
  { title: 'San Xavier Interior', src: '/images/woodblocks/archive/2015/san-xavier-interior.webp', year: 2015, dimensions: '8 × 5' },
  { title: 'San Xavier Mission', src: '/images/woodblocks/archive/2015/san-xavier-mission.webp', year: 2015, dimensions: '5.5 × 8.5' },
  { title: 'Rider Companion', src: '/images/woodblocks/archive/2015/rider-companion.webp', year: 2015, dimensions: '8 × 6' },
  { title: 'Mountain Cathedral', src: '/images/woodblocks/archive/2015/mountain-cathedral.webp', year: 2015, dimensions: '10.5 × 4.5' },
  { title: 'Gnarled Aspen', src: '/images/woodblocks/archive/2015/gnarled-aspen.webp', year: 2015, dimensions: '10.5 × 4.5' },
  { title: 'Gore Range Sunrise', src: '/images/woodblocks/archive/2015/gore-range-sunrise.webp', year: 2015, dimensions: '18 × 12' },
  { title: 'Morning Reflections', src: '/images/woodblocks/archive/2015/morning-reflections.webp', year: 2015, dimensions: '18 × 12' },
  { title: 'Haybarn', src: '/images/woodblocks/archive/2015/haybarn.webp', year: 2015, dimensions: '18 × 12' },
  { title: 'Colorado Bridge', src: '/images/woodblocks/archive/2015/colorado-bridge.webp', year: 2015, dimensions: '10.5 × 4.5' },
  { title: 'Gilded Adobe At Trampas', src: '/images/woodblocks/archive/2015/gilded-adobe-at-trampas.webp', year: 2015, dimensions: '14 × 11' },
  { title: 'Ten Mile Range', src: '/images/woodblocks/archive/2015/ten-mile-range.webp', year: 2015, dimensions: '10.5 × 4.5' },
  { title: 'Arroyo Seco Dusk', src: '/images/woodblocks/archive/2015/arroyo-seco-dusk.webp', year: 2015, dimensions: '6.5 × 16.5' },
  { title: 'Below Sopris', src: '/images/woodblocks/archive/2015/below-sopris.webp', year: 2015, dimensions: '9 × 7' },
  { title: 'Aspen Glow', src: '/images/woodblocks/archive/2015/aspen-glow.webp', year: 2015, dimensions: '10.5 × 4.5' },
  { title: 'Arroyo Seco Arch', src: '/images/woodblocks/archive/2015/arroyo-seco-arch.webp', year: 2015, dimensions: '16 × 7' },
]


export type StudioEdition = {
  title: string
  dims: string
  edition: string
  year?: number
  price: number | null
  status: 'Available' | 'Out of Stock' | 'Availability to confirm'
  img?: string
  imageAlt?: string
  description?: string
}

export const localStudioEditions: StudioEdition[] = [
  { title: 'Fresh Snow', dims: '9 x 6', edition: 'Ed. 15', price: null, status: 'Out of Stock', img: '/images/woodblocks/72263d_31b1a245.jpg' },
  { title: "Couse's Easel", dims: '8 x 8', edition: 'Ed. 19', price: 200, status: 'Available', img: '/images/woodblocks/72263d_8e036ae3.jpg' },
  { title: 'Sunlit Rim', dims: '12 x 9', edition: 'Ed. 19', price: null, status: 'Out of Stock', img: '/images/woodblocks/72263d_9632a751.jpg' },
  { title: 'Stormy Gorge', dims: '6 x 9', edition: 'Ed. 19', price: 60, status: 'Available', img: '/images/woodblocks/72263d_3623055e.jpg' },
]
