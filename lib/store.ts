export type Variant = {
  id: string
  name: string
  price: number
  available: boolean
}

export type Product = {
  handle: string
  title: string
  description: string
  image?: string
  alt?: string
  option?: string
  variants: Variant[]
  soldOut: boolean
}

export type CartLine = {
  id: string
  title: string
  edition: string
  image?: string
  quantity: number
  total: number
  available: boolean
}

export type Cart = {
  lines: CartLine[]
  subtotal: number
}

export type CartResponse = {
  cart?: Cart
  message?: string
  checkoutUrl?: string
}

export const emptyCart: Cart = { lines: [], subtotal: 0 }

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function money(cents: number) {
  return dollars.format(cents / 100).replace(/\.00$/, '')
}

function availability(product: Product) {
  if (product.soldOut) return 2
  return product.variants.length ? 0 : 1
}

export function inStockFirst(products: Product[]) {
  const unique = new Map(products.map(product => [product.handle, product]))
  return [...unique.values()].sort((a, b) => availability(a) - availability(b))
}
