import BlogPhoto from '../BlogPhoto'

export default function Article() {
  return (
    <>
      <p>One of the print processes I use extensively is called the Reduction Process. This is where a single block is carved between printings. The printing area of the block is reduced between stages or printings.</p>

      <p>These multiple stages of printed color are basically a value progression. Visualize a value scale with white at the bottom (#1) and black at the top (#10). In between white and block are 8 levels of gray moving from white to black. If the first color I print corresponds to a number 2 on a value chart, then the next color printed needs to be a number 4 value. A four stage reduction woodblock actually has five colors where white is the paper color and colors 2 through 5 have been printed</p>

      <figure>
        <BlogPhoto
          src="/images/blog/the-evolution-of-design-1.webp"
          alt="Outline of a robed figure on a pedestal"
          width={250} height={418}
        />
        <BlogPhoto
          src="/images/blog/the-evolution-of-design-2.webp"
          alt="Pale green silhouette of the same figure"
          width={200} height={326}
        />
      </figure>

      <p>THE FIRST COLOR RUN</p>

      <p>The first color printed has the most area in relief. This first stage is printed onto however many sheets are needed for the project. If I want extras to use as proof sheets, I need to print those as well on this first color run.<br />Once I start to carve for the second color, I cannot print any more of the first color as that has now been destroyed.</p>

      <figure>
        <BlogPhoto
          src="/images/blog/the-evolution-of-design-3.webp"
          alt="Linework printed over the green figure"
          width={250} height={413}
        />
      </figure>

      <p>THE SECOND COLOR RUN</p>

      <p>With the first color printed, the relief areas of the block are <em>reduced</em> or carved away to print the next value/color. The process can be as simple as a two color reduction print which is the</p>

      <p>demo of Santo Rubio. The demo displays each color layer separately and then printed together. I find it exciting that with two values, the image can be established and a story told. For each layer I add, more depth is added to the story</p>

      <p>A FOUR COLOR REDUCTION</p>

      <p><em>Tewa Pot </em>is a four color reduction print created from one block. <strong>Image 1 </strong>and<strong> 2</strong> are the first and second colors printed separately. <strong>Image 3</strong> is the first two layers printed together. <strong>Image 4</strong> is the third reduction printed by itself and <strong>Image 5</strong> is the third color printed over the previous color runs. <strong>Image 6 </strong>is the forth and final reduction printed by itself and <strong>Image 7 </strong>is the completed image.</p>

      <figure>
        <BlogPhoto
          src="/images/blog/the-evolution-of-design-4.webp"
          alt="Seven stages of printing the pattern on a bowl"
          width={941} height={1480}
        />
      </figure>
    </>
  )
}
