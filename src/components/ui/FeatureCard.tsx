import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motion'
import Icon from './Icon'
import type { Feature } from '../../types'

export default function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <motion.div
      variants={fadeUp}
      className="group relative flex flex-col gap-4 rounded-3xl border border-beige/70 bg-cream/70 p-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-clay hover:shadow-[var(--shadow-soft)]"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-beige text-coffee transition-colors duration-500 group-hover:bg-espresso group-hover:text-cream">
        <Icon name={feature.icon} className="h-5 w-5" strokeWidth={1.6} />
      </span>
      <h3 className="text-xl font-medium text-espresso">{feature.title}</h3>
      <p className="text-sm leading-relaxed text-coffee/75">
        {feature.description}
      </p>
    </motion.div>
  )
}
