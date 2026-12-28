import 'server-only'
import { cache } from 'react'
import { getPublished } from '@/lib/cms/server'
import { defaultSettings, defaultHomeImages, type SiteSettings, type HomeImages } from './model'

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const record = await getPublished<SiteSettings>('settings', 'site')
  if (!record) return defaultSettings
  return record.data ?? { addresses: [], phones: [], emails: [], socials: [] }
})

export const getHomeImages = cache(async (): Promise<HomeImages> => {
  const record = await getPublished<HomeImages>('home-images', 'site')
  if (!record) return defaultHomeImages
  return record.data ?? { slides: [] }
})
