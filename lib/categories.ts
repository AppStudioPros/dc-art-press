export const printTabs = ['Woodblocks', 'Vintage Woodblocks', 'Serigraphs', 'Etchings', 'Watercolors'] as const
export const moreTabs = ['Ephemera', 'Booklets & Publications', 'Collections'] as const
export const aboutTabs = ['About The Studio', 'About The Process', 'Exhibiting Galleries', 'Special Collections'] as const

export function tabSlug(tab: string) {
  return tab.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function tabMetadata(path: string, title: string, tabs: readonly string[], requested?: string | string[]) {
  const selected = tabs.find(tab => tabSlug(tab) === requested)
  if (!selected || selected === tabs[0]) return { title, alternates: { canonical: path } }
  return {
    title: selected,
    alternates: { canonical: `${path}?tab=${tabSlug(selected)}` },
  }
}
