import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { fadeUp } from '../../lib/motion'
import type { Review } from '../../types'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating ? 'h-4 w-4 fill-clay text-clay' : 'h-4 w-4 text-beige'
          }
          strokeWidth={1.5}
        />
      ))}
    </div>
  )
}

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <motion.figure
      variants={fadeUp}
      className="relative flex h-full flex-col gap-5 rounded-3xl border border-beige/70 bg-cream/80 p-7 shadow-[var(--shadow-soft)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5"
    >
      <Quote
        className="absolute right-6 top-6 h-8 w-8 text-beige"
        strokeWidth={1.4}
        aria-hidden
      />
      <Stars rating={review.rating} />
      <blockquote className="flex flex-1 flex-col gap-2">
        <p className="font-display text-lg font-medium leading-snug text-espresso">
          “{review.highlight}”
        </p>
        <p className="text-sm leading-relaxed text-coffee/75">{review.body}</p>
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t border-beige/70 pt-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-sm font-semibold text-cream">
          {review.initials}
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-semibold text-espresso">
            {review.name}
          </span>
          <span className="text-xs text-coffee/60">
            {review.date}
            {review.source ? ` · ${review.source}` : ''}
          </span>
        </span>
      </figcaption>
    </motion.figure>
  )
}
