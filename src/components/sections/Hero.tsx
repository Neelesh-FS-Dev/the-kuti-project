import { motion } from 'framer-motion'
import { MapPin, Clock, ArrowDown } from 'lucide-react'
import { easeSoft } from '../../lib/motion'
import { site } from '../../data/site'
import Button from '../ui/Button'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Layered warm background — stands in for full-bleed café photography */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sand via-cream to-beige/60" />
      <div
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            'radial-gradient(circle at 78% 18%, rgba(201,169,138,0.45), transparent 45%), radial-gradient(circle at 12% 82%, rgba(126,142,91,0.22), transparent 42%)',
        }}
        aria-hidden
      />
      {/* Soft grain / vignette */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, transparent 55%, rgba(54,40,29,0.12))',
        }}
        aria-hidden
      />

      <div className="container-page grid items-center gap-12 pt-28 pb-20 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="flex flex-col gap-7 lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeSoft }}
            className="eyebrow flex items-center gap-3"
          >
            <span className="h-px w-10 bg-clay" aria-hidden />
            Specialty Vegetarian Café · Baner, Pune
          </motion.span>

          <h1 className="font-display text-5xl font-medium leading-[1.05] text-espresso sm:text-6xl lg:text-7xl">
            {'The Kuti Project'.split(' ').map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  ease: easeSoft,
                  delay: 0.15 + i * 0.12,
                }}
                className="mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeSoft, delay: 0.5 }}
            className="max-w-xl text-lg leading-relaxed text-coffee/80 sm:text-xl"
          >
            Crafted Coffee. Thoughtful Food. Unhurried Moments. A warm,
            minimalist space to slow down, settle in and stay a while.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeSoft, delay: 0.62 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button to="/menu" variant="primary" size="lg">
              Explore Menu
            </Button>
            <Button to="/visit" variant="outline" size="lg">
              Visit Us
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-2 text-sm text-coffee/70"
          >
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-mocha" /> Ram Indu Park, Baner
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-mocha" /> {site.hours}
            </span>
          </motion.div>
        </div>

        {/* Visual — premium image placeholder stack */}
        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: easeSoft, delay: 0.3 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md"
          >
            <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-clay to-mocha opacity-30" />
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-white/40 bg-gradient-to-br from-coffee via-mocha to-espresso shadow-[var(--shadow-lift)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.25),transparent_55%)]" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-cream">
                <p className="font-display text-2xl font-medium">
                  Crafted, cup by cup.
                </p>
                <p className="mt-1 text-sm text-cream/75">
                  Add your café photography here.
                </p>
              </div>
            </div>

            {/* Floating glass info chip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="glass absolute -left-5 top-10 rounded-2xl px-5 py-3 shadow-[var(--shadow-soft)]"
            >
              <p className="font-display text-2xl font-semibold text-espresso">
                100%
              </p>
              <p className="text-xs text-coffee/70">Vegetarian Kitchen</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.05 }}
              className="glass absolute -right-4 bottom-16 rounded-2xl px-5 py-3 shadow-[var(--shadow-soft)]"
            >
              <p className="font-display text-2xl font-semibold text-espresso">
                4.8★
              </p>
              <p className="text-xs text-coffee/70">Loved by guests</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-coffee/50"
        >
          <span className="text-[0.65rem] uppercase tracking-[0.2em]">
            Scroll
          </span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
