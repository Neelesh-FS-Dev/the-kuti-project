import { motion } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'
import { fadeUp, viewportOnce } from '../../lib/motion'
import { site } from '../../data/site'
import Button from '../ui/Button'

export default function CtaSection() {
  return (
    <section className="bg-cream py-24 sm:py-28">
      <div className="container-page">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-coffee via-mocha to-espresso px-7 py-16 text-center shadow-[var(--shadow-lift)] sm:px-16"
        >
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background:
                'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.18), transparent 45%), radial-gradient(circle at 80% 70%, rgba(126,142,91,0.3), transparent 45%)',
            }}
            aria-hidden
          />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <span className="eyebrow text-clay">Pull Up a Chair</span>
            <h2 className="font-display text-3xl font-medium leading-tight text-cream sm:text-4xl lg:text-5xl">
              Your table at The Kuti Project is waiting
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
              Open every day from {site.hours}. Bring your laptop, your people or
              your pup — and stay as long as you like.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
              <Button href={site.phoneHref} variant="primary" size="lg">
                <Phone className="h-4 w-4" /> Call to Reserve
              </Button>
              <Button to="/visit" variant="outline" size="lg" className="border-cream/40 text-cream hover:bg-cream hover:text-espresso">
                <MapPin className="h-4 w-4" /> Get Directions
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
