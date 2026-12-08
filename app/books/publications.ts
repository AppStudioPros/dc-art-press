type EditionedBook = {
  title: string
  year: number
  status: 'Available' | 'Sold Out'
  notes: string | null
  img: string
  alt: string
  description: string
}

export const editionedBooks: EditionedBook[] = [
  {
    title: 'Esboccos de Porto', year: 2024, status: 'Available', notes: 'Contact for pricing',
    img: '/images/books/esboccos-de-porto.jpg', alt: 'Sailboat on the Douro River with buildings rising on the far bank',
    description: 'Sketches from a trip to Porto, Portugal, presented in an edition of 24 with two woodblocks and fourteen serigraphs.',
  },
  {
    title: 'Chaco Sojourn', year: 2021, status: 'Available', notes: 'Contact for pricing',
    img: '/images/books/72263d_f2fe4ca47cd1471b99723c36ca9905b7~mv2.jpg', alt: 'Tufts of Stubborn Snow, a serigraph illustration from Chaco Sojourn',
    description: 'Four individually bound stories about Chaco Canyon by John Macker, illustrated and bound by Leon Loughridge and presented in a slipcase.',
  },
  {
    title: 'Gorge Songs', year: 2018, status: 'Available', notes: 'Available through DCAP Bookstore',
    img: '/images/books/gorge-songs-print.jpg', alt: 'Gorge Songs title printed below a view of the Rio Grande Gorge',
    description: 'Eight folios about the Rio Grande Gorge with poetry by John Macker and illustrations and binding by Leon Loughridge.',
  },
  {
    title: 'Royal Road', year: 2016, status: 'Sold Out', notes: null,
    img: '/images/books/72263d_11fa10e4456840928209e3cfc2d42b22~mv2.jpg', alt: 'Graffiti, a woodblock illustration from Royal Road',
    description: 'Poetry by John Macker and woodblocks by Leon Loughridge trace the Camino Real de Tierra Adentro.',
  },
  {
    title: 'Las Montanas', year: 2009, status: 'Sold Out', notes: null,
    img: '/images/books/las-montanas.jpg', alt: 'Orange cliffs in the Diablo Canyon woodblock',
    description: 'Woodblocks by Leon Loughridge and poetry by John Macker evoke the mountains around Santa Fe, New Mexico.',
  },
  {
    title: 'Spring Thaw in the Gore Range', year: 2008, status: 'Sold Out', notes: null,
    img: '/images/books/72263d_1a9e35fc505e481a8d42c45c86e139f0~mv2.jpg', alt: 'Snow and evergreens at Shrine Pass',
    description: 'Illustrations by Leon Loughridge capture the spring melt in Colorado’s Vail Valley.',
  },
  {
    title: 'Woodblocks of the Santa Fe Trail — New Mexico', year: 2008, status: 'Available', notes: '1 copy available',
    img: '/images/books/72263d_cd773b2bf05841feaf3770b556375a85~mv2.jpg', alt: 'Fort Union beneath a blue sky on the Santa Fe Trail',
    description: 'Woodblocks by Leon Loughridge illustrate historic sites along the Santa Fe Trail.',
  },
  {
    title: 'Woodblocks of the Santa Fe Trail — Colorado', year: 2007, status: 'Sold Out', notes: null,
    img: '/images/books/72263d_a1738a6e2e9c4a9c8bad880466027822~mv2.jpg', alt: 'Spanish Peaks woodblock from the Colorado edition',
    description: 'Woodblocks by Leon Loughridge illustrate historic sites along the Santa Fe Trail.',
  },
  {
    title: 'Chapels of San Luis', year: 2002, status: 'Sold Out', notes: null,
    img: '/images/books/chapels-of-san-luis.jpg', alt: 'Snow-covered chapel in the San Luis Valley',
    description: 'Woodblocks by Leon Loughridge depict the small chapels of Colorado’s San Luis Valley.',
  },
  {
    title: 'Views of McNichols', year: 2000, status: 'Available', notes: 'Contact for pricing',
    img: '/images/books/72263d_5b826715c7f54cc7944cd67a2b8006c7~mv2.jpg', alt: 'East Steps, a woodblock showing the McNichols Arena demolition',
    description: 'Woodblocks by Leon Loughridge document the demolition of McNichols Arena in Denver.',
  },
]

type PricedPublication = {
  title: string
  price: number
  img: string
  alt: string
}

export const smallEditions: (PricedPublication & { author: string })[] = [
  {
    title: 'Denver In Isolation', author: 'Perry Loughridge', price: 16,
    img: '/images/book-previews/denver-in-isolation.webp', alt: 'Denver In Isolation cover with flags suspended over a quiet street',
  },
  {
    title: 'El Rialto', author: 'John Macker', price: 45,
    img: '/images/book-previews/el-rialto.webp', alt: 'El Rialto cover with an orange and black street scene',
  },
  {
    title: 'Three Block Reduction Prints', author: 'Leon Loughridge', price: 325,
    img: '/images/book-previews/three-block-reduction-prints.webp', alt: 'Three Block Reduction Prints cover with yellow, red, and blue title blocks',
  },
  {
    title: 'Memories of the Diamond A', author: 'Leon Loughridge', price: 160,
    img: '/images/book-previews/memories-of-the-diamond-a.webp', alt: 'Brown Memories of the Diamond A cover with a small title plate',
  },
  {
    title: 'Traveling With Watercolors', author: 'Leon Loughridge', price: 175,
    img: '/images/books/traveling-watercolors-cover.jpg', alt: 'Traveling With Watercolors cover with a bicycle illustration',
  },
]

export const carvedInkedAndPressed: PricedPublication = {
  title: 'Carved, Inked and Pressed', price: 60,
  img: '/images/book-previews/carved-inked-and-pressed.webp', alt: 'Carved, Inked and Pressed cover with a gold-toned landscape',
}

export const catalogs: PricedPublication[] = [
  {
    title: 'Gorge Songs — Woodblock Catalog', price: 6,
    img: '/images/book-previews/gorge-songs-woodblock-catalog.webp', alt: 'Gorge Songs catalog cover with a woodblock view of the Rio Grande Gorge',
  },
  {
    title: 'A Century of Printmaking in Colorado', price: 15,
    img: '/images/book-previews/century-of-printmaking-in-colorado.webp', alt: 'A Century of Printmaking in Colorado cover with a mountain landscape',
  },
  carvedInkedAndPressed,
]
