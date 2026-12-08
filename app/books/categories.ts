export const bookTabs = ['Editioned Books', 'Small Editions', 'Exhibit Catalogs', 'A Tradition of Devotion', 'Commissions'] as const

export const bookCategories = {
  'small-editions': { title: 'Small Edition Books', canonical: '/books?tab=small-editions' },
  'exhibit-catalogs': { title: 'Exhibit Catalogs', canonical: '/books?tab=exhibit-catalogs' },
  'a-tradition-of-devotion': { title: 'A Tradition of Devotion', canonical: '/in-the-works' },
  commissions: { title: 'Commissions', canonical: '/commissions' },
}
