import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { cents, shop, storefront, type Money } from '@/lib/shopify'
import { emptyCart, type CartResponse } from '@/lib/store'

const cookie = 'dc_shop_cart'
const fields = `
  fragment Basket on Cart {
    id checkoutUrl
    cost { subtotalAmount { amount currencyCode } }
    lines(first: 250) {
      pageInfo { hasNextPage }
      nodes {
        id quantity cost { totalAmount { amount currencyCode } }
        merchandise {
          ... on ProductVariant {
            id title availableForSale price { amount currencyCode }
            image { url(transform: { maxWidth: 160 }) }
            product { title }
          }
        }
      }
    }
  }
`
const read = `query ReadCart($id: ID!) { cart(id: $id) { ...Basket } } ${fields}`
const payload = 'cart { ...Basket } userErrors { message } warnings { code }'
const operations = {
  create: `mutation Create($line: CartLineInput!) {
    cartCreate(input: { lines: [$line] }) { ${payload} }
  } ${fields}`,
  add: `mutation Add($id: ID!, $line: CartLineInput!) {
    cartLinesAdd(cartId: $id, lines: [$line]) { ${payload} }
  } ${fields}`,
  update: `mutation Update($id: ID!, $line: CartLineUpdateInput!) {
    cartLinesUpdate(cartId: $id, lines: [$line]) { ${payload} }
  } ${fields}`,
  remove: `mutation Remove($id: ID!, $lineId: ID!) {
    cartLinesRemove(cartId: $id, lineIds: [$lineId]) { ${payload} }
  } ${fields}`,
}

type Basket = {
  id: string
  checkoutUrl: string
  cost: { subtotalAmount: Money }
  lines: {
    pageInfo: { hasNextPage: boolean }
    nodes: {
      id: string
      quantity: number
      cost: { totalAmount: Money }
      merchandise: {
        id: string
        title: string
        product: { title: string }
        image: { url: string } | null
        price: Money
        availableForSale: boolean
      }
    }[]
  }
}
type Mutation = { cart: Basket | null; userErrors: unknown[]; warnings: { code: string }[] }

function respond(data: CartResponse, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } })
}

async function current() {
  const jar = await cookies()
  const id = jar.get(cookie)?.value
  if (!id) return null
  const { cart } = await storefront<{ cart: Basket | null }>(read, { id })
  if (!cart) jar.delete({ name: cookie, path: '/api/cart' })
  return cart
}

function summary(cart: Basket | null) {
  if (!cart) return emptyCart
  if (cart.lines.pageInfo.hasNextPage) throw new Error('Incomplete cart')
  return {
    subtotal: cents(cart.cost.subtotalAmount),
    lines: cart.lines.nodes.map(({ quantity, cost, merchandise }) => ({
      id: merchandise.id,
      title: merchandise.product.title,
      edition: merchandise.title === 'Default Title' ? '' : merchandise.title,
      image: merchandise.image?.url,
      quantity,
      total: cents(cost.totalAmount),
      available: merchandise.availableForSale && cents(merchandise.price) > 0,
    })),
  }
}

function unavailable() {
  return respond({ message: 'Your cart could not be refreshed. Please try again.' }, 503)
}

export async function GET() {
  try {
    return respond({ cart: summary(await current()) })
  } catch {
    return unavailable()
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if ((origin !== `https://${host}` && origin !== `http://${host}`) ||
      !request.headers.get('content-type')?.startsWith('application/json')) {
    return respond({}, 403)
  }
  const body = await request.json().catch(() => null)
  if (!body || !['add', 'update', 'remove', 'checkout'].includes(body.action)) return respond({}, 400)
  const { action, variant, quantity } = body

  try {
    const basket = await current()
    const cart = summary(basket)
    if (action === 'checkout') {
      if (!basket || !cart.lines.length || cart.lines.some(line => !line.available) ||
          cart.subtotal !== body.subtotal || JSON.stringify(cart.lines.map(line => [line.id, line.quantity])) !== JSON.stringify(body.lines)) {
        return respond({ cart, message: 'Your cart has changed. Please review it before checking out.' })
      }
      const url = new URL(basket.checkoutUrl)
      if (url.protocol !== 'https:' || ![shop, 'checkout.shopify.com', 'shop.app'].includes(url.hostname)) return unavailable()
      return respond({ cart, checkoutUrl: url.href })
    }

    if (typeof variant !== 'string' || !/^gid:\/\/shopify\/ProductVariant\/\d+$/.test(variant)) return respond({}, 400)
    const existing = basket?.lines.nodes.find(line => line.merchandise.id === variant)
    const id = basket?.id
    let result: Record<string, Mutation>
    if (action === 'add') {
      const { node } = await storefront<{ node: { availableForSale: boolean; price: Money } | null }>(
        'query Item($id: ID!) { node(id: $id) { ... on ProductVariant { availableForSale price { amount currencyCode } } } }',
        { id: variant },
      )
      if (!node?.availableForSale || cents(node.price) <= 0) {
        return respond({ cart, message: 'This item is no longer available.' })
      }
      if (!existing && cart.lines.length >= 250) return respond({ cart, message: 'Your cart is full.' })
      result = await storefront(id ? operations.add : operations.create, { id, line: { merchandiseId: variant, quantity: 1 } })
    } else if (!existing) {
      return respond({ cart, message: 'Your cart has changed. Please review it.' })
    } else if (action === 'remove') {
      result = await storefront(operations.remove, { id, lineId: existing.id })
    } else {
      if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 999) return respond({}, 400)
      result = await storefront(operations.update, { id, line: { id: existing.id, quantity } })
    }
    const change = Object.values(result)[0]
    if (!change.cart || change.userErrors.length) {
      return respond({ cart: summary(await current()), message: 'That item could not be updated. Please check availability.' })
    }
    const jar = await cookies()
    jar.set(cookie, change.cart.id, {
      httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/cart', maxAge: 86400 * 10,
    })
    const message = change.warnings.length ? 'Your cart reflects the quantity currently available.' : undefined
    return respond({ cart: summary(change.cart), message })
  } catch {
    return unavailable()
  }
}
