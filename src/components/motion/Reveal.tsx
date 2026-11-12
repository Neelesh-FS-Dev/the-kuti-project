import { useRef, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../animations/gsap'
import { useMotion } from '../MotionProvider'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Child selector to stagger, e.g. "[data-reveal]". Omit to reveal the wrapper. */
  selector?: string
  stagger?: number
}

/** Fade and rise 20px once, when 85% of the block is in view. */
export default function Reveal({ children, className, selector, stagger = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { reducedMotion } = useMotion()

  useGSAP(
    () => {
      if (reducedMotion || !ref.current) return
      const targets = selector ? ref.current.querySelectorAll(selector) : ref.current
      gsap.from(targets, {
        opacity: 0,
        y: 20,
        stagger,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    },
    { scope: ref, dependencies: [reducedMotion, selector, stagger] },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
