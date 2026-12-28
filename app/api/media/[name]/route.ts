import { publicStudio, studioSession, currentMember } from '@/lib/cms/server'
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  if (!/^[a-f0-9-]{36}\.webp$/.test(name)) return new Response(null, { status: 404 })
  let result = await publicStudio().storage.from('dc-studio-media').download(name)
  if (result.error && (await currentMember()))
    result = await (await studioSession()).storage.from('dc-studio-media').download(name)
  if (result.error || !result.data)
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'private, no-store' } })
  return new Response(result.data, {
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
