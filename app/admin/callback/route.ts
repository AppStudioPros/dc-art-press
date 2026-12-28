import { NextResponse, NextRequest } from 'next/server'
import { studioSession } from '@/lib/cms/server'
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code')
  const token = req.nextUrl.searchParams.get('token_hash')
  const db = await studioSession()
  const result = code
    ? await db.auth.exchangeCodeForSession(code)
    : token
      ? await db.auth.verifyOtp({ token_hash: token, type: 'email' })
      : null
  let path = '/admin/login?verification=failed'
  if (result && !result.error) {
    const { data } = await db.rpc('dc_me')
    if (data) path = '/admin/account'
    else {
      await db.auth.signOut({ scope: 'local' })
      path = '/admin/login?verification=denied'
    }
  }
  return NextResponse.redirect(new URL(path, req.url), {
    headers: { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer' },
  })
}
