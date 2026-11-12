import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { reels } from '../../data/reels'
import type { ReelItem } from '../../types'
import { ReelCard, ReelDialog } from '../ui/Reel'
import Button from '../ui/Button'

/** Horizontal reel strip. Scroll-snap gives momentum; prev/next move one card. */
export default function ReelsStrip() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<ReelItem | null>(null)
  const ordered = [...reels].sort((a, b) => Number(b.pinned) - Number(a.pinned))

  const step = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="reels-strip-heading" className="py-20 sm:py-24">
      <div className="container-page flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">Reels</span>
            <h2 id="reels-strip-heading" className="font-display text-4xl font-medium text-espresso sm:text-5xl">
              Watch the café at work
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-coffee/40 text-coffee hover:bg-beige"
              aria-label="Previous reels"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-coffee/40 text-coffee hover:bg-beige"
              aria-label="Next reels"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          role="region"
          aria-label="Reels, scrollable"
        >
          {ordered.map((reel) => (
            <div key={reel.id} className="w-[44vw] shrink-0 snap-start sm:w-64">
              <ReelCard reel={reel} onOpen={setOpen} />
            </div>
          ))}
        </div>

        <div>
          <Button to="/reels" variant="outline">
            All reels
          </Button>
        </div>
      </div>
      <ReelDialog reel={open} onClose={() => setOpen(null)} />
    </section>
  )
}
