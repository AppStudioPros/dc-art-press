'use client'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import ItemPreview from '@/components/ItemPreview'
import VintageWoodblocks from '@/components/VintageWoodblocks'
import PageHero from '@/components/PageHero'
import PrintListings from '@/components/PrintListings'
import { WatercolorGallery, WatercolorSketches } from '@/components/WatercolorListings'

const tabs = ['Woodblocks', 'Vintage Woodblocks', 'Serigraphs', 'Etchings', 'Watercolors'] as const

function tabSlug(tab: typeof tabs[number]) {
  return tab.toLowerCase().replace(' ', '-')
}

function WatercolorsTab() {
  return (
    <div>
      <h3 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontSize: '1.3rem', marginBottom: '1rem' }}>Watercolors Gallery</h3>
      <WatercolorGallery />
      <hr className="dc-rule" />
      <h3 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontSize: '1.3rem', margin: '2rem 0 0.5rem' }}>Watercolor Sketches For Sale</h3>
      <p style={{ fontSize: '0.82rem', fontStyle: 'italic', marginBottom: '1.5rem', color: '#777' }}>On-site watercolors from adventures around Colorado and New Mexico. Most are loose sheets without frame or matting.</p>
      <WatercolorSketches group="Watercolor Sketches For Sale" />
    </div>
  )
}

