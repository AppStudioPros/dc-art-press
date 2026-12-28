export type ContactEntry = {
  id: string
  label: string
  visible: boolean
  value: string
}

export type AddressEntry = {
  id: string
  label: string
  visible: boolean
  street: string
  unit: string
  city: string
  region: string
  postalCode: string
  country: string
}

export type SiteSettings = {
  addresses: AddressEntry[]
  phones: ContactEntry[]
  emails: ContactEntry[]
  socials: ContactEntry[]
}

export type HomeSlide = {
  id: string
  visible: boolean
  src: string
  title: string
  alt: string
  heading: string
  body: string
  focalX: number
  focalY: number
}

export type HomeImages = { slides: HomeSlide[] }

export const defaultSettings: SiteSettings = {
  addresses: [{
    id: 'mail', label: 'Mailing Address', visible: true,
    street: '1685 S Colorado Boulevard', unit: 'UPS Box S-162',
    city: 'Denver', region: 'Colorado', postalCode: '80222', country: 'US',
  }],
  phones: [{ id: 'studio-phone', label: 'Studio phone', visible: true, value: '303 956-2994' }],
  emails: [{ id: 'studio-email', label: 'Email', visible: true, value: 'Leon@DCArtPress.com' }],
  socials: [{ id: 'instagram', label: 'Instagram', visible: true, value: 'https://www.instagram.com/dcartpress2/' }],
}

export const defaultHomeImages: HomeImages = { slides: [
  {
    id: 'winter-creek', src: '/images/hero-slide-1.jpg', title: 'Snowy Winter Creek',
    alt: 'Snowy winter creek landscape — woodblock print by Leon Loughridge',
    heading: 'A Passion For Woodblocks',
    body: 'I love developing my quick watercolor sketches into full stories with my woodblocks.',
    visible: true, focalX: 50, focalY: 50,
  },
  {
    id: 'winter-pines', src: '/images/hero-slide-2.jpg', title: 'Winter Pine Forest at Sunset',
    alt: 'Winter pine forest sunset — woodblock print by Leon Loughridge',
    heading: 'Welcome to Dry Creek Art Press', body: 'Woodblocks and Editioned Books by Leon Loughridge.',
    visible: true, focalX: 50, focalY: 50,
  },
] }

export function visible<T extends { visible: boolean }>(items: T[]): T[] {
  return items.filter(item => item.visible)
}

export function addressLines(address: AddressEntry) {
  const town = [address.city, address.region].filter(Boolean).join(', ')
  return [address.street, address.unit, [town, address.postalCode].filter(Boolean).join(' '),
    address.country === 'US' ? '' : address.country].filter(Boolean)
}

export function phoneHref(value: string) {
  const [number, extension] = value.trim().split(/\s*(?:ext\.?|x)\s*/i)
  const digits = number.replace(/\D/g, '')
  return 'tel:' + (number.startsWith('+') ? '+' : '') + digits + (extension ? ';ext=' + extension : '')
}

export function socialUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password && !!url.hostname
  } catch {
    return false
  }
}

export function imageUrl(value: string) {
  const local = /^\/(?:images|api\/media)\/[\w./%~-]+(?:\?[^\s]*)?$/.test(value)
  return (local && !value.includes('..')) || socialUrl(value)
}

function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function string(value: unknown, limit: number, required = true): value is string {
  return typeof value === 'string' && value.length <= limit && (!required || value.trim().length > 0) && !/[\u0000-\u001f]/.test(value)
}

function validRows(value: unknown): value is Record<string, unknown>[] {
  if (!Array.isArray(value) || value.length > 50) return false
  const ids = new Set<string>()
  return value.every(row => {
    if (!object(row) || !string(row.id, 100) || ids.has(row.id) || typeof row.visible !== 'boolean') return false
    ids.add(row.id)
    return true
  })
}

export function validateSiteContent(kind: 'settings' | 'home-images', data: unknown): string | null {
  if (!object(data)) return 'The saved content is invalid.'
  if (kind === 'home-images') {
    if (!validRows(data.slides)) return 'Use up to 50 distinct slides.'
    for (const slide of data.slides) {
      if (!string(slide.src, 2048) || !imageUrl(slide.src)) return 'Choose an image for every slide.'
      if (!string(slide.title, 180) || !string(slide.alt, 500)) return 'Enter an artwork title and image description on every slide.'
      if (!string(slide.heading, 180, false) || (typeof slide.body !== 'string' || slide.body.length > 700 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(slide.body))) return 'Check the heading and description lengths.'
      if (![slide.focalX, slide.focalY].every(value => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100)) return 'Choose a focal point inside each image.'
    }
    return null
  }

  for (const group of ['addresses', 'phones', 'emails', 'socials'] as const) {
    const entries = data[group]
    if (!validRows(entries)) return 'Use up to 50 distinct entries in each group.'
    for (const row of entries) {
      if (!string(row.label, 100)) return 'Give each entry a short label.'
      if (group === 'addresses') {
        if (!string(row.street, 200) || !string(row.unit, 200, false) || !string(row.city, 120) ||
            !string(row.region, 100, false) || !string(row.postalCode, 30, false) || !string(row.country, 2) ||
            !/^[A-Z]{2}$/.test(row.country)) return 'Check the address, city and two-letter country code.'
      } else {
        if (!string(row.value, group === 'socials' ? 2048 : 254)) return 'Enter a value for each contact.'
        if (group === 'phones' && !/^\+?[\d\s().-]+(?:\s*(?:ext\.?|x)\s*\d{1,8})?$/i.test(row.value)) return 'Enter a valid phone number.'
        if (group === 'phones' && !/^tel:\+?\d{5,18}(?:;ext=\d{1,8})?$/.test(phoneHref(row.value))) return 'Check the number of digits in each phone number.'
        if (group === 'emails' && !/^[^\s@?&#/]+@[^\s@?&#/]+\.[^\s@?&#/]+$/.test(row.value)) return 'Enter a valid public email address.'
        if (group === 'socials' && !socialUrl(row.value)) return 'Enter a full HTTPS URL for every social link.'
      }
    }
  }
  return null
}
