import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'
import PageHero from '@/components/PageHero'
import type { Metadata } from 'next'

import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Leon Loughridge at Dry Creek Art Press. Studio located in south Denver, Colorado. Phone: 303 956-2994. Email: Leon@DCArtPress.com.',
}

const studios = [
  { name: 'Denver Studio', desc: 'Located in our remodeled garage, the home studio is in south central Denver in the university area. It is the home base where I get framing done and store all my ideas and supplies. Studio visits are welcome.', img: '/images/about/denver-studio.webp', alt: 'Printmaking workbench and tools in Leon Loughridge’s Denver studio' },
  { name: 'Mountain Studio', desc: "Just a short hour drive from the Denver studio, the mountain studio is at the base of Mt Blue Sky (Mt Evans) and a world away from the hustle of Denver. The studio is \"off the grid\" and surrounded by inspiration.", img: '/images/about/mountain-studio.webp', alt: 'Leon Loughridge’s mountain studio surrounded by snow' },
  { name: 'Art Gym Denver', desc: "This is a printmaker's dream come true. The maker's space is complete with two litho presses, three etching presses, and complete serigraph facilities. Also, a great cafe and the comradery of other printmakers.", img: '/images/about/art-gym-denver-facade.jpg', alt: 'Art Gym Denver building exterior' },
]

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" subtitle="Reach out about artwork, commissions, studio visits, or the DCAP Bookstore." accent="Dry Creek Art Press" />
      <div className="page-wrap" style={{ padding: '2rem' }}>
        <div className="dc-grid-2" style={{ marginBottom: '4rem' }}>

          {/* Left — Info */}
          <div>
            <h1 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '2rem', marginBottom: '1.5rem' }}>
              Contact Us
            </h1>
            <p>
              Use the <a href="#contact-form" style={{ textDecoration: 'underline' }}>contact form</a> to send me a message.
              I&apos;ll get back to you as soon as I can.
            </p>
            <p style={{ marginTop: '1rem' }}>
              Send an email to <a href="mailto:Leon@DCArtPress.com" style={{ color: 'var(--accent)' }}>Leon@DCArtPress.com</a>
            </p>
            <p style={{ marginTop: '0.5rem' }}>
              Or, call me at <a href="tel:3039562994" style={{ color: 'var(--accent)' }}>303 956-2994</a>.
              If I have cell phone service, I would love to chat.
            </p>
            <hr className="dc-rule" style={{ margin: '2rem 0' }} />
            <h3 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Mailing Address</h3>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.8 }}>
              Dry Creek Art Press<br />
              1685 S Colorado Boulevard,<br />
              UPS Box S-162<br />
              Denver, Colorado 80222<br />
              <a href="tel:3039562994" style={{ color: 'var(--accent)' }}>303 956-2994</a>
            </p>
          </div>

          {/* Right — Form */}
          <div id="contact-form" style={{ scrollMarginTop: '7rem' }}>
            <ContactForm />
          </div>
        </div>

        {/* ── Studio Spaces ── */}
        <hr className="dc-rule" />
        <h2 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.8rem', textAlign: 'center', margin: '2rem 0' }}>
          Studio Spaces
        </h2>
        <div className="dc-grid-3-lg">
          {studios.map(s => (
            <div key={s.name} style={{ minWidth: 0 }}>
              <ItemPreview group="Studio Spaces" title={s.name} src={s.img} alt={s.alt} description={s.desc} style={{ width: '100%', marginBottom: '1rem' }}>
                <Image src={s.img} alt={s.alt} width={500} height={200} sizes="(max-width: 768px) 100vw, 33vw" style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }} />
              </ItemPreview>
              <h3 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{s.name}</h3>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
