import { NextRequest } from 'next/server'

const attempts = new Map<string, { count: number; until: number }>()

function rateLimited(ip: string) {
  const now = Date.now()
  const current = attempts.get(ip)
  if (current && current.until > now) {
    current.count += 1
    return current.count > 5
  }

  // Bound the per-instance cache on long-lived servers.
  if (attempts.size >= 2000) {
    for (const [key, entry] of attempts) {
      if (entry.until <= now) attempts.delete(key)
    }
    if (attempts.size >= 2000) return true
  }
  attempts.set(ip, { count: 1, until: now + 60_000 })
  return false
}

function reject(status: number) {
  return Response.json({ sent: false }, { status })
}

export async function POST(request: NextRequest) {
  const host = request.headers.get('host')
  const origin = request.headers.get('origin')
  if (origin !== `https://${host}` && origin !== `http://${host}`) return reject(403)
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reject(415)
  if (Number(request.headers.get('content-length')) > 32768) return reject(413)

  const body = await request.json().catch(() => null)
  if (!body || body.website) return reject(400)

  const { firstName, lastName, email, message, requestId } = body
  if (![firstName, lastName, email, message, requestId].every(value => typeof value === 'string' && value.trim())) {
    return reject(400)
  }
  if (firstName.length > 80 || lastName.length > 80 || message.length > 5000 ||
      email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
      /[\r\n]/.test(firstName + lastName + email) || !/^[0-9a-f-]{36}$/i.test(requestId)) {
    return reject(400)
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return reject(503)
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'local'
  if (rateLimited(ip)) return reject(429)

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `dc-contact/${requestId}`,
      },
      body: JSON.stringify({
        from: 'Dry Creek Art Press <contact@mail.dcartpress.com>',
        to: ['Leon@DCArtPress.com'],
        reply_to: email,
        subject: 'Inquiry from the DC Art Press website',
        text: `${firstName.trim()} ${lastName.trim()}\n${email}\n\n${message.trim()}`,
      }),
      signal: AbortSignal.timeout(12000),
    })
    if (!result.ok) return reject(result.status === 429 ? 429 : 502)
    const receipt = await result.json()
    if (!receipt?.id) return reject(502)
    return Response.json({ sent: true })
  } catch {
    return reject(503)
  }
}
