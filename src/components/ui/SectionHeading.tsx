import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motion'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  const titleColor = tone === 'light' ? 'text-cream' : 'text-espresso'
  const subColor = tone === 'light' ? 'text-cream/75' : 'text-coffee/75'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`flex max-w-2xl flex-col gap-4 ${alignment}`}
    >
      {eyebrow && (
        <span className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-clay" aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl font-medium leading-tight sm:text-4xl lg:text-[2.75rem] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base leading-relaxed sm:text-lg ${subColor}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
