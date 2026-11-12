import Seo from '../components/Seo'
import Hero from '../components/sections/Hero'
import ChapterScroll from '../components/sections/ChapterScroll'
import ReelsStrip from '../components/sections/ReelsStrip'
import WeekBoard from '../components/ui/WeekBoard'
import Reveal from '../components/motion/Reveal'
import MapEmbed from '../components/ui/MapEmbed'
import Button from '../components/ui/Button'
import Picture from '../components/ui/Picture'
import { recurring } from '../data/recurring'
import { site } from '../data/site'
import { fromMinutes, toMinutes } from '../lib/time'

const DAY_PLURAL = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'] as const

export default function Home() {
  // Calendar order: Monday first, so the band reads like the week.
  const calendar = [...recurring].sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7))

  return (
    <>
      <Seo
        title="Specialty Café in Baner, Pune"
        description="The Kuti Project: crafted coffee, thoughtful food and unhurried moments in Baner, Pune. Movie nights, live music and karaoke each week."
        path="/"
      />
      <Hero />

      <section aria-label="Introduction" className="container-page py-16 sm:py-24">
        <Reveal>
          <p className="max-w-4xl font-display text-3xl font-medium leading-snug text-black sm:text-5xl">
            Coffee and brunch by day. Movie nights, live music and karaoke by evening.
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="week-heading" className="container-page pb-20 sm:pb-28">
        <Reveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="eyebrow">This week</p>
            <h2 id="week-heading" className="poster-label text-[clamp(2.75rem,7vw,5rem)] text-black">
              The week at Kuti
            </h2>
          </div>
          <WeekBoard />
        </Reveal>
      </section>

      <section aria-labelledby="coffee-food-heading" className="bg-paper py-16 sm:py-24">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <h2 id="coffee-food-heading" className="sr-only">Coffee and food</h2>
          {[
            { src: '/media/gallery-17.jpg', alt: 'A Biscoff cappuccino on a wooden table.', title: 'Coffee', to: '/menu?tab=coffee', line: '[PLACEHOLDER: one line about the coffee.]' },
            { src: '/media/gallery-22.jpg', alt: 'A bowl of curry and rice, photographed from above.', title: 'Food', to: '/menu?tab=food', line: '[PLACEHOLDER: one line about the food.]' },
          ].map((item) => (
            <Reveal key={item.title} className="flex flex-col gap-5">
              <div className="aspect-[4/3] overflow-hidden rounded-[12px]">
                <Picture src={item.src} alt={item.alt} sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
              <h3 className="poster-label text-4xl text-black">{item.title}</h3>
              <p className="text-base text-ink-muted">{item.line}</p>
              <div>
                <Button to={item.to} variant="outline">
                  See the {item.title.toLowerCase()} menu
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ChapterScroll />

      <section aria-labelledby="calendar-heading" className="bg-yellow py-16 text-black sm:py-24">
        <div className="container-page flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <p className="eyebrow text-black">Weekly calendar</p>
            <h2 id="calendar-heading" className="poster-label text-[clamp(3rem,9vw,7rem)]">
              Every week at Kuti
            </h2>
          </div>
          <ol className="flex flex-col divide-y divide-black">
            {calendar.map((e) => (
              <li key={e.id} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <p className="poster-label text-4xl sm:text-5xl">{e.title}</p>
                <p className="font-display text-lg font-semibold">
                  {DAY_PLURAL[e.day]} · {fromMinutes(toMinutes(e.start))} onwards
                  <span className="text-sm font-normal"> [CONFIRM]</span>
                </p>
              </li>
            ))}
          </ol>
          <p className="max-w-2xl text-sm">
            [PLACEHOLDER: this week's calendar poster, shown full width and unedited once supplied.]
          </p>
          <div>
            <Button to="/events" variant="primary">
              See the events
            </Button>
          </div>
        </div>
      </section>

      <ReelsStrip />

      <section aria-labelledby="visit-heading" className="bg-teal py-16 text-cream sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="flex flex-col gap-6">
            <p className="eyebrow text-cream">Visit</p>
            <h2 id="visit-heading" className="poster-label text-[clamp(2.75rem,7vw,5rem)]">
              Find us in Baner
            </h2>
            <address className="not-italic text-base leading-relaxed text-cream">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="text-sm text-cream/90">
              Open every day, {site.hours.open} to {site.hours.close}. Confirm per day.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={site.mapsUrl} variant="yellow">
                Get directions
              </Button>
              <Button to="/visit" variant="light">
                Visit details
              </Button>
            </div>
          </Reveal>
          <Reveal>
            <MapEmbed />
          </Reveal>
        </div>
      </section>
    </>
  )
}
