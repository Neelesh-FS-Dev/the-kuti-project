import { motion } from 'framer-motion'
import { Coffee, UtensilsCrossed, Hourglass } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import FeatureCard from '../components/ui/FeatureCard'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'
import { allFeatures } from '../data/features'

const pillars = [
  {
    icon: Coffee,
    title: 'Crafted Coffee',
    text: 'We treat coffee as a craft, not a commodity. Beans are sourced with intention, roasted for character and pulled fresh through the day. From a velvety flat white to our slow Vietnamese-style Come Back To Earth, every cup is dialled in to taste its best — balanced, aromatic and quietly memorable.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Thoughtful Food',
    text: 'Our kitchen is fully vegetarian and proud of it. Slow-proofed pizza dough, hand-folded gyoza, truffle-kissed fries and comforting mains — each plate is made to be lingered over. We cook the way we like to eat: honest ingredients, considered flavour and nothing you have to compromise on.',
  },
  {
    icon: Hourglass,
    title: 'Unhurried Moments',
    text: 'In a city that rarely slows down, we built a room that does. Soft light, warm wood, books on the shelf and board games within reach. Stay for one coffee or the whole afternoon — work, gather, read or simply do nothing. Time moves gently here, and that is exactly the point.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="Our Story"
        description="The story and philosophy behind The Kuti Project — a warm, minimalist specialty vegetarian café in Baner, Pune built on crafted coffee, thoughtful food and unhurried moments."
        path="/about"
      />
      <PageHero
        eyebrow="About Us"
        title="A warm room for craft, comfort and slow living"
        subtitle="The Kuti Project is a specialty vegetarian café in Baner, Pune — a quiet, considered space where good coffee and honest food bring people together."
      />

      {/* Story */}
      <section className="bg-cream py-24 sm:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] border border-white/40 bg-gradient-to-br from-mocha via-coffee to-espresso shadow-[var(--shadow-lift)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
              <div className="absolute bottom-0 p-8 text-cream">
                <p className="font-display text-3xl font-medium">
                  Made in Baner,
                  <br />
                  shared with all.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col gap-6"
          >
            <SectionHeading
              eyebrow="Our Story"
              title="It started with a cup and a quiet idea"
              align="left"
            />
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed text-coffee/80 sm:text-lg"
            >
              The Kuti Project was born from a love of slow mornings and good
              company. We wanted a place that felt less like a transaction and
              more like a refuge — somewhere you could order a beautifully made
              coffee, eat food cooked with genuine care, and simply be.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed text-coffee/80 sm:text-lg"
            >
              Tucked into Ram Indu Park in Baner, our café is intentionally
              minimal and unmistakably warm. Fully vegetarian, pet friendly and
              built for both focused work and easy afternoons, it has grown into
              a small neighbourhood ritual — and we would love for you to be part
              of it.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 gap-4 pt-2"
            >
              {[
                { stat: '100%', label: 'Vegetarian' },
                { stat: '10–11', label: 'Open Daily' },
                { stat: '4.8★', label: 'Guest Rating' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-beige/70 bg-sand/60 p-4 text-center"
                >
                  <p className="font-display text-2xl font-semibold text-espresso">
                    {s.stat}
                  </p>
                  <p className="text-xs text-coffee/70">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy / Pillars */}
      <section className="bg-sand py-24 sm:py-28">
        <div className="container-page flex flex-col items-center gap-14">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Three things we never rush"
            subtitle="Everything we do circles back to our tagline — Crafted Coffee, Thoughtful Food and Unhurried Moments."
          />
          <div className="flex w-full flex-col gap-6">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className={`grid items-center gap-8 rounded-[2rem] border border-beige/70 bg-cream/70 p-8 sm:p-10 md:grid-cols-12 ${
                  i % 2 === 1 ? 'md:[&>*:first-child]:order-last' : ''
                }`}
              >
                <div className="md:col-span-4">
                  <div className="flex h-40 items-center justify-center rounded-2xl bg-gradient-to-br from-beige to-clay/70">
                    <p.icon
                      className="h-14 w-14 text-espresso"
                      strokeWidth={1.2}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-3 md:col-span-8">
                  <span className="eyebrow">0{i + 1}</span>
                  <h3 className="font-display text-2xl font-medium text-espresso sm:text-3xl">
                    {p.title}
                  </h3>
                  <p className="text-base leading-relaxed text-coffee/80">
                    {p.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-cream py-24 sm:py-28">
        <div className="container-page flex flex-col items-center gap-12">
          <SectionHeading
            eyebrow="The Little Things"
            title="Everything you'll find with us"
            subtitle="Thoughtful touches that make The Kuti Project comfortable for everyone who walks in."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {allFeatures.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
