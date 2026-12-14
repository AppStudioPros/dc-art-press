'use client'

import type { ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import styles from './CategoryTabs.module.css'

type Props<T extends string> = {
  tabs: readonly T[]
  label: string
  id: string
  panelId: string
  children: (active: T) => ReactNode
}

function slug(tab: string) {
  return tab.toLowerCase().replaceAll(' ', '-')
}

export default function CategoryTabs<T extends string>({ tabs, label, id, panelId, children }: Props<T>) {
  const requested = useSearchParams().get('tab')
  const active = tabs.find(tab => slug(tab) === requested) ?? tabs[0]

  function select(tab: T) {
    const url = new URL(window.location.href)
    if (tab === tabs[0]) url.searchParams.delete('tab')
    else url.searchParams.set('tab', slug(tab))
    window.history.replaceState(null, '', url)
  }

  return (
    <>
      <div id={id} className={`dc-tabs-nav ${styles.nav}`} role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            key={tab} type="button" role="tab" id={`tab-${slug(tab)}`}
            aria-selected={active === tab} aria-controls={panelId} tabIndex={active === tab ? 0 : -1}
            onClick={() => select(tab)}
            onKeyDown={event => {
              const positions: Record<string, number> = {
                ArrowLeft: (index - 1 + tabs.length) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              }
              const next = positions[event.key]
              if (next === undefined) return
              event.preventDefault()
              document.getElementById(`tab-${slug(tabs[next])}`)?.focus()
              select(tabs[next])
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div id={panelId} role="tabpanel" aria-labelledby={`tab-${slug(active)}`} tabIndex={0}>
        {children(active)}
      </div>
    </>
  )
}
