export const bookTabs = ['Editioned Books', 'Small Editions', 'Exhibit Catalogs', 'Commissions'] as const

export const bookCategories = {
  'small-editions': { title: 'Small Edition Books', canonical: '/books?tab=small-editions' },
  'exhibit-catalogs': { title: 'Exhibit Catalogs', canonical: '/books?tab=exhibit-catalogs' },
  commissions: { title: 'Commissions', canonical: '/books?tab=commissions' },
}
