import type { NextConfig } from 'next'
import { woodblockYears } from './components/woodblockYears'
import { legacyRedirects } from './lib/legacy-redirects'

const yearParam = `:year(${woodblockYears.join('|')})`
const exhibitPath = '/TraditionsofDevotion'
const printsPath = '/original-prints-sketches'

const nextConfig: NextConfig = {
  async redirects() {
    // Map old category pages and saved Wix links directly to the matching panel.
    const categories = [
      { sources: ['/woodblocks', '/wbs-store', '/category/studio-woodblock'], destination: `${printsPath}#browse-prints` },
      { sources: ['/category/woodblocks'], destination: `${printsPath}?year=all#browse-prints` },
      { sources: ['/sacred-ground'], destination: `${printsPath}?year=sacred-ground#browse-prints` },
      { sources: ['/serigraphs', '/category/serigraphs'], destination: `${printsPath}?tab=serigraphs#browse-prints` },
      { sources: ['/etchings', '/category/intaglio-prints'], destination: `${printsPath}?tab=etchings#browse-prints` },
      { sources: ['/watercolors', '/category/watercolor', '/category/watercolor-sketching'], destination: `${printsPath}?tab=watercolors#browse-prints` },
      { sources: ['/sterliingproject'], destination: '/a-bit-more?tab=galleries&collection=the-sterling-project#browse-more' },
      { sources: ['/collections'], destination: '/a-bit-more?tab=galleries&collection=japanese-woodblocks#browse-more' },

      { sources: ['/editioned-books', '/available-books', '/books/editioned', '/category/editioned-books'], destination: '/books#browse-books' },
      { sources: ['/smalleditionbooks', '/books/small-editions', '/category/small-edition-books'], destination: '/books?tab=small-editions#browse-books' },
      { sources: ['/exhibit-catalogs', '/books/exhibit-catalogs', '/category/open-edition-books', '/copy-of-commissions'], destination: '/books?tab=exhibit-catalogs#browse-books' },
      {
        sources: ['/commissions', '/about/special-projects', '/s-projects-side-by-side', '/copy-of-commissions-2', '/hotel-paintings'],
        destination: '/a-bit-more?tab=galleries&collection=commissions#browse-more',
      },
      { sources: ['/copy-of-editioned-books'], destination: '/books?book=esbocos-do-porto#browse-books' },
      { sources: ['/galleries', '/gallery-page'], destination: '/about?tab=exhibiting-galleries#browse-about' },

      { sources: ['/category/ephemera'], destination: '/a-bit-more#browse-more' },
      { sources: ['/category/booklets-publications'], destination: '/a-bit-more?tab=booklets-publications#browse-more' },
      { sources: ['/special-collections', '/category/collections'], destination: '/a-bit-more?tab=galleries#browse-more' },
      { sources: ['/copy-of-japanese-prints', '/category/kontny-drawings'], destination: '/a-bit-more?tab=prints-drawings&collection=pawel-kontny-drawings#browse-more' },
      { sources: ['/copy-of-pawelkontny', '/category/kondo'], destination: '/a-bit-more?tab=prints-drawings&collection=kondo-chihiro#browse-more' },
      { sources: ['/copy-of-sterliingproject', '/category/20thcentprints'], destination: '/a-bit-more?tab=prints-drawings&collection=20th-century-prints-drawings#browse-more' },
      { sources: ['/copy-of-japanese-prints-1'], destination: '/a-bit-more?tab=galleries&collection=a-japanese-sketchbook#browse-more' },
    ]
    return [
      { source: '/blog/tags/editioned-books', destination: '/blog/categories/editioned-books', permanent: true },
      ...categories.flatMap(({ sources, destination }) => sources.map(source => ({
        source, destination, permanent: true,
      }))),
      ...legacyRedirects,
      {
        source: printsPath,
        has: [{ type: 'query', key: 'tab', value: 'vintage-woodblocks' }, { type: 'query', key: 'collection', value: 'japanese' }],
        destination: '/a-bit-more?tab=galleries&collection=japanese-woodblocks#browse-more',
        permanent: true,
      },
      {
        source: printsPath,
        has: [{ type: 'query', key: 'tab', value: 'vintage-woodblocks' }],
        destination: '/a-bit-more?tab=galleries&collection=the-sterling-project#browse-more',
        permanent: true,
      },
      {
        source: '/books',
        has: [{ type: 'query', key: 'tab', value: 'commissions' }],
        destination: '/a-bit-more?tab=galleries&collection=commissions#browse-more',
        permanent: true,
      },
      {
        source: '/in-the-works',
        has: [{ type: 'query', key: 'tab', value: 'large-woodblocks' }],
        destination: `${exhibitPath}?tab=the-large-woodblocks`,
        permanent: true,
      },
      {
        source: '/in-the-works',
        has: [{ type: 'query', key: 'tab', value: 'printing-the-woodblocks|project-studies' }],
        destination: `${exhibitPath}?tab=the-process`,
        permanent: true,
      },
      { source: '/in-the-works', destination: exhibitPath, permanent: true },
      { source: '/copy-of-commissions-1', destination: exhibitPath, permanent: true },
      { source: '/copy-of-in-the-works', destination: exhibitPath, permanent: true },
      {
        source: '/books',
        has: [{ type: 'query', key: 'tab', value: 'a-tradition-of-devotion' }],
        destination: exhibitPath,
        permanent: true,
      },
      // Old Wix slugs → new clean slugs
      { source: '/abitmore',              destination: '/a-bit-more', permanent: true },
      { source: '/about-3',              destination: '/about', permanent: true },
      { source: `/woodblocks/${yearParam}`, destination: `${printsPath}?year=:year#browse-prints`, permanent: true },
      { source: `/woodblocks/${yearParam}-woodblocks`, destination: `${printsPath}?year=:year#browse-prints`, permanent: true },
      { source: '/2021-woodblocks', destination: `${printsPath}?year=2021#browse-prints`, permanent: true },
      // Misc Wix routes
      { source: '/home',                  destination: '/', permanent: true },
    ]
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      ],
    }]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
  },
}

export default nextConfig
