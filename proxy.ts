import { createServerClient } from '@supabase/ssr'
import { NextRequest, NextResponse } from 'next/server'
import { studioConfig } from '@/lib/cms/config'

export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req })
  const hasSession = req.cookies.getAll().some((c) => c.name.startsWith('dc-studio-session'))
  if (hasSession) {
    const { url, key } = studioConfig()
    const auth = createServerClient(url, key, {
      cookieOptions: {
        name: 'dc-studio-session',
        httpOnly: true,
        sameSite: 'lax',
        secure: req.nextUrl.protocol === 'https:',
      },
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll(changes) {
          changes.forEach(({ name, value }) => req.cookies.set(name, value))
          res = NextResponse.next({ request: req })
          changes.forEach(({ name, value, options }) => res.cookies.set(name, value, options))
        },
      },
    })
    await auth.auth.getUser()
  }
  res.headers.set('Cache-Control', 'private, no-store')
  res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return res
}
export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] }
