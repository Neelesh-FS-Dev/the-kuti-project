import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import Lightbox from '../components/ui/Lightbox'
import Picture from '../components/ui/Picture'
import Reveal from '../components/motion/Reveal'
import { gallery } from '../data/gallery'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'food', label: 'Food' },
  { id: 'venue', label: 'Venue' },
  { id: 'events', label: 'Events' },
] as const

export default function Gallery() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('cat')
  const cat = FILTERS.some((f) => f.id === requested) ? requested! : 'all'
  const items = gallery.filter((g) => !g.people && (cat === 'all' || g.category === cat))
  const [index, setIndex] = useState<number | null>(null)

  const setFilter = (id: string) => {
    setIndex(null)
    setParams(id === 'all' ? {} : { cat: id }, { replace: true })
  }

  return (
    <>
      <Seo
        title="Gallery"
        description="Photos of coffee, food and the venue at The Kuti Project, Baner, Pune."
        path="/gallery"
      />
      <PageHero
        eyebrow="Gallery"
        title="Coffee, food and the room we sit in"
        subtitle="A look at what we make and where we make it. Photos of people are shown only with permission."
      />

      <section className="container-page py-12 sm:py-16">
        <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={cat === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${
                cat === f.id ? 'bg-espresso text-cream' : 'bg-beige/60 text-coffee hover:bg-beige'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <p className="text-ink-muted">No photos in this section yet.</p>
        ) : (
          <Reveal selector="[data-reveal]" stagger={0.06} className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {items.map((item, i) => (
              <figure key={item.id} data-reveal className="mb-4 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="block w-full overflow-hidden rounded-[1rem] bg-beige focus-visible:outline-offset-4"
                  aria-label={`Open photo: ${item.alt}`}
                >
                  <Picture
                    src={item.src}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="w-full object-contain transition-transform duration-300 hover:scale-[1.01]"
                  />
                </button>
              </figure>
            ))}
          </Reveal>
        )}
      </section>

      <Lightbox items={items} index={index} onIndex={setIndex} />
    </>
  )
}
