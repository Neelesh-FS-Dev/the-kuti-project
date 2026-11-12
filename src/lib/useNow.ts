import { useEffect, useState } from 'react'

/**
 * Current time, refreshed every 30 seconds. Starts as null so the first
 * server or prerendered HTML has no stale "open" state.
 */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    // Deferred to a timer so the first read is not a synchronous set in the effect body.
    const first = window.setTimeout(() => setNow(new Date()), 0)
    const id = window.setInterval(() => setNow(new Date()), 30_000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(id)
    }
  }, [])
  return now
}
