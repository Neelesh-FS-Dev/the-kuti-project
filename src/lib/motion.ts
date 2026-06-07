import type { Variants } from 'framer-motion'

/** Shared easing curve matching the CSS --ease-soft token. */
export const easeSoft = [0.22, 1, 0.36, 1] as const

/** Fade + rise, used for most scroll-reveal sections. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeSoft },
  },
}

/** Container that staggers its children into view. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

/** Simple fade for hero overlays and images. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: easeSoft } },
}

/** Default viewport options for whileInView reveals. */
export const viewportOnce = { once: true, amount: 0.2 } as const
