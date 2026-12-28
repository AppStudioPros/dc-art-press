import { NextRequest } from 'next/server'
import sharp from 'sharp'
import { currentMember, studioSession } from '@/lib/cms/server'

export async function POST(req: NextRequest) {
  const host = req.headers.get('host')
  const origin = req.headers.get('origin')
  const local = /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host || '')
  if (!host || (origin !== 'https://' + host && !(local && origin === 'http://' + host)))
    return Response.json({ error: 'Invalid origin.' }, { status: 403 })
  if (!(await currentMember())) return Response.json({ error: 'Sign in to upload artwork.' }, { status: 403 })
  if (Number(req.headers.get('content-length')) > 4_300_000)
    return Response.json({ error: 'Choose an image under 4 MB.' }, { status: 413 })
  const form = await req.formData().catch(() => null)
  const file = form?.get('file')
  if (!(file instanceof File) || file.size > 4_000_000 || !file.size)
    return Response.json({ error: 'Choose an image under 4 MB.' }, { status: 400 })
  const bytes = Buffer.from(await file.arrayBuffer())
  let output: Buffer
  try {
    const input = sharp(bytes, { limitInputPixels: 35_000_000, failOn: 'error' })
    const { format } = await input.metadata()
    if (!['jpeg', 'png', 'webp', 'avif', 'heif'].includes(format || '')) throw new Error('format')
    output = await input
      .rotate()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 86 })
      .toBuffer()
  } catch {
    return Response.json({ error: 'Choose a supported JPEG, PNG, WebP or AVIF image.' }, { status: 400 })
  }
  const name = crypto.randomUUID() + '.webp'
  const db = await studioSession()
  const { error } = await db.storage
    .from('dc-studio-media')
    .upload(name, output, { contentType: 'image/webp', upsert: false })
  if (error) return Response.json({ error: 'The image could not be saved.' }, { status: 503 })
  return Response.json(
    { url: '/api/media/' + name },
    { status: 201, headers: { 'Cache-Control': 'no-store' } },
  )
}
