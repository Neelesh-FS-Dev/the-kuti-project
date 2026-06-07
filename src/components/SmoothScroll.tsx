import { useEffect, useState, type ReactNode } from 'react'
import { ReactLenis } from 'lenis/react'

/**
 * Lenis-powered smooth scrolling for a premium, weighted scroll feel.
 *
 * - Uses real native scroll under the hood, so `position: sticky`/`fixed`
 *   (our Navbar and Menu category bar) keep working.
 * - Disabled automatically when the user prefers reduced motion — we then
 *   fall back to the browser's native scrolling (and CSS smooth scroll).
 * - ReactLenis manages its own rAF loop and tears it down on unmount, so
 *   there are no lingering listeners or leaks.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  if (reduced) return <>{children}</>

  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      }}
    >
      {children}
    </ReactLenis>
  )
}
