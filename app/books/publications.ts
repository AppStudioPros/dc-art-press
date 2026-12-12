const originalSite = 'https://www.dcartpress.com'
const productPages = `${originalSite}/product-page`
const promoSheets = 'https://static.wixstatic.com/ugd'

type Publication = {
  title: string
  img: string
  alt: string
  description: string
  detailsUrl?: string
  bookstoreUrl?: string
}

type EditionedBook = Omit<Publication, 'img' | 'alt'> & {
  img?: string
  alt?: string
  year?: number
  price?: number
  format?: 'Woodblock print'
  status: 'Available' | '1 Available' | 'Sold Out'
  notes: string | null
  promoUrl?: string
  bookstoreLabel?: string
}

export const editionedBooks: EditionedBook[] = [
  {
    title: 'Esbocos do Porto', year: 2024, price: 160, status: 'Available', notes: null,
    img: '/images/books/esboccos-de-porto.jpg', alt: 'Sailboat on the Douro River with buildings rising on the far bank',
    description: 'Sketches from Porto, Portugal, in a 16-page hand-bound hardcover that opens flat. The edition of 24 includes fourteen serigraphs and two woodblocks, with one additional artist’s proof.',
    detailsUrl: '/books?book=esbocos-do-porto#browse-books',
    bookstoreUrl: `${productPages}/esbocos-do-porto`,
  },
  {
    title: 'Chaco Sojourn', year: 2021, price: 900, status: 'Available', notes: null,
    img: '/images/books/72263d_f2fe4ca47cd1471b99723c36ca9905b7~mv2.jpg', alt: 'Tufts of Stubborn Snow, a serigraph illustration from Chaco Sojourn',
    description: 'Four stories by Santa Fe poet John Macker trace different periods in the history of Chaco Canyon. Leon Loughridge illustrated the individually bound volumes with woodblocks and serigraphs. The set comes in a slipcase. Edition of 30.',
    promoUrl: `${promoSheets}/72263d_a96a44c1114a4d38a4182fd205215c4a.pdf`,
    bookstoreUrl: `${productPages}/chaco-sojourn`,
  },
  {
    title: 'Gorge Songs', year: 2018, price: 3200, status: 'Available', notes: 'Deluxe binding, copy 20 of 30',
    img: '/images/books/gorge-songs-print.jpg', alt: 'Gorge Songs title printed below a view of the Rio Grande Gorge',
    description: 'Eight illustrated folios explore the Rio Grande Gorge through poetry by John Macker and woodblocks and serigraphs by Leon Loughridge. Originally issued in a slipcase, the folios were also issued together in a deluxe binding.',
    bookstoreUrl: `${productPages}/gorge-songs`,
    bookstoreLabel: 'View deluxe binding',
  },
  {
    title: 'Royal Road', year: 2016, status: 'Sold Out', notes: null,
    img: '/images/books/72263d_11fa10e4456840928209e3cfc2d42b22~mv2.jpg', alt: 'Graffiti, a woodblock illustration from Royal Road',
    description: 'Poetry by John Macker and woodblocks by Leon Loughridge trace the Camino Real de Tierra Adentro from El Paso, Texas, to San Juan, New Mexico. The 52-page hardcover includes fourteen full-page woodblocks. Edition of 30.',
    promoUrl: `${promoSheets}/72263d_3e861fef62a1474c9c7600af20fe095f.pdf`,
  },
  {
    title: 'Las Montanas', year: 2009, status: 'Sold Out', notes: null,
    img: '/images/books/las-montanas.jpg', alt: 'Orange cliffs in the Diablo Canyon woodblock',
    description: 'Woodblocks by Leon Loughridge and poetry by John Macker evoke the mountains around Santa Fe, New Mexico. The 48-page hardcover pairs full-page prints of individual sites with poems. Edition of 30.',
    promoUrl: `${promoSheets}/72263d_32d7b3b6030548cfa305a960514436dc.pdf`,
  },
  {
    title: 'The Flint Hills', year: 2008, price: 1200, status: 'Available', notes: 'Copies 1 and 5 of 30',
    img: '/images/book-previews/flint-hills.webp', alt: 'Olive-green Flint Hills hardcover with a dark green spine and a prairie grass illustration',
    description: 'A book of woodblocks by Leon Loughridge. A sheet of handmade paper contains bluestem grass, a native grass of the Flint Hills.',
    bookstoreUrl: `${productPages}/the-flint-hills`,
  },
  {
    title: 'Spring Thaw in the Gore Range', year: 2008, status: 'Sold Out', notes: null,
    img: '/images/books/72263d_1a9e35fc505e481a8d42c45c86e139f0~mv2.jpg', alt: 'Snow and evergreens at Shrine Pass',
    description: 'Illustrated and bound by Leon Loughridge, the book captures the transition from winter to spring in Colorado’s Vail Valley.',
  },
  {
    title: 'Woodblocks of the Santa Fe Trail — New Mexico', year: 2008, price: 1400, status: '1 Available', notes: null,
    img: '/images/books/72263d_cd773b2bf05841feaf3770b556375a85~mv2.jpg', alt: 'Fort Union beneath a blue sky on the Santa Fe Trail',
    description: 'Leon Loughridge follows the Santa Fe Trail across New Mexico with thirteen full-page woodblocks and letterpress text about the sites. The 67-page hardcover was printed in an edition of 30.',
    promoUrl: `${promoSheets}/72263d_661fe295f15347859139a999fe554aca.pdf`,
    bookstoreUrl: `${productPages}/woodblocks-of-the-santa-fe-trail-new-mexico`,
  },
  {
    title: 'Woodblocks of the Santa Fe Trail — Colorado', year: 2007, status: 'Sold Out', notes: null,
    img: '/images/books/72263d_a1738a6e2e9c4a9c8bad880466027822~mv2.jpg', alt: 'Spanish Peaks woodblock from the Colorado edition',
    description: 'Leon Loughridge illustrated historic sites along the Colorado stretch of the Santa Fe Trail in woodblock and bound the edition at Dry Creek Art Press.',
  },
  {
    title: 'Chapels of San Luis', year: 2002, status: 'Sold Out', notes: null,
    img: '/images/books/chapels-of-san-luis.jpg', alt: 'Snow-covered chapel in the San Luis Valley',
    description: 'Leon Loughridge depicts the chapels along the Culebra River in Colorado’s San Luis Valley. The reduction woodblocks and letterpress text were printed on a 1934 Vandercook proof press. Edition of 14.',
    promoUrl: `${promoSheets}/72263d_8081044856ef4a29914c7a3cd91fb4fe.pdf`,
  },
  {
    title: 'Views of McNichols', year: 2000, price: 425, status: 'Available', notes: null,
    img: '/images/books/72263d_5b826715c7f54cc7944cd67a2b8006c7~mv2.jpg', alt: 'East Steps, a woodblock showing the McNichols Arena demolition',
    description: 'Eight prints document the demolition of Denver’s McNichols Arena. Leon Loughridge worked from sketches made on site and hand printed and bound the edition of 16.',
    promoUrl: `${promoSheets}/72263d_c9e803d8e41b4830943bb59e657f6613.pdf`,
    bookstoreUrl: `${productPages}/views-of-mcnichols`,
  },
  {
    title: 'Santa Fe Trail Woodblocks Editioned Book 19/43', price: 1200, status: 'Available', notes: null,
    description: 'Copy 19 from the edition of 43 of Santa Fe Trail Woodblocks.',
    bookstoreUrl: `${productPages}/santa-fe-trail-woodblocks-editioned-book-19-43`,
  },
  {
    title: 'Woodblock of the Santa Fe Trail, Cimarron Cut-off Branch', price: 400, status: 'Available', notes: null,
    format: 'Woodblock print',
    description: 'An individual woodblock by Leon Loughridge from the Cimarron Cut-off Branch of the Santa Fe Trail. Edition of 60.',
    bookstoreUrl: `${productPages}/woodblock-of-the-santa-fe-trail-cimarron-cut-off-branch`,
  },
]

