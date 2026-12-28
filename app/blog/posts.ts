export const categories = {
  process: 'Process',
  'new-woodblocks': 'New Woodblocks',
  'woodblocks-in-progress': 'Woodblocks in Progress',
  'about-woodblocks': 'About Woodblocks',
  'editioned-books': 'Editioned Books',
}

export type Category = keyof typeof categories

export type Post = {
  slug: string
  title: string
  published: string
  modified: string
  showUpdated?: boolean
  categories: Category[]
  excerpt: string
  cover?: string
  coverAlt?: string
  byline?: string
  seoTitle?: string
  seoDescription?: string
  feedId?: string
}

export const author = 'DCartpress'
export const blogFeed = { 'application/rss+xml': '/blog-feed.xml' }

const denverDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Denver', month: 'short', day: 'numeric', year: 'numeric',
})

export function postDate(date: string) {
  return denverDate.format(new Date(date))
}

export function coverImage(post: Post) {
  return post.cover ?? `/images/blog/${post.slug}-1.webp`
}

export const posts: Post[] = [
  {
    slug: "printing-the-woodblock-alpine-titans",
    title: "Printing the woodblock \"Alpine Titans\"",
    published: "2024-09-06T02:07:18.755Z",
    modified: "2024-09-06T02:07:18.755Z",
    categories: [],
    excerpt: "THE ORIGINAL WATERCOLOR (first photo) “Alpine Titans” started as a watercolor sketch from one of my alpine hikes. The beauty of an...",
    feedId: "65aa8fa8eca2e0f97e246472",
  },
  {
    slug: "first-colors-on-freezing-over",
    title: "First Colors on \"Freezing Over\"",
    published: "2024-04-22T02:27:03.433Z",
    modified: "2024-04-22T02:34:00.209Z",
    categories: [],
    excerpt: "Doubt and faith are familiar companions when I start a new woodblock. No matter how much thought and planning was put towards the initial...",
    feedId: "6625c9237beeff59955c7ff3",
  },
  {
    slug: "esbocos-do-porto-book-assembly",
    title: "Esbocos do Porto Book Assembly",
    published: "2024-04-20T16:29:55.233Z",
    modified: "2024-04-20T16:29:55.233Z",
    categories: ["editioned-books", "process"],
    excerpt: "All the parts for the Esbocos do Porto book were gathered together and time set aside to assemble the books.",
    feedId: "6623eb1dda7ecb985a2610d1",
  },
  {
    slug: "shin-hanga-and-sosaku-hanga-woodblocks",
    title: "Shin Hanga and Sosaku Hanga Woodblocks",
    published: "2024-02-11T19:41:54.888Z",
    modified: "2024-02-12T04:08:15.986Z",
    showUpdated: true,
    categories: [],
    excerpt: "Junkichi Mukai 1901-1995 Meiji Period 1868 – 1912 The 1860’s saw Japan in political upheaval with the eventual downfall of the...",
    feedId: "65c919ba58c6ee1f7953fed4",
  },
  {
    slug: "what-s-good-or-not-in-antique-prints",
    title: "What's good or not in antique prints.",
    published: "2024-01-30T01:50:27.814Z",
    modified: "2024-01-30T01:50:27.814Z",
    categories: ["about-woodblocks"],
    excerpt: "Being a print fanatic, I am always on the lookout for interesting prints, be they woodblocks, intaglio or lithographs. Over the years, I...",
    feedId: "65b71606d797c6c8fbe302bc",
  },
  {
    slug: "japanese-ukiyo-e-prints",
    title: "Japanese Ukiyo-e prints",
    published: "2024-01-12T23:49:58.110Z",
    modified: "2024-01-27T15:07:57.426Z",
    showUpdated: true,
    categories: ["about-woodblocks"],
    excerpt: "One summer day, a Denver antique dealer called to say they had some prints I might like. The last thing I needed was more prints, but I...",
    feedId: "659eaf6b5ce729690afd9f97",
  },
  {
    slug: "printing-fine-line-details-and-color-accents",
    title: "Printing Fine Line Details and Color Accents.",
    published: "2023-12-28T00:31:07.585Z",
    modified: "2023-12-28T00:31:07.585Z",
    categories: ["process"],
    excerpt: "To continue on from the last blog post that talked about inking a detail block without making a mess, I wanted to post my most recent...",
    feedId: "6589e2e49ace9283b4991abc",
  },
  {
    slug: "original-print-or-giclee",
    title: "Original Print or Giclee?",
    published: "2023-12-22T03:27:21.015Z",
    modified: "2023-12-22T03:27:21.015Z",
    categories: ["process", "about-woodblocks"],
    excerpt: "A fellow artist proudly announced that he is creating original prints of his watercolors. “Really?” “Yeah, I manipulate the image in my...",
    feedId: "6584f32690702b1de49da2c2",
  },
  {
    slug: "a-new-block-for-an-existing-image",
    title: "A New Block For An Existing Image",
    published: "2023-12-10T21:25:44.820Z",
    modified: "2023-12-10T21:25:44.820Z",
    categories: ["about-woodblocks", "process"],
    excerpt: "A friend was asking about the challenge of creating a new block to print a background color to a reduction woodblock that is nearing...",
    feedId: "6576279ff246aa92d5b98878",
  },
  {
    slug: "a-fun-block-for-the-broadmoor-gallery",
    title: "A Fun Block For The Broadmoor Gallery",
    published: "2023-11-11T04:15:35.693Z",
    modified: "2023-11-12T03:34:07.184Z",
    showUpdated: true,
    categories: ["woodblocks-in-progress"],
    excerpt: "Hiroshi Yoshida, an early 19th century Japanese woodblock artist, created various colorations of a simple scene of a sail boat using...",
    feedId: "654e8bb4af68f031d56c219f",
  },
  {
    slug: "inspiration-for-the-march-dance",
    title: "Inspiration for the March Dance",
    published: "2023-08-10T21:03:43.871Z",
    modified: "2023-08-10T21:05:39.859Z",
    categories: ["process", "woodblocks-in-progress"],
    excerpt: "I was asked what inspired me to create the crane woodblock. The woodblock was complied from multiple sketches made over a few years of...",
    feedId: "64d54c37c19b7ee87228f673",
  },
  {
    slug: "the-final-carve",
    title: "The Final Carve",
    published: "2023-08-02T04:41:47.303Z",
    modified: "2023-08-02T04:41:47.303Z",
    categories: ["woodblocks-in-progress", "about-woodblocks", "process"],
    excerpt: "It is always a joy to watch an image evolve from nebulous color fields into a definable image as each color layer is printed over the...",
    feedId: "64c9dc05bc83eb0db829209b",
  },
  {
    slug: "layer-upon-layer",
    title: "Layer Upon Layer",
    published: "2023-04-24T03:35:29.711Z",
    modified: "2023-04-24T03:35:29.711Z",
    categories: ["process", "woodblocks-in-progress"],
    excerpt: "Have started work on a new woodblock of a nocturne scene in the Rio Grande Gorge. I print light to dark using the reduction process of...",
    feedId: "6445ea8dc379999580b9b0a3",
  },
  {
    slug: "adding-a-glaze-and-using-a-mask",
    title: "Adding a glaze and using a mask.",
    published: "2023-03-29T03:35:00.779Z",
    modified: "2023-03-29T03:35:00.779Z",
    categories: ["about-woodblocks", "process"],
    excerpt: "Being open to change can be a bit challenging. The first challenge is to recognize a change needs to happen. As I was printing the last...",
    feedId: "6423a9a97b502e8f10ab9f06",
  },
  {
    slug: "printing-gorge-two-track",
    title: "Printing Gorge Two Track",
    published: "2023-03-02T05:03:08.137Z",
    modified: "2023-03-02T05:03:08.137Z",
    categories: ["process", "about-woodblocks", "woodblocks-in-progress"],
    excerpt: "I always feel like I am reaching a turning point when printing an edition as I start printing the foreground on a woodblock landscape....",
    feedId: "640020582f128692efee3160",
  },
  {
    slug: "unplugged-voices",
    title: "Unplugged Voices",
    published: "2023-02-25T15:10:52.379Z",
    modified: "2023-02-25T15:43:05.816Z",
    categories: [],
    excerpt: "Sara Frances approached me almost 2 years ago about a project she was starting. As we sat in my studio one sunny spring day, she...",
    feedId: "63fa21684c995dc120d226e9",
  },
  {
    slug: "welcoming-the-start-of-snow",
    title: "Welcoming The Start of Snow",
    published: "2023-02-05T04:03:00.589Z",
    modified: "2023-02-05T04:03:00.589Z",
    categories: ["new-woodblocks"],
    excerpt: "Every year I create a small woodblock for the start of the snow season. \"November Tapestry\" is this year's contribution to the snowy...",
    feedId: "63df2833edcd15b78e9eb254",
  },
  {
    slug: "a-quick-solution-to-finish-a-block",
    title: "A Quick Solution to Finish a Block",
    published: "2023-02-05T03:46:01.732Z",
    modified: "2023-02-05T03:46:01.732Z",
    categories: ["process", "about-woodblocks"],
    excerpt: "I was pleased at first with the woodblock \"Evening Enchantment\" but after looking at it for a day, I realized it needed one more color...",
    feedId: "63df228db8d84fd4e93fbebb",
  },
  {
    slug: "printing-sandhill-cranes",
    title: "Printing Sandhill Cranes",
    published: "2023-02-05T03:22:26.463Z",
    modified: "2023-02-05T03:22:26.463Z",
    categories: ["woodblocks-in-progress", "process"],
    excerpt: "I spent a few days of printing at the Ann Korologos gallery for the end of July. I was situated by the front windows, working at a large...",
    feedId: "63df1e4a34eefa3edba54935",
  },
  {
    slug: "setting-up-a-block-with-registration",
    title: "Setting up a block with registration.",
    published: "2023-02-05T03:09:42.490Z",
    modified: "2023-02-05T03:09:42.490Z",
    categories: ["process"],
    excerpt: "Over 10 years ago I started to move away from oil based inks and using the Japanese method of printing. One of the first steps in that...",
    feedId: "63dee30e8bd60ab8ad56e9fd",
  },
  {
    slug: "the-blueprints",
    title: "Inking A Block",
    published: "2022-12-07T03:07:33.176Z",
    modified: "2023-02-04T02:59:09.184Z",
    showUpdated: true,
    categories: ["process", "about-woodblocks"],
    excerpt: "Someone asked about the details of inking a woodblock using the moku hanga process. For me, one of the attractions of the process…",
  },
  {
    slug: "the-evolution-of-design",
    title: "What is a Reduction Woodblock?",
    published: "2022-12-07T03:07:33.175Z",
    modified: "2023-02-04T22:53:30.947Z",
    showUpdated: true,
    categories: ["about-woodblocks", "process"],
    excerpt: "One of the print processes I use extensively is called the Reduction Process. This is where a single block is carved between…",
  },
]
