import type { MetadataRoute } from 'next'
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: ['/', '/api/media/'], disallow: ['/api/', '/admin'] }],
    sitemap: 'https://www.dcartpress.com/sitemap.xml',
    host: 'https://www.dcartpress.com',
  }
}