export default function OriginalPrintsContent({ woodblocks }: { woodblocks: ReactNode }) {
  const requestedTab = useSearchParams().get('tab')
  const active = tabs.find(tab => tabSlug(tab) === requestedTab) ?? 'Woodblocks'

  function selectTab(tab: typeof tabs[number]) {
    const url = new URL(window.location.href)
    if (tab === 'Woodblocks') url.searchParams.delete('tab')
    else url.searchParams.set('tab', tabSlug(tab))
    window.history.replaceState(null, '', url)
  }

  return (
    <>
      <PageHero title="Original Prints &amp; Sketches" subtitle="Woodblocks, etchings, serigraphs, and watercolors from the Dry Creek Art Press studio." />

      {/* What is an Original Print? */}
      <div className="page-wrap" style={{ padding: '2.5rem 2rem', borderBottom: '1px solid var(--border)' }}>
        <div className="dc-grid-2">
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-fredericka), serif', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--body-text)', marginBottom: '1.25rem', lineHeight: 1.2 }}>
              What is an<br />Original Print?
            </h2>
            <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 600, fontSize: '0.88rem', color: 'var(--body-text)', marginBottom: '0.5rem' }}>
              As Defined by The Philadelphia Print Shop.
            </p>
            <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.88rem', lineHeight: 1.85, color: 'var(--body-text)' }}>
              An original print is one printed from a matrix on which the design was created by hand and issued as part of the original publishing venture or as part of a connected, subsequent publishing venture. For fine art prints the criteria used is more strict. A fine art print is original only if the artist both conceived and had a direct hand in the production of the print. An original print should be distinguished from a reproduction, which is produced photo-mechanically, and from a restrike, which is produced as part of a later, unconnected publishing venture.
            </p>
            <Link href="/process" style={{ marginTop: '1rem', textDecoration: 'underline' }}>See Leon’s printmaking process</Link>
          </div>
          <ItemPreview group="Original Prints & Sketches" title="Carving a woodblock" src="/images/process/carving-passing-through.jpg" alt="Leon Loughridge carving a woodblock at Dry Creek Art Press">
            <Image
              src="/images/process/carving-passing-through.jpg"
              alt="Leon Loughridge carving a woodblock at Dry Creek Art Press"
              width={540}
              height={400}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </ItemPreview>
        </div>
      </div>

      <div className="page-wrap" style={{ padding: '2rem' }}>
        {/* Tab nav */}
        <div id="browse-prints" className="dc-tabs-nav" role="tablist" aria-label="Print categories" style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: '2.5rem', flexWrap: 'wrap', scrollMarginTop: '85px' }}>
          {tabs.map((tab, i) => (
            <button key={tab} type="button" role="tab" id={`tab-${tabSlug(tab)}`}
              aria-selected={active === tab} aria-controls="print-panel" tabIndex={active === tab ? 0 : -1}
              onClick={() => selectTab(tab)}
              onKeyDown={event => {
                const positions: Record<string, number> = {
                  ArrowLeft: (i - 1 + tabs.length) % tabs.length,
                  ArrowRight: (i + 1) % tabs.length,
                  Home: 0,
                  End: tabs.length - 1,
                }
                const next = positions[event.key]
                if (next === undefined) return
                event.preventDefault()
                document.getElementById(`tab-${tabSlug(tabs[next])}`)?.focus()
                selectTab(tabs[next])
              }}
              style={{
              background: 'none', border: 'none',
              borderBottom: active === tab ? '2px solid var(--accent)' : '2px solid transparent',
              padding: '0.75rem 1.5rem', cursor: 'pointer',
              fontFamily: 'var(--font-avenir), sans-serif',
              fontSize: '0.78rem', fontWeight: active === tab ? 700 : 400,
              letterSpacing: '0.1em', textTransform: 'uppercase' as const,
              color: active === tab ? 'var(--accent)' : 'var(--body-text)',
              marginBottom: '-1px', transition: 'all 0.2s',
            }}>{tab}</button>
          ))}
        </div>

        <div id="print-panel" role="tabpanel" aria-labelledby={`tab-${tabSlug(active)}`} tabIndex={0}>
          {active === 'Woodblocks' && woodblocks}
          {active === 'Vintage Woodblocks' && <VintageWoodblocks />}

          {/* Serigraphs */}
          {active === 'Serigraphs' && (
            <div>
              <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, maxWidth: '640px', marginBottom: '0.5rem', color: 'var(--body-text)' }}>
                I create serigraphs from ink-drawn transparencies that I transfer to screens. Each color in the design gets its own transparency and screen. I pull all the prints by hand in small editions.
              </p>
              <p style={{ fontSize: '0.82rem', fontStyle: 'italic', color: '#888', marginBottom: '2rem' }}>Note: Some prints are gallery sales only and may not be available through this site.</p>
              <hr className="dc-rule" />
              <PrintListings category="Serigraphs" />
            </div>
          )}

          {/* Etchings */}
          {active === 'Etchings' && (
            <div>
              <div className="dc-grid-2-sm" style={{ marginBottom: '2rem' }}>
                <div>
                  <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, marginBottom: '1rem', color: 'var(--body-text)' }}>
                    I start by incising an image into a metal plate. I press ink into the incised lines, wipe the surface clean, and align damp paper with the plate before running it through the etching press. The pressure pushes the paper into the lines, transferring the ink to create the finished print.
                  </p>
                  <p style={{ fontFamily: 'var(--font-avenir), sans-serif', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, color: 'var(--body-text)' }}>
                    Intaglio printing is one of the oldest printmaking techniques, dating back to the 15th century.
                  </p>
                </div>
                <ItemPreview group="Printmaking process" title="Printmaking at Dry Creek Art Press" src="/images/process/72263d_136cd6a7.jpg">
                  <Image src="/images/process/72263d_136cd6a7.jpg" alt="Printmaking process at Dry Creek Art Press" width={540} height={200} style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }} />
                </ItemPreview>
              </div>
              <hr className="dc-rule" />
              <h3 style={{ fontFamily: 'var(--font-fredericka), serif', color: 'var(--accent)', fontSize: '1.3rem', margin: '1.5rem 0 1rem' }}>Available Etchings</h3>
              <PrintListings category="Available Etchings" />
            </div>
          )}

          {/* Watercolors */}
          {active === 'Watercolors' && (
            <WatercolorsTab />
          )}
        </div>

      </div>
    </>
  )
}
