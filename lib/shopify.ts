import 'server-only'
import { unstable_cache } from 'next/cache'
import { cache } from 'react'
import { inStockFirst, type Product } from './store'

export const shop = 'txkvn0-kd.myshopify.com'

class StorefrontError extends Error {
  constructor(message: string, readonly retryable = false, readonly retryAfterMs = 0) {
    super(message)
  }
}

export async function storefront<T>(query: string, variables: Record<string, unknown>, timeoutMs = 12000): Promise<T> {
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN
  if (!token) throw new StorefrontError('Storefront unavailable')
  const response = await fetch(`https://${shop}/api/2026-10/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': token },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(timeoutMs),
    cache: 'no-store',
  })
  if (!response.ok) {
    const status = response.status
    const retryable = status === 408 || status === 429 || status >= 500
    const retryAfter = response.headers.get('retry-after') ?? ''
    const delay = Number.isFinite(Number(retryAfter))
      ? Number(retryAfter) * 1000
      : Date.parse(retryAfter) - Date.now()
    await response.body?.cancel()
    throw new StorefrontError(`HTTP ${status}`, retryable, delay || (status === 429 ? 1000 : 0))
  }
  const result = await response.json()
  if (result.errors?.length) {
    const transient = result.errors.every((error: { extensions?: { code?: string } }) =>
      ['THROTTLED', 'INTERNAL_SERVER_ERROR'].includes(error.extensions?.code ?? ''),
    )
    throw new StorefrontError(transient ? 'Shopify busy' : 'Query failed', transient, 1000)
  }
  if (!result.data) throw new StorefrontError('Missing Shopify data')
  return result.data
}

// Share four network slots across catalog refreshes in this worker, including pagination.
const waiting: Array<() => void> = []
let active = 0

async function catalogRequest<T>(query: string, variables: Record<string, unknown>, deadline: number) {
  if (active < 4) active++
  else await new Promise<void>(resolve => waiting.push(resolve))
  try {
    const remaining = deadline - Date.now()
    if (remaining <= 0) throw new StorefrontError('Catalog request timed out')
    return await storefront<T>(query, variables, Math.min(4000, remaining))
  } finally {
    const next = waiting.shift()
    if (next) next()
    else active--
  }
}

// Only retry reads. A dropped connection can happen after a cart mutation succeeded.
async function catalogQuery<T>(collection: string, query: string, variables: Record<string, unknown>): Promise<T> {
  const deadline = Date.now() + 12000
  for (let attempt = 1; ; attempt++) {
    try {
      return await catalogRequest<T>(query, variables, deadline)
    } catch (error) {
      if (!(error instanceof Error)) throw error
      const cause = error.cause as { code?: string } | undefined
      const reason = error instanceof StorefrontError ? error.message : cause?.code ?? error.name
      const transient = error instanceof StorefrontError
        ? error.retryable
        : error instanceof TypeError || error.name === 'TimeoutError'
      const backoff = 200 * 2 ** (attempt - 1) + Math.random() * 150
      const delay = Math.max(backoff, error instanceof StorefrontError ? error.retryAfterMs : 0)
      if (!transient || attempt >= 3 || Date.now() + delay >= deadline) {
        throw new Error(`Shopify collection ${collection} failed on attempt ${attempt}: ${reason}`)
      }
      console.warn('Retrying Shopify catalog read', { collection, handle: variables.handle, attempt, reason })
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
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

async function product(listing: Listing, collection: string): Promise<Product> {
  const { handle, title, featuredImage } = listing
  let page = listing.variants
  const options = [...page.nodes]
  while (page.pageInfo.hasNextPage) {
    const data = await catalogQuery<{ product: { variants: Page<ShopifyVariant> } }>(
      collection, variantQuery, { handle, after: page.pageInfo.endCursor },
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

async function readListings(handle: string): Promise<Product[] | null> {
  const listings: Listing[] = []
  let after: string | null = null
  do {
    const data = await catalogQuery<{ collection: { products: Page<Listing> } | null }>(
      handle, collectionQuery, { handle, after },
    )
    if (data.collection === null) return null
    const page: Page<Listing> = data.collection.products
    listings.push(...page.nodes)
    after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null
  } while (after)
  return inStockFirst(await Promise.all(listings.map(listing => product(listing, handle))))
}

// Cache complete collections so a failed refresh keeps the last successful set of
// products and variants. Concurrent visitors can share the same upstream read.
const pending = new Map<string, Promise<Product[] | null>>()
const cachedCollection = unstable_cache(async (handle: string) => {
  let request = pending.get(handle)
  if (!request) {
    request = readListings(handle).finally(() => pending.delete(handle))
    pending.set(handle, request)
  }
  return request
}, [shop, 'collections-v1'], { revalidate: 60 })

export const collection = cache(async (handle: string) => {
  try {
    return await cachedCollection(handle)
  } catch (error) {
    // On a cold miss, isolate this collection without caching an outage as an empty result.
    console.error('Shopify listings unavailable', handle, error instanceof Error ? error.message : '')
    return null
  }
})
