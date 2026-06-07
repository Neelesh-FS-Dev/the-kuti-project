import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motion'
import type { MenuItem } from '../../types'

export default function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <motion.div
      variants={fadeUp}
      className="group flex flex-col gap-1 border-b border-beige/60 py-4 last:border-0"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="font-display text-lg font-medium text-espresso transition-colors group-hover:text-mocha">
          {item.name}
        </h4>
        {item.tag && (
          <span className="shrink-0 rounded-full bg-beige/70 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-mocha">
            {item.tag}
          </span>
        )}
      </div>
      {item.description && (
        <p className="text-sm leading-relaxed text-coffee/70">
          {item.description}
        </p>
      )}
    </motion.div>
  )
}
