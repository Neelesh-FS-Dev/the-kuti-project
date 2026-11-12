/* eslint-disable react-refresh/only-export-components -- the context hook sits beside its provider on purpose. */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

interface MotionState {
  reducedMotion: boolean
  isDesktop: boolean
  isTouch: boolean
}

const MotionContext = createContext<MotionState>({
  reducedMotion: true,
  isDesktop: false,
  isTouch: false,
})

export function useMotion(): MotionState {
  return useContext(MotionContext)
}

function useMedia(query: string): boolean {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])
  return matches
}

/**
 * Motion preferences for the whole app. Scrolling is native: Lenis was removed
 * in the redesign because native scroll is enough and it costs JavaScript on
 * every page.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
  const isDesktop = useMedia('(min-width: 1024px)')
  const isTouch = useMedia('(pointer: coarse)')
  return (
    <MotionContext.Provider value={{ reducedMotion, isDesktop, isTouch }}>
      {children}
    </MotionContext.Provider>
  )
}
