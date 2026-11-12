import { Clock, Phone, MapPin, Navigation } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import InstagramIcon from '../components/ui/InstagramIcon'
import MapEmbed from '../components/ui/MapEmbed'
import Reveal from '../components/motion/Reveal'
import { site } from '../data/site'

export default function Visit() {
  return (
    <>
      <Seo
        title="Visit"
        description="Find The Kuti Project in Ram Indu Park Colony, Baner, Pune. Open every day, 10:00 to 23:00. Directions, hours and contact details."
        path="/visit"
      />
      <PageHero
        eyebrow="Visit"
        title="Come find your unhurried corner in Baner"
        subtitle="Tucked into Ram Indu Park Colony. Open every day, 10:00 to 23:00, confirm per day."
      />

      <section className="container-page grid gap-12 py-16 lg:grid-cols-2 lg:items-stretch lg:py-24">
        <Reveal className="flex flex-col gap-7">
          <div className="flex items-start gap-4 rounded-2xl border border-beige bg-sand/60 p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-cream">
              <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden />
            </span>
            <div>
              <h2 className="font-display text-lg font-medium text-espresso">Address</h2>
              <address className="mt-1 not-italic text-sm leading-relaxed text-ink-muted">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-beige p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-medium text-espresso">
                <Clock className="h-4 w-4 text-mocha" aria-hidden /> Hours
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Every day, {site.hours.open} to {site.hours.close}
              </p>
              <p className="text-xs text-ink-muted">Confirm per day</p>
            </div>
            <div className="rounded-2xl border border-beige p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-medium text-espresso">
                <Phone className="h-4 w-4 text-mocha" aria-hidden /> Contact
              </h2>
              <a href={site.phoneHref} className="mt-2 block min-h-11 text-sm text-ink-muted underline-offset-4 hover:underline">
                {site.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-2xl border border-beige p-6 text-sm text-ink-muted">
            <p>Pure vegetarian · Pet friendly · Work friendly · Free WiFi · Free parking</p>
            <p className="text-ink-muted">Step-free entry and wheelchair access, per the Zomato listing.</p>
            <p className="text-ink-muted">Rated 4.4 on Zomato, District and EazyDiner.</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href={site.mapsUrl} variant="primary">
              <Navigation className="h-4 w-4" aria-hidden /> Get directions
            </Button>
            <Button href={site.instagramUrl} variant="outline">
              <InstagramIcon className="h-4 w-4" /> {site.instagram}
            </Button>
          </div>
        </Reveal>

        <Reveal>
          <MapEmbed />
        </Reveal>
      </section>
    </>
  )
}
