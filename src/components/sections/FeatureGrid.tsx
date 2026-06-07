import { motion } from 'framer-motion'
import { homeFeatures } from '../../data/features'
import { staggerContainer, viewportOnce } from '../../lib/motion'
import SectionHeading from '../ui/SectionHeading'
import FeatureCard from '../ui/FeatureCard'

export default function FeatureGrid() {
  return (
    <section className="bg-cream py-24 sm:py-28">
      <div className="container-page flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Why Guests Stay"
          title="A café built around you"
          subtitle="Every detail is designed for comfort — whether you're here to work, unwind or gather your people."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {homeFeatures.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
