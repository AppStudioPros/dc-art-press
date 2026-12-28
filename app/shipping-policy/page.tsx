import type { Metadata } from 'next'
import ContactDetails from '@/components/site-settings/ContactDetails'
import { getSiteSettings } from '@/lib/site-settings/server'
import { visible } from '@/lib/site-settings/model'

export const metadata: Metadata = { title: 'Return & Shipping Policy' }

export default async function ShippingPage() {
  const settings = await getSiteSettings()
  const email = visible(settings.emails)[0]?.value
  return (
    <div className="page-wrap" style={{ padding: '2rem' }}>
      <h1 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>Return & Shipping Policy</h1>
      <div className="prose-dc">
        <h2>Shipping</h2>
        <p>Standard shipping within the United States is $8, or free on orders of $70 or more. Express shipping is $15. Choose your shipping method at checkout.</p>
        <p>For delivery outside the United States, <a href={email ? 'mailto:' + email : '/contact#contact-form'}>{email ? 'email Leon' : 'contact Leon'}</a> with your shipping address for a quote before ordering.</p>
        <h2>Returns</h2>
        <p>If you’re not completely satisfied with a purchase made directly through DCArtPress.com or DCArtPressBookstore.com, you may return it with your receipt within 30 days of purchase for a refund.</p>
        <p>For purchases made through another retailer, that retailer’s return policy applies.</p>
        <h2>Contact Dry Creek Art Press</h2>
        <ContactDetails settings={settings} />
      </div>
    </div>
  )
}
