import Image from 'next/image'
import ItemPreview from '@/components/ItemPreview'

type PhotoProps = {
  src: string
  alt: string
  width: number
  height: number
}

export default function BlogPhoto({ src, alt, width, height }: PhotoProps) {
  return (
    <ItemPreview group="Studio Blog" title={alt} src={src} alt={alt}>
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 800px) 88vw, 720px" />
    </ItemPreview>
  )
}
