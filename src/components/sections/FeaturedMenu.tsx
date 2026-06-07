import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { featured } from '../../data/featured'
import { staggerContainer, viewportOnce } from '../../lib/motion'
import SectionHeading from '../ui/SectionHeading'
import FeaturedCard from '../ui/FeaturedCard'
import { Link } from 'react-router-dom'

export default function FeaturedMenu() {
  return (
    <section className="bg-cream py-24 sm:py-28">
      <div className="container-page flex flex-col gap-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="From the Counter"
            title="Featured Highlights"
            subtitle="A taste of what guests reach for again and again — crafted fresh, plated with care."
            align="left"
          />
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-coffee transition-colors hover:text-mocha"
          >
            View full menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((item) => (
            <FeaturedCard key={item.name} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
