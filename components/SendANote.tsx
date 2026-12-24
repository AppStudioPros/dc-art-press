'use client'

import Link from 'next/link'

export default function SendANote() {
  return (
    <Link
      href="/contact#contact-form"
      className="send-a-note"
      style={{
        position: 'fixed',
        top: '50%',
        backgroundColor: 'var(--note-btn)',
        color: '#fff',
        fontSize: '0.7rem',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        textDecoration: 'none',
        zIndex: 50,
        whiteSpace: 'nowrap',
      }}
    >
      Send A Note
    </Link>
  )
}
