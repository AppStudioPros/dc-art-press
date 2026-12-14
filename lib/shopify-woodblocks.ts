import 'server-only'
import { gunzipSync } from 'node:zlib'
import { connection } from 'next/server'
import { cache } from 'react'
import { localArchive, localStudioEditions, type ArchivePrint, type StudioEdition } from './woodblock-gallery'

const shopifyEndpoint = 'https://txkvn0-kd.myshopify.com/admin/api/2026-10/graphql.json'
const localImagePaths = new Set(localArchive.map(print => print.src))
const fallbackGallery = { archive: localArchive, studio: localStudioEditions, shopifyStudio: false }

type ShopifyImage = { url: string; altText?: string | null }
type Field = { key: string; value: string | null }
type CatalogArtwork = { handle: string; fields: Field[]; image?: ShopifyImage | null }
type CatalogEdition = {
  handle: string
  title: string
  dimensions?: string
  editionSize?: string
  year?: string
  sourceAvailability?: string
  price?: string
  image?: ShopifyImage | null
  description?: string
}
type ReviewSnapshot = { archive: CatalogArtwork[]; studio: CatalogEdition[] }
type Connection<T> = { nodes: T[]; pageInfo: { hasNextPage: boolean; endCursor: string | null } }
type ShopifyArtwork = Omit<CatalogArtwork, 'image'> & {
  image: { reference: { image: ShopifyImage | null } | null } | null
}
type FieldValue = { value: string } | null
type ShopifyEdition = Omit<CatalogEdition, 'image' | 'dimensions' | 'editionSize' | 'year' | 'sourceAvailability' | 'price'> & {
  featuredMedia: { image?: ShopifyImage | null } | null
  dimensions: FieldValue
  editionSize: FieldValue
  year: FieldValue
  sourceAvailability: FieldValue
  priceRangeV2: { minVariantPrice: { amount: string; currencyCode: string } }
}

const archiveQuery = `
  query WoodblockArchive($after: String) {
    metaobjects(type: "woodblock_artwork", first: 75, after: $after) {
      nodes {
        handle
        fields { key value }
        image: field(key: "image") {
          reference { ... on MediaImage { image { url altText } } }
        }
      }
      pageInfo { hasNextPage endCursor }
    }
  }
`

const studioQuery = `
  query WoodblockStudioEditions($after: String) {
    collectionByIdentifier(identifier: { handle: "studio-edition-woodblocks" }) {
      products(first: 25, after: $after) {
        nodes {
          handle
          title
          description
          dimensions: metafield(namespace: "custom", key: "dimensions") { value }
          editionSize: metafield(namespace: "custom", key: "edition_size") { value }
          year: metafield(namespace: "custom", key: "year") { value }
          sourceAvailability: metafield(namespace: "custom", key: "source_availability") { value }
          featuredMedia { ... on MediaImage { image { url altText } } }
          priceRangeV2 { minVariantPrice { amount currencyCode } }
        }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
`

function text(value: string | null | undefined) {
  return typeof value === 'string' ? value.trim() || undefined : undefined
}

function integer(value: string | null | undefined) {
  const normalized = text(value)
  if (!normalized || !/^\d+$/.test(normalized)) return undefined
  const number = Number(normalized)
  return Number.isSafeInteger(number) ? number : undefined
}

function yearNumber(value: string | null | undefined) {
  const year = integer(value)
  return year && year >= 1000 && year <= 9999 ? year : undefined
}

function imageUrl(image: ShopifyImage | null | undefined) {
  if (!image?.url) return undefined

  try {
    const url = new URL(image.url)
    if (url.origin === 'https://cdn.shopify.com' && url.pathname.startsWith('/s/files/') && !url.username && !url.password) {
      return url.href
    }
  } catch {
    return undefined
  }
}

function mapArchive(records: CatalogArtwork[]) {
  return records.flatMap(record => {
    const fields = new Map(record.fields.map(({ key, value }) => [key, value]))
    const title = text(fields.get('title'))
    if (!title) return []

    const imagePath = text(fields.get('image_path'))
    const shopifyImage = imageUrl(record.image)
    const print: ArchivePrint = {
      title,
      src: shopifyImage ?? (localImagePaths.has(imagePath) ? imagePath : undefined),
      imageAlt: shopifyImage ? text(record.image?.altText) : undefined,
      year: yearNumber(fields.get('year')),
      dimensions: text(fields.get('dimensions')),
      technique: text(fields.get('technique')),
      series: text(fields.get('series')),
      note: text(fields.get('note')?.trim().replace(/^Original listing:\s*[^.]+(?:\.|$)\s*/i, '')),
      editionSize: integer(fields.get('edition_size')),
      selected: fields.get('featured') === 'true',
    }
    return [{ print, order: integer(fields.get('sort_order')) ?? Number.MAX_SAFE_INTEGER, handle: record.handle }]
  })
    .sort((a, b) => a.order - b.order || a.handle.localeCompare(b.handle))
    .map(({ print }) => print)
}

