import { createElement, Fragment, type ReactNode } from 'react'
import Link from 'next/link'
import ItemPreview from '@/components/ItemPreview'
import BlogPhoto from './BlogPhoto'
import { articleTags, isContentUrl, type ArticleNode } from '@/lib/blog/content'

function render(node: ArticleNode, index: number): ReactNode {
  if (typeof node === 'string') return node
  if (!articleTags.includes(node.tag)) return null
  if (node.tag === 'br') return <br key={index} />
  if (node.tag === 'img') {
    if (!isContentUrl(node.src)) return null
    const alt = node.alt ?? ''
    if (node.src.startsWith('/images/') && node.width && node.height) {
      return <BlogPhoto key={index} src={node.src} alt={alt} width={node.width} height={node.height} />
    }
    return <ItemPreview key={index} group="Studio Blog" title={alt} src={node.src} alt={alt}>
      {/* Artwork may be locally archived or uploaded to DC Art Press storage. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={node.src} alt={alt} width={node.width} height={node.height} loading="lazy" decoding="async" />
    </ItemPreview>
  }
  const children = (node.children ?? []).map(render)
  if (node.tag === 'a') return isContentUrl(node.href)
    ? <Link key={index} href={node.href}>{children}</Link>
    : <Fragment key={index}>{children}</Fragment>
  return createElement(node.tag, { key: index }, children)
}

function containsImage(nodes: ArticleNode[], target: string): boolean {
  return nodes.some(node => typeof node !== 'string' && (node.tag === 'img' && node.src === target || containsImage(node.children ?? [], target)))
}

export default function ArticleBody({ nodes, cover, coverAlt }: { nodes: ArticleNode[]; cover?: string; coverAlt?: string }) {
  const featured = cover && isContentUrl(cover) && !containsImage(nodes, cover)
  return <>
    {featured && <figure>{render({ tag: 'img', src: cover, alt: coverAlt }, -1)}</figure>}
    {nodes.map(render)}
  </>
}
