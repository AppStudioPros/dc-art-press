'use client'
import { usePathname } from 'next/navigation'
import { CartProvider } from '@/components/Cart'
import Navbar from '@/components/Navbar'
import SendANote from '@/components/SendANote'
export default function SiteFrame({
  children,
  footer,
}: {
  children: React.ReactNode
  footer: React.ReactNode
}) {
  const path = usePathname()
  if (path === '/admin' || path?.startsWith('/admin/')) return <main>{children}</main>
  return (
    <CartProvider>
      <Navbar />
      <main style={{ paddingTop: '70px', minHeight: '60vh' }}>{children}</main>
      {footer}
      <SendANote />
    </CartProvider>
  )
}
