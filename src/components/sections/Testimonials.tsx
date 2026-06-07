import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { reviews } from '../../data/reviews'
import { staggerContainer, viewportOnce } from '../../lib/motion'
import SectionHeading from '../ui/SectionHeading'
import ReviewCard from '../ui/ReviewCard'

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-espresso py-24 sm:py-28">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 15% 20%, rgba(201,169,138,0.35), transparent 40%), radial-gradient(circle at 85% 80%, rgba(126,142,91,0.22), transparent 42%)',
        }}
        aria-hidden
      />
      <div className="container-page relative flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Kind Words"
          title="Loved by our guests"
          subtitle="Real moments from the people who make The Kuti Project feel like home."
          tone="light"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {reviews.slice(0, 3).map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </motion.div>

        <Link
          to="/reviews"
          className="group inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-cream hover:bg-cream hover:text-espresso"
        >
          Read all reviews
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
