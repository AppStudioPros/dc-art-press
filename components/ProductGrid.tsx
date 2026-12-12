'use client'

import Image from 'next/image'
import { createContext, useContext, useState, type ReactNode } from 'react'
import { inStockFirst, type Product } from '@/lib/store'
import { woodblockImageAtWidth } from '@/lib/woodblock-images'
import { Purchase } from './Cart'
import ItemPreview from './ItemPreview'

type Catalog = Record<string, Product[] | null>
const CatalogContext = createContext<Catalog>({})

export function CatalogProvider({ catalog, children }: { catalog: Catalog; children: ReactNode }) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>
}

export function useListings(...handles: string[]) {
  const catalog = useContext(CatalogContext)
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

export default function ProductGrid({ products, group, compact, fallback, children }: {
  products: Product[] | null
  group: string
  compact?: boolean
  fallback?: ReactNode
  children?: (product: Product) => ReactNode
}) {
  if (!products) return fallback ?? <p role="status">This collection is temporarily unavailable. Please try again shortly.</p>
  if (!products.length) return <p role="status">There are currently no items in this collection.</p>
  return (
    <div className="art-grid" role="region" aria-label={group}>
      {products.map(product => children ? children(product) : (
        <ProductCard key={product.handle} product={product} group={group} compact={compact} />
      ))}
    </div>
  )
}
