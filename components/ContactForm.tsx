'use client'

import { useRef, useState, type FormEvent } from 'react'

export default function ContactForm({ directEmail }: { directEmail?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'limited'>('idle')
  const requestId = useRef('')
  const sending = status === 'sending'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      requestId.current ||= crypto.randomUUID()
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, requestId: requestId.current }),
        signal: AbortSignal.timeout(18000),
      })
      if (response.status === 429) {
        setStatus('limited')
        return
      }
      if (!response.ok || (await response.json()).sent !== true) {
        setStatus('error')
        return
      }
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') return (
    <div role="status" style={{ padding: '2rem', border: '1px solid var(--border)', textAlign: 'center' }}>
      <p style={{ fontFamily: 'var(--font-playfair), serif', color: 'var(--gold)', fontSize: '1.2rem' }}>Thank you!</p>
      <p style={{ fontSize: '0.9rem' }}>Your message has been sent. Leon will be in touch soon.</p>
    </div>
  )

  const inp = {
    width: '100%', padding: '0.6rem 0.75rem', border: '1px solid var(--border)',
    backgroundColor: 'var(--white)', fontFamily: 'inherit', fontSize: '1rem',
    color: 'var(--body-text)', marginBottom: '1rem', boxSizing: 'border-box' as const,
  }
  const lbl = { display: 'block', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: 'var(--body-text)', marginBottom: '0.3rem' }

  return (
    <form method="post" onSubmit={submit} aria-busy={sending} onInput={() => {
      requestId.current = ''
      setStatus('idle')
    }}>
      <input name="website" type="text" tabIndex={-1} hidden autoComplete="off" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
        <div>
          <label htmlFor="firstName" style={lbl}>First Name</label>
          <input id="firstName" name="firstName" autoComplete="given-name" style={inp} required maxLength={80} pattern=".*\S.*" readOnly={sending} />
        </div>
        <div>
          <label htmlFor="lastName" style={lbl}>Last Name</label>
          <input id="lastName" name="lastName" autoComplete="family-name" style={inp} required maxLength={80} pattern=".*\S.*" readOnly={sending} />
        </div>
      </div>
      <label htmlFor="email" style={lbl}>Email</label>
      <input id="email" name="email" type="email" autoComplete="email" style={inp} required maxLength={254} readOnly={sending} />
      <label htmlFor="message" style={lbl}>Message</label>
      <textarea id="message" name="message" style={{ ...inp, height: '140px', resize: 'vertical' }} required maxLength={5000} readOnly={sending} />
      {(status === 'error' || status === 'limited') && (
        <p role="alert" style={{ marginBottom: '1rem' }}>
          {status === 'limited' ? 'Please wait a minute and try again' : 'We couldn’t confirm your message. Please try again'}
          {directEmail && <> or <a href={'mailto:' + directEmail} style={{ textDecoration: 'underline' }}>email Leon directly</a></>}.
        </p>
      )}
      <button type="submit" disabled={sending} style={{ backgroundColor: 'var(--note-btn)', color: '#fff', border: 'none', padding: '0.75rem 2rem', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: sending ? 'wait' : 'pointer' }}>
        {sending ? 'Sending…' : 'Send'}
      </button>
    </form>
  )
}