type PricedPublication = Publication & {
  price: number
}

type SmallEdition = PricedPublication & {
  author: string
  bookstoreUrl: string
  status?: 'Out of stock' | 'Confirm availability'
}

export const smallEditions: SmallEdition[] = [
  {
    title: 'Spring Thaw in the Gore Range', author: 'Leon Loughridge', price: 160, status: 'Confirm availability',
    img: '/images/book-previews/spring-thaw-in-the-gore-range.webp', alt: 'Spring Thaw in the Gore Range cover with visible paper fibers, gold stitching, and a pinecone illustration',
    description: 'Views of the spring thaw in Colorado’s Vail Valley. This copy has a textured cover and exposed yellow stitching.',
    bookstoreUrl: `${productPages}/spring-thaw-in-the-gore-range`,
  },
  {
    title: 'Denver In Isolation', author: 'Perry Loughridge', price: 16, status: 'Out of stock',
    img: '/images/book-previews/denver-in-isolation.webp', alt: 'Denver In Isolation cover with flags suspended over a quiet street',
    description: 'Perry Loughridge photographed the quiet streets of downtown Denver during the first COVID-19 lockdown in 2020. The 24-page booklet is hand sewn with a five-color serigraph cover. Edition of 40, signed on the title page.',
    bookstoreUrl: `${productPages}/denver-in-isolation`,
  },
  {
    title: 'El Rialto', author: 'John Macker', price: 45,
    img: '/images/book-previews/el-rialto.webp', alt: 'El Rialto cover with an orange and black street scene',
    description: 'John Macker remembers a close friend in this sixteen-page memoir, with eight serigraph illustrations by Leon Loughridge. Loughridge hand printed and sewed the booklet with exposed stitching. Edition of 26, signed by Macker.',
    bookstoreUrl: `${productPages}/el-rialto`,
  },
  {
    title: 'Three Block Reduction Prints', author: 'Leon Loughridge', price: 325,
    img: '/images/book-previews/three-block-reduction-prints.webp', alt: 'Three Block Reduction Prints cover with yellow, red, and blue title blocks',
    description: 'A guide to making three-block reduction prints, with demonstrations that follow the layers of each image. Printed from carved blocks and metal type plates on an 1895 Chandler & Price platen press. Signed edition of 60.',
    bookstoreUrl: `${productPages}/three-block-reduction-prints`,
  },
  {
    title: 'Memories of the Diamond A', author: 'Leon Loughridge', price: 160, status: 'Out of stock',
    img: '/images/book-previews/memories-of-the-diamond-a.webp', alt: 'Brown Memories of the Diamond A cover with a small title plate',
    description: 'Charles and Ann Loughridge recall life on the Diamond A Ranch in 1942. The hardcover pairs digitally printed text and ranch photographs with woodblocks by Leon Loughridge.',
    bookstoreUrl: `${productPages}/memories-of-the-diamond-a`,
  },
  {
    title: 'Traveling With Watercolors', author: 'Leon Loughridge', price: 175,
    img: '/images/books/traveling-watercolors-cover.jpg', alt: 'Dark hardcover with a bicycle illustration on the Traveling With Watercolors title plate',
    description: 'A guide to sketching outdoors in watercolor, with advice on what to carry, how to begin a sketch, and how to handle distractions. Includes painting demonstrations. The signed, numbered hardcover was printed on an 1895 Chandler & Price platen press.',
    bookstoreUrl: `${productPages}/traveling-with-watercolors`,
  },
]

