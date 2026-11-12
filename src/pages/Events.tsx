import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import WeekBoard from '../components/ui/WeekBoard'
import Reveal from '../components/motion/Reveal'
import Button from '../components/ui/Button'
import { recurring } from '../data/recurring'
import { oneOffEvents } from '../data/events'
import { WEEKDAYS, fromMinutes, toMinutes } from '../lib/time'
import type { RecurringEvent } from '../types'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'movie', label: 'Movies' },
  { id: 'live', label: 'Live music' },
  { id: 'karaoke', label: 'Karaoke' },
] as const

// Monday first, so the list reads like the week.
const ordered = [...recurring].sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7))

// Poster colour per event kind, matching the week board stickers.
const BAND = {
  movie: 'bg-yellow text-black',
  live: 'bg-pink text-black',
  karaoke: 'bg-teal text-cream',
} as const

export default function Events() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('type')
  const type = FILTERS.some((f) => f.id === requested) ? requested! : 'all'
  const shown = ordered.filter((e) => type === 'all' || e.kind === type)

  return (
    <>
      <Seo
        title="Events"
        description="Movie nights, live music and karaoke at The Kuti Project, Baner, Pune. See this week's line-up and any special events."
        path="/events"
      />
      <PageHero
        eyebrow="Events"
        title="The week at Kuti"
        subtitle="Movie nights, live music and karaoke every week. Times are IST. Dates are being confirmed."
      />

      <section aria-labelledby="board-heading" className="container-page py-16">
        <h2 id="board-heading" className="sr-only">Seven-day board</h2>
        <WeekBoard />
      </section>

      <section aria-labelledby="weekly-heading" className="bg-paper py-16 sm:py-20">
        <div className="container-page flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="weekly-heading" className="poster-label text-[clamp(2.5rem,6vw,4.5rem)] text-black">
              Weekly line-up
            </h2>
            <div role="group" aria-label="Filter events" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={type === f.id}
                  onClick={() => setParams(f.id === 'all' ? {} : { type: f.id }, { replace: true })}
                  className={`poster-label min-h-11 rounded-full border border-black px-4 text-base transition-colors ${
                    type === f.id ? 'bg-black text-cream' : 'bg-cream text-black hover:bg-yellow'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <Reveal selector="[data-reveal]" stagger={0.08} className="flex flex-col gap-6">
            {shown.map((event) => (
              <EventBand key={event.id} event={event} />
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="special-heading" className="container-page py-16 sm:py-20">
        <h2 id="special-heading" className="poster-label text-[clamp(2.5rem,6vw,4.5rem)] text-black">
          Special events
        </h2>
        {oneOffEvents.length === 0 ? (
          <p className="mt-4 max-w-xl text-base text-ink-muted">
            No special events scheduled. The weekly line-up is above.
          </p>
        ) : (
          <ul className="mt-6 flex flex-col gap-4">
            {oneOffEvents.map((e) => (
              <li key={e.id} className="rounded-[12px] border border-black/15 p-5">
                <p className="font-semibold text-black">{e.title}</p>
                <p className="text-sm text-ink-muted">
                  {e.date} · {e.start} IST
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

function EventBand({ event }: { event: RecurringEvent }) {
  return (
    <article data-reveal className="grid overflow-hidden rounded-[12px] md:grid-cols-[1.1fr_1fr]">
      <div className={`flex flex-col justify-between gap-6 p-6 sm:p-10 ${BAND[event.kind]}`}>
        <p className="poster-label text-[clamp(3rem,8vw,6rem)]">{event.title}</p>
        <p className="poster-label text-2xl">
          {WEEKDAYS[event.day]} · {fromMinutes(toMinutes(event.start))} IST
        </p>
      </div>
      <div className="flex flex-col justify-center gap-4 bg-paper p-6 text-black sm:p-10">
        <p className="text-base text-ink-muted">{event.description ?? '[PLACEHOLDER: description]'}</p>
        {event.bookable ? (
          <div>
            <Button href="#" variant="primary">
              Reserve a seat
            </Button>
          </div>
        ) : (
          <p className="text-sm text-ink-muted">Booking opens once times are confirmed.</p>
        )}
      </div>
    </article>
  )
}
