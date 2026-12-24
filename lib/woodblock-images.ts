export function woodblockImageAtWidth(source: string, width: number) {
  if (source.startsWith('https://')) {
    const url = new URL(source)
    url.searchParams.set('width', String(width))
    return url.toString()
  }

  return `${source.replace('/images/woodblocks/', '/images/woodblock-previews/')}-${width}.webp`
}