export const carvedInkedAndPressed: PricedPublication = {
  title: 'Carved, Inked and Pressed', price: 60,
  img: '/images/book-previews/carved-inked-and-pressed.webp', alt: 'Carved, Inked and Pressed slipcase with a gold-toned landscape',
  description: 'Seven catalogs bring together woodblocks from gallery exhibitions. An eighth explains how Leon Loughridge designs an image and prints it in stages. The set comes in a hand-printed slipcase.',
  detailsUrl: `${productPages}/carved-inked-and-printed`,
}

type OpenEdition = Publication & (
  | { price: number; status?: never }
  | { price: null; status: 'Out of stock' }
)

export const catalogs: OpenEdition[] = [
  {
    title: 'Woodblock Catalog', price: 6,
    img: '/images/book-previews/gorge-songs-woodblock-catalog.webp', alt: 'Gorge Songs, one of the woodblock catalogs, with a print of the Rio Grande Gorge on the cover',
    description: 'Choose from six catalogs of woodblocks by Leon Loughridge, including Gorge Songs, Meridian, Las Montanas, 3 Perspectives, New Mexico Reimagined, and Spring in the Gore Range. Each highlights work from a gallery exhibit and runs 16 to 24 pages.',
    detailsUrl: `${productPages}/woodblock-catalog`,
  },
  {
    title: 'A Century of Printmaking in Colorado', price: 15,
    img: '/images/book-previews/century-of-printmaking-in-colorado.webp', alt: 'A Century of Printmaking in Colorado cover with a mountain landscape',
    description: 'An illustrated survey of 34 printmakers who lived, worked, or visited Colorado, from Thomas Moran’s exploration era to contemporary artists. The 22-page spiral-bound book has a hand-printed cover.',
    detailsUrl: `${productPages}/a-century-of-printmaking-in-colorado`,
  },
  carvedInkedAndPressed,
  {
    title: 'Traveling With Watercolors, Soft Cover', price: null, status: 'Out of stock',
    img: '/images/book-previews/traveling-with-watercolors-soft-cover.webp', alt: 'White Traveling With Watercolors title page with a bicycle and watercolor swatches',
    description: 'Leon Loughridge’s softcover guide to sketching outdoors in watercolor, with advice on setting up to paint and demonstrations that take a sketch from its first marks onward.',
    detailsUrl: `${productPages}/traveling-with-watercolors-soft-cover`,
  },
  {
    title: 'Some Moore Watercolors', price: 20,
    img: '/images/book-previews/some-moore-watercolors.webp', alt: 'Pink Some Moore Watercolors cover with a small blue sketch of a Henry Moore sculpture',
    description: 'A booklet of watercolor sketches Leon Loughridge made during the yearlong exhibition of Henry Moore’s sculptures at Denver Botanic Gardens, which closed in January 2011.',
    detailsUrl: `${productPages}/some-moore-watercolors`,
  },
]
