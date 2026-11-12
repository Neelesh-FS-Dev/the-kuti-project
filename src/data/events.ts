import type { OneOffEvent } from '../types'

/**
 * One-off dated events, IST. Empty until the client supplies dates.
 * Example shape: { id, title, date: '2026-12-31', start: '20:00', ... }
 */
export const oneOffEvents: OneOffEvent[] = []
