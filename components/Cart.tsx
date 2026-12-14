'use client'

import Image from 'next/image'
import { ShoppingCart, X } from 'lucide-react'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { emptyCart, money, type CartResponse, type Product } from '@/lib/store'
import styles from './Cart.module.css'

type Command = { action: 'add' | 'update' | 'remove'; variant: string; quantity?: number }
  | { action: 'checkout'; subtotal: number; lines: [string, number][] }

const CartContext = createContext<{
  busy: boolean
  count: number
  open: () => void
  add: (id: string) => void
} | null>(null)

function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('Missing CartProvider')
  return cart
}

export function CartButton({ onOpen }: { onOpen: () => void }) {
  const { count, open } = useCart()
  return (
    <button type="button" aria-label={`Shopping cart, ${count} items`} className={styles.icon}
      onClick={() => { onOpen(); open() }}>
      <ShoppingCart size={20} />
      {count > 0 && <span>{count}</span>}
    </button>
  )
}

export function Purchase({ product, initialId, onSelect }: {
  product: Product
  initialId?: string
  onSelect?: (id: string) => void
}) {
  const { add, busy } = useCart()
  const [id, setId] = useState(initialId)
  const { soldOut, variants, title } = product
  if (soldOut) return <p className="sold-out">Sold out</p>
  const selected = variants.find(v => v.id === id && v.available) ?? variants.find(v => v.available)
  if (!selected) return null
  return (
    <div className={styles.purchase}>
      {variants.length > 1 ? (
        <label>
          {product.option === 'Title' ? 'Choose a title' : product.option}
          <select aria-label={`Options for ${title}`} value={selected.id} onChange={event => {
            setId(event.target.value)
            onSelect?.(event.target.value)
          }}>
            {variants.map(option => (
              <option key={option.id} value={option.id} disabled={!option.available}>
                {option.name}{!option.available && ' (Sold out)'}
              </option>
            ))}
          </select>
        </label>
      ) : selected.name && <p>{selected.name}</p>}
      <p className="price">{money(selected.price)}</p>
      <button className="buy-btn" type="button" disabled={busy} onClick={() => add(selected.id)}>Add to cart</button>
    </div>
  )
}

export function CartProvider({ children }: { children: ReactNode }) {
  const drawer = useRef<HTMLDialogElement>(null)
  const pending = useRef(false)
  const [cart, setCart] = useState(emptyCart)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const count = cart.lines.reduce((sum, line) => sum + line.quantity, 0)

  const refresh = useCallback(async (command?: Command) => {
    if (pending.current) return
    pending.current = true
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch('/api/cart', command ? {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(command),
      } : { cache: 'no-store' })
      if (!response.ok) throw new Error('Cart unavailable')
      const result: CartResponse = await response.json()
      if (result.cart) setCart(result.cart)
      if (result.message) setMessage(result.message)
      if (result.checkoutUrl) window.location.assign(result.checkoutUrl)
    } catch {
      setMessage('We couldn’t refresh your cart. Please reopen it to try again.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }, [])

  useEffect(() => {
    const update = () => { void refresh() }
    const timer = window.setTimeout(update, 0)
    window.addEventListener('pageshow', update)
    window.addEventListener('focus', update)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pageshow', update)
      window.removeEventListener('focus', update)
    }
  }, [refresh])

  function open() {
    drawer.current?.showModal()
    void refresh()
  }

  function add(variant: string) {
    drawer.current?.showModal()
    void refresh({ action: 'add', variant })
  }

  return (
    <CartContext.Provider value={{ busy, count, open, add }}>
      {children}
      <dialog ref={drawer} className={styles.drawer} aria-labelledby="cart-heading"
        onClick={event => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) {
            drawer.current?.close()
          }
        }}>
        <div className={styles.header}>
          <h2 id="cart-heading">Your cart</h2>
          <button aria-label="Close cart" type="button" onClick={() => drawer.current?.close()}><X size={22} /></button>
        </div>
        <div className={styles.items} aria-busy={busy}>
          {cart.lines.length === 0 && !busy && !message && <p>Your cart is empty.</p>}
          {cart.lines.map(({ id, title, edition, image, quantity, total, available }) => (
            <div className={styles.line} key={id}>
              {image && <Image alt="" src={image} width={74} height={86} unoptimized />}
              <div className={styles.info}>
                <h3>{title}</h3>
                {edition && <p>{edition}</p>}
                {!available && <p>Sold out</p>}
                <div className={styles.quantity}>
                  <button type="button" disabled={busy || quantity <= 1} aria-label={`Decrease quantity of ${title}`}
                    onClick={() => refresh({ action: 'update', variant: id, quantity: quantity - 1 })}>−</button>
                  <span>{quantity}</span>
                  <button type="button" disabled={busy || !available || quantity >= 999} aria-label={`Increase quantity of ${title}`}
                    onClick={() => refresh({ action: 'update', variant: id, quantity: quantity + 1 })}>+</button>
                </div>
                <button type="button" className={styles.remove} disabled={busy}
                  onClick={() => refresh({ action: 'remove', variant: id })}>Remove</button>
              </div>
              <span>{money(total)}</span>
            </div>
          ))}
        </div>
        <div role="status">{busy ? 'Updating cart…' : message}</div>
        {count > 0 && (
          <>
            <div className={styles.subtotal}><span>Subtotal</span><span>{money(cart.subtotal)}</span></div>
            <p>Shipping and taxes calculated at checkout.</p>
            <button type="button" className={styles.checkout} disabled={busy || cart.lines.some(line => !line.available)}
              onClick={() => refresh({
                action: 'checkout', subtotal: cart.subtotal, lines: cart.lines.map(line => [line.id, line.quantity]),
              })}>Checkout</button>
          </>
        )}
        <button className={styles.continue} type="button" onClick={() => drawer.current?.close()}>Continue shopping</button>
      </dialog>
    </CartContext.Provider>
  )
}
