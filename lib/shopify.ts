import 'server-only'
import { cache } from 'react'
import { inStockFirst, type Product } from './store'

export const shop = 'txkvn0-kd.myshopify.com'

export async function storefront<T>(query: string, variables: Record<string, unknown>, catalog = false): Promise<T> {
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN
  if (!token) throw new Error('Storefront unavailable')
  const response = await fetch(`https://${shop}/api/2026-10/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': token },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(12000),
    ...(catalog ? { next: { revalidate: 60 } } : { cache: 'no-store' }),
  })
  if (!response.ok) throw new Error(`Storefront returned ${response.status}`)
  const result = await response.json()
  if (result.errors?.length || !result.data) throw new Error('Storefront query failed')
  return result.data
}

export type Money = { amount: string; currencyCode: string }

export function cents(price: Money) {
  if (price.currencyCode !== 'USD' || !Number.isFinite(Number(price.amount))) throw new Error('Unexpected price')
  return Math.round(Number(price.amount) * 100)
}

type Page<T> = { nodes: T[]; pageInfo: { hasNextPage: boolean; endCursor: string } }
type ShopifyVariant = {
  id: string
  title: string
  availableForSale: boolean
  price: Money
  selectedOptions: { name: string }[]
}

type Listing = {
  handle: string
  title: string
  descriptionHtml: string
  featuredImage?: { url: string; altText?: string }
  variants: Page<ShopifyVariant>
}

const variants = `
  nodes { id title availableForSale price { amount currencyCode } selectedOptions { name } }
  pageInfo { hasNextPage endCursor }
`

const listingFields = `
  nodes {
    handle title descriptionHtml featuredImage { url altText }
    variants(first: 25) { ${variants} }
  }
  pageInfo { hasNextPage endCursor }
`

const collectionQuery = `
  query Collection($handle: String!, $after: String) {
    collection(handle: $handle) {
      products(first: 80, after: $after, sortKey: COLLECTION_DEFAULT) {
        ${listingFields}
      }
    }
  }
`

const variantQuery = `
  query Options($handle: String!, $after: String!) {
    product(handle: $handle) { variants(first: 100, after: $after) { ${variants} } }
  }
`

const entities: Record<string, string> = {
  amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', rsquo: '’', lsquo: '‘',
  ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', times: '×',
}

// Render Shopify copy as text. Historical catalog entries include migration references.
function description(html: string, title: string) {
  return html.replace(/<br\s*\/?>|<\/(?:p|li|div)>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (match, key: string) => {
      if (!key.startsWith('#')) return entities[key] ?? match
      const code = Number(key.slice(1).replace(/^x/i, '0x'))
      return code <= 0x10ffff ? String.fromCodePoint(code) : ''
    })
    .split('\n').map(line => line.trim().replace(/^Original listing:\s*[^.]*\.?\s*/i, ''))
    .filter(line => line && line.replace(/^["“]|["”]$/g, '') !== title)
    .filter(line => !/source artwork listing|the rebuild|gallery archive|gallery file|gallery caption|^note:|^archive folder|^the archive lists/i.test(line))
    .join('\n')
}

async function product(listing: Listing): Promise<Product> {
  const { handle, title, featuredImage } = listing
  let page = listing.variants
  const options = [...page.nodes]
  while (page.pageInfo.hasNextPage) {
    const data = await storefront<{ product: { variants: Page<ShopifyVariant> } }>(
      variantQuery, { handle, after: page.pageInfo.endCursor }, true,
    )
    page = data.product.variants
    options.push(...page.nodes)
  }
  const choices = options.map(variant => ({
    id: variant.id,
    name: variant.title === 'Default Title' ? '' : variant.title,
    price: cents(variant.price),
    available: variant.availableForSale,
  })).filter(variant => variant.price > 0)
  const copy = description(listing.descriptionHtml, title)
  return {
    handle, title, description: copy,
    image: featuredImage?.url,
    alt: featuredImage?.altText || title,
    option: options[0]?.selectedOptions.map(item => item.name).join(' / '),
    variants: choices,
    soldOut: choices.length > 0 ? !choices.some(v => v.available) : /\bsold out\b/i.test(copy),
  }
}

async function readListings(source: string, getPage: (after: string | null) => Promise<Page<Listing> | null>) {
  try {
    const listings: Listing[] = []
    let after: string | null = null
    do {
      const page = await getPage(after)
      if (!page) return null
      listings.push(...page.nodes)
      after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null
    } while (after)
    return inStockFirst(await Promise.all(listings.map(product)))
  } catch (error) {
    console.error('Shopify listings unavailable', source, error instanceof Error ? error.message : '')
    return null
  }
}

export const collection = cache((handle: string) => readListings(handle, async after => {
  const data = await storefront<{ collection: { products: Page<Listing> } | null }>(
    collectionQuery, { handle, after }, true,
  )
  return data.collection?.products ?? null
}))

// Include individually listed editions whose collection or year has yet to be assigned.
export const woodblockEditions = cache(async () => {
  const listings = await readListings('Woodblock editions', async after => {
    const data = await storefront<{ products: Page<Listing> }>(`
      query WoodblockEditions($after: String) {
        products(first: 80, after: $after, query: "product_type:Woodblock") {
          ${listingFields}
        }
      }
    `, { after }, true)
    return data.products
  })
  return listings?.filter(item => item.variants.length || item.soldOut) ?? null
})
