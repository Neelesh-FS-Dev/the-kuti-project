import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motion'
import type { FeaturedItem } from '../../types'

/**
 * Featured menu highlight card. The image area is a styled gradient
 * placeholder — drop a real photo into the <div> background when assets land.
 */
export default function FeaturedCard({ item }: { item: FeaturedItem }) {
  return (
    <motion.article
      variants={fadeUp}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-beige/60 bg-cream shadow-[var(--shadow-soft)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
    >
      {/* Image placeholder — swap the gradient for a real photo later */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${item.accent}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
        <span className="absolute left-5 top-5 rounded-full bg-cream/85 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-coffee backdrop-blur">
          {item.category}
        </span>
        <span className="absolute bottom-4 right-5 font-display text-5xl font-semibold text-cream/30 transition-transform duration-700 group-hover:scale-110">
          {item.name.charAt(0)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="font-display text-xl font-medium text-espresso">
          {item.name}
        </h3>
        <p className="text-sm leading-relaxed text-coffee/75">
          {item.description}
        </p>
      </div>
    </motion.article>
  )
}
