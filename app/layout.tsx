import type { Metadata } from 'next'
import { Fredericka_the_Great, Nunito } from 'next/font/google'
import './globals.css'
import SiteFrame from '@/components/SiteFrame'
import Footer from '@/components/Footer'
import { getSiteSettings } from '@/lib/site-settings/server'
import { visible } from '@/lib/site-settings/model'

// Fredericka the Great — confirmed from Wix Editor
// Used for rough/textured section headings
const fredericka = Fredericka_the_Great({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-fredericka',
  display: 'swap',
})

// Nunito Light — closest Google Fonts match to Avenir Light (confirmed from Wix Editor)
// TODO: Replace with licensed Avenir Light font if client provides
const nunito = Nunito({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-avenir',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const address = visible((await getSiteSettings()).addresses)[0]
  const location = address ? [address.city, address.region].filter(Boolean).join(', ') : ''
  return {
    title: {
      default: 'Dry Creek Art Press — Woodblocks and Editioned Books by Leon Loughridge',
      template: '%s | Dry Creek Art Press',
    },
    description:
      'Woodblocks, serigraphs, etchings, watercolors and limited edition books by Leon Loughridge. ' +
        ['Dry Creek Art Press', location].filter(Boolean).join(', ') + '.',
    metadataBase: new URL('https://www.dcartpress.com'),
    openGraph: {
      type: 'website',
      siteName: 'Dry Creek Art Press',
      locale: 'en_US',
    },
    robots: { index: true, follow: true },
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fredericka.variable} ${nunito.variable}`}>
      <body>
        <SiteFrame footer={<Footer />}>{children}</SiteFrame>
      </body>
    </html>
  )
}
