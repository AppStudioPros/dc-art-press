import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Return & Shipping Policy' }

export default function ShippingPage() {
  return (
    <div className="page-wrap" style={{ padding: '2rem' }}>
      <h1 style={{ fontFamily: 'var(--font-avenir), serif', color: 'var(--accent)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>Return & Shipping Policy</h1>
      <div className="prose-dc">
        <h2>Shipping</h2>
        <p>Standard shipping within the United States is $8, or free on orders of $70 or more. Express shipping is $15. Choose your shipping method at checkout.</p>
        <p>For delivery outside the United States, <a href="mailto:Leon@DCArtPress.com">email Leon</a> with your shipping address for a quote before ordering.</p>
        <h2>Returns</h2>
        <p>If you’re not completely satisfied with a purchase made directly through DCArtPress.com or DCArtPressBookstore.com, you may return it with your receipt within 30 days of purchase for a refund.</p>
        <p>For purchases made through another retailer, that retailer’s return policy applies.</p>
        <h2>Contact Dry Creek Art Press</h2>
        <p>
          <a href="mailto:Leon@DCArtPress.com">Leon@DCArtPress.com</a><br />
          <a href="tel:3039562994">303 956-2994</a>
        </p>
        <p>1685 S Colorado Boulevard, UPS Box S-162<br />Denver, Colorado 80222</p>
      </div>
    </div>
  )
}