function normalizeTitle(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function studioAvailability(value: string | undefined) {
  const source = text(value)?.toLowerCase().replace(/[^a-z]/g, '')
  if (source === 'listedforsale' || source === 'available' || source === 'instock') return 'Available'
  if (source === 'outofstock' || source === 'soldout') return 'Out of Stock'
  return 'Availability to confirm'
}

function mapStudio(records: CatalogEdition[]) {
  const editions = new Map<string, StudioEdition>()

  for (const record of records) {
    const title = text(record.title)
    if (!title) continue
    const editionSize = integer(record.editionSize)
    const price = Number(text(record.price))
    editions.set(normalizeTitle(title), {
      title,
      dims: text(record.dimensions) ?? '',
      edition: editionSize ? `Ed. ${editionSize}` : '',
      year: yearNumber(record.year),
      price: Number.isFinite(price) && price > 0 ? price : null,
      status: studioAvailability(record.sourceAvailability),
      img: imageUrl(record.image),
      imageAlt: text(record.image?.altText),
      description: text(record.description),
    })
  }
  if (!editions.size) return []

  const originalOrder = localStudioEditions.map(edition => {
    const key = normalizeTitle(edition.title)
    const updated = editions.get(key)
    editions.delete(key)
    return updated ?? edition
  })
  return [...originalOrder, ...editions.values()]
}

function readSnapshot(value: string): ReviewSnapshot {
  const json = value.startsWith('gzip:')
    ? gunzipSync(Buffer.from(value.slice(5), 'base64'), { maxOutputLength: 500_000 }).toString('utf8')
    : value

  const snapshot: ReviewSnapshot = JSON.parse(json)
  if (!Array.isArray(snapshot.archive) || !Array.isArray(snapshot.studio)) {
    throw new Error('Invalid Woodblocks review snapshot')
  }
  return snapshot
}

async function queryShopify<T>(token: string, query: string, after: string | null, signal: AbortSignal): Promise<T> {
  const response = await fetch(shopifyEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': token },
    body: JSON.stringify({ query, variables: { after } }),
    cache: 'no-store',
    redirect: 'error',
    signal,
  })
  if (!response.ok) throw new Error('Shopify Admin request failed')

  const result: { data?: T; errors?: unknown[] } = await response.json()
  if (!result.data || result.errors?.length) throw new Error('Shopify Admin returned an error')
  return result.data
}

async function readPages<T>(loadPage: (after: string | null) => Promise<Connection<T> | null>) {
  const nodes: T[] = []
  let after: string | null = null

  do {
    const page = await loadPage(after)
    if (!page) break
    nodes.push(...page.nodes)
    if (!page.pageInfo.hasNextPage) break
    if (!page.pageInfo.endCursor || page.pageInfo.endCursor === after) {
      throw new Error('Invalid Shopify page cursor')
    }
    after = page.pageInfo.endCursor
  } while (after)

  return nodes
}

async function fetchArchive(token: string, signal: AbortSignal) {
  const nodes = await readPages(async after => {
    const data = await queryShopify<{ metaobjects: Connection<ShopifyArtwork> }>(token, archiveQuery, after, signal)
    return data.metaobjects
  })
  return nodes.map(({ handle, fields, image }) => ({ handle, fields, image: image?.reference?.image }))
}

async function fetchStudio(token: string, signal: AbortSignal) {
  const nodes = await readPages(async after => {
    const data = await queryShopify<{ collectionByIdentifier: { products: Connection<ShopifyEdition> } | null }>(
      token, studioQuery, after, signal,
    )
    return data.collectionByIdentifier?.products ?? null
  })
  return nodes.map(({ handle, title, description, dimensions, editionSize, year, sourceAvailability, featuredMedia, priceRangeV2 }) => ({
    handle,
    title,
    description,
    dimensions: dimensions?.value,
    editionSize: editionSize?.value,
    year: year?.value,
    sourceAvailability: sourceAvailability?.value,
    image: featuredMedia?.image,
    price: priceRangeV2.minVariantPrice.currencyCode === 'USD' ? priceRangeV2.minVariantPrice.amount : undefined,
  }))
}

export const getWoodblockGallery = cache(async () => {
  if (process.env.VERCEL_ENV !== 'preview') return fallbackGallery

  const token = process.env.SHOPIFY_WOODBLOCK_ADMIN_TOKEN
  const snapshot = process.env.WOODBLOCKS_REVIEW_SNAPSHOT
  if (!token && !snapshot) return fallbackGallery

  // Keep draft content out of build artifacts and use Vercel's protected preview at request time.
  await connection()

  let archive: ArchivePrint[] = []
  let studio: StudioEdition[] = []
  if (token) {
    const signal = AbortSignal.timeout(8_000)
    const [liveArchive, liveStudio] = await Promise.allSettled([
      fetchArchive(token, signal).then(mapArchive),
      fetchStudio(token, signal).then(mapStudio),
    ])
    if (liveArchive.status === 'fulfilled') archive = liveArchive.value
    if (liveStudio.status === 'fulfilled') studio = liveStudio.value
    if (liveArchive.status === 'rejected' || liveStudio.status === 'rejected') {
      console.warn('Woodblocks Shopify preview request failed. Using the available gallery fallback.')
    }
  }

  if (snapshot && (!archive.length || !studio.length)) {
    try {
      const review = readSnapshot(snapshot)
      if (!archive.length) archive = mapArchive(review.archive)
      if (!studio.length) studio = mapStudio(review.studio)
    } catch {
      console.warn('Could not read the Woodblocks review snapshot.')
    }
  }

  return {
    archive: archive.length ? archive : localArchive,
    studio: studio.length ? studio : localStudioEditions,
    shopifyStudio: Boolean(studio.length),
  }
})
