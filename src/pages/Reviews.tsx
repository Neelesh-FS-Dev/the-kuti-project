import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import ReviewCard from '../components/ui/ReviewCard'
import Button from '../components/ui/Button'
import { reviews } from '../data/reviews'
import { site } from '../data/site'
import { staggerContainer, fadeUp, viewportOnce } from '../lib/motion'

const sentiments = [
  'Amazing food',
  'Vibrant ambience',
  'Friendly staff',
  'Great coffee',
  'Cozy atmosphere',
]

export default function Reviews() {
  const avg = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1)

  return (
    <>
      <Seo
        title="Reviews"
        description="See what guests love about The Kuti Project — amazing food, vibrant ambience, friendly staff, great coffee and a cozy atmosphere in Baner, Pune."
        path="/reviews"
      />
      <PageHero
        eyebrow="Guest Love"
        title="What our guests are saying"
        subtitle="The warmth, the coffee, the food and the calm — here's the sentiment that keeps people coming back to The Kuti Project."
      />

      {/* Summary bar */}
      <section className="bg-cream py-12">
        <div className="container-page">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col items-center gap-6 rounded-3xl border border-beige/70 bg-sand/60 p-8 sm:flex-row sm:justify-between sm:p-10"
          >
            <div className="flex items-center gap-5">
              <span className="font-display text-5xl font-semibold text-espresso">
                {avg}
              </span>
              <div className="flex flex-col gap-1">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-clay text-clay"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="text-sm text-coffee/70">
                  Loved across Google &amp; Zomato
                </p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {sentiments.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-cream px-4 py-2 text-sm font-medium text-coffee shadow-[var(--shadow-soft)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* All reviews */}
      <section className="bg-cream pb-24 pt-8 sm:pb-28">
        <div className="container-page">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sand py-16">
        <div className="container-page flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl font-medium text-espresso sm:text-3xl">
            Come write your own moment
          </h2>
          <p className="max-w-xl text-coffee/80">
            Loved your visit? We'd be honoured if you shared it on Instagram
            {' '}
            {site.instagram} — and even more honoured to see you again soon.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/visit" variant="primary">
              Plan Your Visit
            </Button>
            <Button href={site.instagramUrl} variant="outline">
              Follow {site.instagram}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
