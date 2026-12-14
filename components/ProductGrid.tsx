'use client'

import Image from 'next/image'
import { createContext, useContext, useState, type ReactNode } from 'react'
import { inStockFirst, type Product } from '@/lib/store'
import { woodblockImageAtWidth } from '@/lib/woodblock-images'
import { Purchase } from './Cart'
import ItemPreview from './ItemPreview'
import { GalleryCard } from './GalleryGrid'
import type { GalleryPrint } from '@/lib/print-galleries'

type Catalog = Record<string, Product[] | null>
const CatalogContext = createContext<Catalog>({})

export function CatalogProvider({ catalog, children }: { catalog: Catalog; children: ReactNode }) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>
}

export function useCatalog() {
  return useContext(CatalogContext)
}

export function useListings(...handles: string[]) {
  const catalog = useCatalog()
  if (handles.some(handle => !catalog[handle])) return null
  return inStockFirst(handles.flatMap(handle => catalog[handle] ?? []))
}

export function ProductCard({ product, group, children, details, compact = false }: {
  product: Product
  group: string
  children?: ReactNode
  details?: string
  compact?: boolean
}) {
  const [variant, setVariant] = useState<string>()
  const { title, image, alt, description } = product
  const remote = image?.startsWith('https://')
  const caption = details ?? description.split('\n').find(line => line.length <= 70 && /\d+\s*(?:in\.|["”]|[×x]\s*\d)/.test(line))
  return (
    <div className="art-card product-card">
      <ItemPreview group={group} title={title} src={image} alt={alt} product={product} selectedVariant={variant}
        details={details} description={description}>
        {image && (
          <Image src={remote ? woodblockImageAtWidth(image, 680) : image} alt={alt || title} unoptimized={remote}
            width={310} height={260} style={{ height: compact ? 180 : 'auto', display: 'block' }} />
        )}
        <span className="product-title">{title}</span>
      </ItemPreview>
      {caption && <p className="dims">{caption}</p>}
      {children}
      <Purchase product={product} onSelect={setVariant} />
    </div>
  )
}

export default function ProductGrid({ products, group, compact, fallback, children, gallery = [] }: {
  products: Product[] | null
  group: string
  compact?: boolean
  gallery?: GalleryPrint[]
  fallback?: ReactNode
  children?: (product: Product) => ReactNode
}) {
  const listings = products ?? []
  const live = new Set(listings.filter(item => item.soldOut || item.variants.length).map(item => item.handle))
  const artwork = new Map(gallery.filter(work => !live.has(work.handle)).map(work => [work.handle, work]))
  if (!products && !artwork.size) return fallback ?? <p role="status">This collection is temporarily unavailable. Please try again shortly.</p>
  if (!listings.length && !artwork.size) return <p role="status">There are currently no items in this collection.</p>

  function renderProduct(product: Product) {
    return children ? children(product) : (
      <ProductCard key={product.handle} product={product} group={group} compact={compact} />
    )
  }

  return (
    <div className="art-grid" role="region" aria-label={group}>
      {listings.filter(item => !item.soldOut && !artwork.has(item.handle)).map(renderProduct)}
      {Array.from(artwork.values(), work => (
        <GalleryCard key={work.handle} work={work} group={group} compact={compact} />
      ))}
      {listings.filter(item => item.soldOut).map(renderProduct)}
    </div>
  )
}
