import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Clock,
  CircleParking,
  Navigation,
  Leaf,
} from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import InstagramIcon from '../components/ui/InstagramIcon'
import { site } from '../data/site'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

const infoCards = [
  {
    icon: Clock,
    title: 'Opening Hours',
    lines: ['Open every day', site.hours],
  },
  {
    icon: Phone,
    title: 'Contact',
    lines: [site.phone, 'Call ahead for large groups'],
  },
  {
    icon: CircleParking,
    title: 'Parking',
    lines: ['Free parking on-site', 'Easy access off Baner Road'],
  },
  {
    icon: InstagramIcon,
    title: 'Say Hello',
    lines: [site.instagram, 'Tag us in your moments'],
  },
]

export default function Visit() {
  return (
    <>
      <Seo
        title="Visit Us"
        description="Find The Kuti Project in Ram Indu Park Colony, Baner, Pune. Open daily 10 AM to 11 PM with free parking. Get directions, hours and contact details."
        path="/visit"
      />
      <PageHero
        eyebrow="Find Us"
        title="Come find your unhurried corner in Baner"
        subtitle="We're tucked into Ram Indu Park Colony, just off Baner — open every day with free parking and a warm welcome waiting."
      />

      {/* Address + Map */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-stretch">
          {/* Address details */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col gap-7"
          >
            <motion.div variants={fadeUp} className="flex flex-col gap-3">
              <span className="eyebrow flex items-center gap-2">
                <Leaf className="h-3.5 w-3.5 text-matcha" /> Pure Veg · Baner, Pune
              </span>
              <h2 className="font-display text-3xl font-medium text-espresso sm:text-4xl">
                The Kuti Project
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex items-start gap-4 rounded-2xl border border-beige/70 bg-sand/50 p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-cream">
                <MapPin className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="font-display text-lg font-medium text-espresso">
                  Address
                </h3>
                <address className="mt-1 not-italic text-sm leading-relaxed text-coffee/80">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Button href={site.mapsUrl} variant="primary">
                <Navigation className="h-4 w-4" /> Get Directions
              </Button>
              <Button href={site.phoneHref} variant="outline">
                <Phone className="h-4 w-4" /> {site.phone}
              </Button>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-sm text-coffee/70"
            >
              Average cost {site.costForTwo}. Pet friendly, work friendly and
              wheelchair accessible — everyone's welcome.
            </motion.p>
          </motion.div>

          {/* Map embed */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative min-h-80 overflow-hidden rounded-[2rem] border border-beige/70 shadow-[var(--shadow-soft)]"
          >
            <iframe
              title="The Kuti Project location on Google Maps"
              src={site.mapsEmbedUrl}
              className="h-full min-h-80 w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </section>

      {/* Info cards */}
      <section className="bg-sand py-20 sm:py-24">
        <div className="container-page">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {infoCards.map((card) => (
              <motion.div
                key={card.title}
                variants={fadeUp}
                className="flex flex-col gap-4 rounded-3xl border border-beige/70 bg-cream/80 p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-beige text-coffee">
                  <card.icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h3 className="font-display text-lg font-medium text-espresso">
                  {card.title}
                </h3>
                <div className="flex flex-col gap-0.5">
                  {card.lines.map((line) => (
                    <p key={line} className="text-sm leading-relaxed text-coffee/75">
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
