'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { CartButton } from './Cart'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navLinkStyle = {
    color: 'var(--accent)',
    fontFamily: 'var(--font-avenir), sans-serif',
    fontWeight: 300,
    fontSize: '0.85rem',
    letterSpacing: '0.04em',
    textDecoration: 'none',
    padding: '0.25rem 0',
  }

  return (
    <header style={{ backgroundColor: 'var(--white)', borderBottom: '1px solid var(--rule)', position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
      <div className="page-wrap flex items-center justify-between h-[68px]">
        {/* Logo / Wordmark */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <Image
            src="/images/dc-art-press-logo.png"
            alt="DC Art Press — Dry Creek Art Press"
            width={90}
            height={40}
            style={{ objectFit: 'contain' }}
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5">
          <Link href="/" style={navLinkStyle}>Home</Link>
          <Link href="/original-prints-sketches" style={navLinkStyle}>Original Prints &amp; Sketches</Link>

          <Link href="/books" style={navLinkStyle}>Books</Link>
          <Link href="/about" style={navLinkStyle}>About</Link>
          <Link href="/events" style={navLinkStyle}>Events</Link>

          <Link href="/a-bit-more" style={navLinkStyle}>A Bit More</Link>
          <Link href="/contact" style={navLinkStyle}>Contact</Link>
          <Link href="/blog" style={navLinkStyle}>Studio Blog</Link>
        </nav>
        <CartButton onOpen={() => setMobileOpen(false)} />

        {/* Mobile toggle */}
        <button className="lg:hidden" aria-label="Toggle navigation" aria-expanded={mobileOpen} style={{ color: 'var(--accent)', background: 'none', border: 'none' }} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--border)', padding: '1rem 1.5rem' }}>
          {[
            { label: 'Home', href: '/' },
            { label: 'Original Prints & Sketches', href: '/original-prints-sketches' },
            { label: 'Books', href: '/books' },
            { label: 'About', href: '/about' },
            { label: 'Events', href: '/events' },
            { label: 'Publicity', href: '/publicity' },
            { label: 'A Bit More', href: '/a-bit-more' },
            { label: 'Contact', href: '/contact' },
            { label: 'Studio Blog', href: '/blog' },
          ].map(l => (
            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm" style={{ color: 'var(--accent)', borderBottom: '1px solid var(--border)' }}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
