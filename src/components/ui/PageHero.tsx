import { motion } from 'framer-motion'
import { easeSoft } from '../../lib/motion'

interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle: string
}

/** Compact, animated header used at the top of every inner page. */
export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-sand pt-36 pb-16 sm:pt-40 sm:pb-20">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(circle at 80% 0%, rgba(201,169,138,0.4), transparent 45%), radial-gradient(circle at 0% 100%, rgba(126,142,91,0.18), transparent 40%)',
        }}
        aria-hidden
      />
      <div className="container-page relative flex max-w-3xl flex-col gap-5">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeSoft }}
          className="eyebrow flex items-center gap-3"
        >
          <span className="h-px w-10 bg-clay" aria-hidden />
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeSoft, delay: 0.1 }}
          className="font-display text-4xl font-medium leading-[1.08] text-espresso sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeSoft, delay: 0.2 }}
          className="text-lg leading-relaxed text-coffee/80"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  )
}
