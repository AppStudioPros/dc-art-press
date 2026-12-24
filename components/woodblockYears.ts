export const woodblockYears = [2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015]

export const woodblockSections = [
  { value: '', handle: 'studio-edition-woodblocks', label: 'Studio Editions' },
  { value: 'sacred-ground', handle: 'woodblocks-sacred-ground', label: 'Sacred Ground' },
  ...woodblockYears.map(year => ({ value: String(year), handle: `woodblocks-${year}`, label: String(year) })),
  { value: 'other', handle: 'other-woodblocks', label: 'Other Woodblocks' },
]
