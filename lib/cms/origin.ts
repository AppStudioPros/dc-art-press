import 'server-only'
import { headers } from 'next/headers'
export async function studioOrigin() {
  const values = await headers()
  const host = values.get('host') || ''
  const accepted = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    'www.dcartpress.com',
    'dcartpress.com',
  ]
  if (accepted.includes(host)) return 'https://' + host
  if (process.env.NODE_ENV !== 'production' && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host))
    return 'http://' + host
  return process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : 'https://www.dcartpress.com'
}
