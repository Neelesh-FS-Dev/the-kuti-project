import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motion'
import Button from '../ui/Button'

const pillars = [
  {
    title: 'Crafted Coffee',
    text: 'Single-origin beans, dialled in daily and poured with intention.',
  },
  {
    title: 'Thoughtful Food',
    text: 'A fully vegetarian kitchen where every plate is made to be savoured.',
  },
  {
    title: 'Unhurried Moments',
    text: 'A calm, warm room that invites you to slow down and stay a while.',
  },
]

export default function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-sand py-24 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        {/* Visual */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative order-last lg:order-first"
        >
          <div className="relative aspect-[5/6] w-full max-w-lg overflow-hidden rounded-[2.5rem] border border-white/40 bg-gradient-to-br from-beige via-clay/70 to-mocha shadow-[var(--shadow-lift)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
            <div className="absolute bottom-0 p-8">
              <p className="font-display text-3xl font-medium text-espresso">
                Slow living,
                <br />
                served warm.
              </p>
            </div>
          </div>
          <div className="glass absolute -bottom-6 -right-2 hidden rounded-2xl px-6 py-4 shadow-[var(--shadow-soft)] sm:block">
            <p className="font-display text-xl font-semibold text-espresso">
              Est. in Baner
            </p>
            <p className="text-xs text-coffee/70">A neighbourhood ritual</p>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="flex flex-col gap-7"
        >
          <motion.span variants={fadeUp} className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-clay" aria-hidden />
            Our Story
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-3xl font-medium leading-tight text-espresso sm:text-4xl lg:text-[2.75rem]"
          >
            A quiet corner built for craft and comfort
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed text-coffee/80 sm:text-lg"
          >
            The Kuti Project began with a simple idea — a space where good
            coffee, honest vegetarian food and good company come together,
            unhurried. Minimal in design, generous in spirit, and always warm.
          </motion.p>

          <motion.div variants={staggerContainer} className="flex flex-col gap-4">
            {pillars.map((p) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                className="flex gap-4 rounded-2xl border border-beige/70 bg-cream/60 p-5"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-mocha" />
                <div>
                  <h3 className="font-display text-lg font-medium text-espresso">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-coffee/70">
                    {p.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <Button to="/about" variant="outline">
              Read Our Story
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
