import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import { ReelCard, ReelDialog } from '../components/ui/Reel'
import Reveal from '../components/motion/Reveal'
import { reels } from '../data/reels'
import type { ReelItem } from '../types'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'food', label: 'Food' },
  { id: 'venue', label: 'Venue' },
] as const

export default function Reels() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('cat')
  const cat = FILTERS.some((f) => f.id === requested) ? requested! : 'all'
  const [open, setOpen] = useState<ReelItem | null>(null)

  const shown = reels
    .filter((r) => !r.people && (cat === 'all' || r.category === cat))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned))

  return (
    <>
      <Seo
        title="Reels"
        description="Short videos from The Kuti Project in Baner, Pune: coffee, food and the café in the evening."
        path="/reels"
      />
      <PageHero
        eyebrow="Reels"
        title="Short looks at the café"
        subtitle="Videos load and play only when you press play."
      />

      <section className="container-page py-12 sm:py-16">
        <div role="group" aria-label="Filter reels" className="mb-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={cat === f.id}
              onClick={() => setParams(f.id === 'all' ? {} : { cat: f.id }, { replace: true })}
              className={`min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${
                cat === f.id ? 'bg-espresso text-cream' : 'bg-beige/60 text-coffee hover:bg-beige'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="text-ink-muted">No reels in this section yet.</p>
        ) : (
          <Reveal selector="[data-reveal]" stagger={0.06} className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {shown.map((reel) => (
              <div key={reel.id} data-reveal>
                <ReelCard reel={reel} onOpen={setOpen} />
              </div>
            ))}
          </Reveal>
        )}
      </section>

      <ReelDialog reel={open} onClose={() => setOpen(null)} />
    </>
  )
}
