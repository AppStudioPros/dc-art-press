import Link from 'next/link'
import BlogPhoto from '../BlogPhoto'

export default function Article() {
  return (
    <>
      <figure>
        <BlogPhoto
          src="/images/blog/unplugged-voices-1.webp"
          alt="Orange cover of Unplugged Voices by Sara Frances"
          width={1500} height={1259}
        />
      </figure>

      <p>Sara Frances approached me almost 2 years ago about a project she was starting. As we sat in my studio one sunny spring day, she passionately explained the book project with with photos, pages layouts and papers spread out over the work table. Her vision of creating the story as told by the characters that live in the Southwest is what pulled me into the project.</p>

      <p>As she explained, there are an endless number of facets into creating a book, the most time consuming of which is the design and layout. Then there was working with the publisher and checking endless color proofs. That means 102 stories with photos had to be proof and then proofed again. I would imagine her faith was tested as the project slowly plodded forward, but printed books did arrive and the wait was well rewarded.</p>

      <p>There are two essays about my woodblocks in the book. The first essay is about the process I use and the inspiration I find in the Southwest. The second essay is about my adventures in the Southwest and the artwork that has evolved from those adventures.</p>

      <p><Link href="/books#browse-books"><strong><u>Check it out on the Studio Bookstore</u></strong></Link><strong> </strong></p>

      <figure>
        <BlogPhoto
          src="/images/blog/unplugged-voices-2.webp"
          alt="Opening spread of the essay with a small landscape print"
          width={1500} height={1284}
        />
        <BlogPhoto
          src="/images/blog/unplugged-voices-3.webp"
          alt="Two landscape illustrations on facing pages"
          width={1500} height={1276}
        />
        <BlogPhoto
          src="/images/blog/unplugged-voices-4.webp"
          alt="Two pages of the second essay about the Southwest"
          width={1500} height={1279}
        />
        <BlogPhoto
          src="/images/blog/unplugged-voices-5.webp"
          alt="Desert print facing a page of text in Unplugged Voices"
          width={1500} height={1237}
        />
      </figure>
    </>
  )
}
