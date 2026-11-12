import type { OneOffEvent, RecurringEvent } from '../types'

/**
 * IST calendar and clock helpers. All time arithmetic uses integer minutes.
 * The browser computes "today" and "now"; prerendered HTML never reads them.
 */

export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const

const MINUTES_PER_DAY = 24 * 60

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export function fromMinutes(total: number): string {
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export interface IstClock {
  /** 0 = Sunday … 6 = Saturday */
  weekday: number
  /** Minutes since midnight, IST */
  minutes: number
  y: number
  m: number
  d: number
}

const clockFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  weekday: 'short',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  hourCycle: 'h23',
})

/** Reads the calendar and clock in IST for a given instant. */
export function istClock(date: Date): IstClock {
  const parts: Record<string, string> = {}
  for (const part of clockFormatter.formatToParts(date)) {
    parts[part.type] = part.value
  }
  return {
    weekday: WEEKDAYS.findIndex((w) => w.startsWith(parts.weekday)),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    y: Number(parts.year),
    m: Number(parts.month),
    d: Number(parts.day),
  }
}

export interface OpenStatus {
  isOpen: boolean
  label: string
}

export function openStatus(
  minutes: number,
  hours: { open: string; close: string },
): OpenStatus {
  const open = toMinutes(hours.open)
  const close = toMinutes(hours.close)
  if (minutes < open) {
    return { isOpen: false, label: `Opens at ${hours.open}` }
  }
  if (minutes < close) {
    return { isOpen: true, label: 'Open now' }
  }
  return { isOpen: false, label: `Back at ${hours.open} tomorrow` }
}

export interface BoardItem {
  id: string
  title: string
  kind: 'movie' | 'live' | 'karaoke' | 'special'
  start: string
  startMin: number
  bookable: boolean
  dayOffset: number
}

export interface BoardDay {
  offset: number
  weekday: number
  /** "YYYY-MM-DD" in IST */
  dateKey: string
  label: string
  isToday: boolean
  items: BoardItem[]
}

const dayLabel = new Intl.DateTimeFormat('en-IN', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

/** Seven days starting today (IST). Wraps Sunday into Monday naturally. */
export function buildWeek(
  clock: IstClock,
  recurring: RecurringEvent[],
  oneOffs: OneOffEvent[],
): BoardDay[] {
  const base = Date.UTC(clock.y, clock.m - 1, clock.d)
  return Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(base + offset * MINUTES_PER_DAY * 60_000)
    const weekday = date.getUTCDay()
    const dateKey = date.toISOString().slice(0, 10)

    const fromRecurring: BoardItem[] = recurring
      .filter((r) => r.day === weekday)
      .map((r) => ({
        id: r.id,
        title: r.title,
        kind: r.kind,
        start: r.start,
        startMin: toMinutes(r.start),
        bookable: r.bookable,
        dayOffset: offset,
      }))

    const fromOneOff: BoardItem[] = oneOffs
      .filter((o) => o.date === dateKey)
      .map((o) => ({
        id: o.id,
        title: o.title,
        kind: 'special',
        start: o.start,
        startMin: toMinutes(o.start),
        bookable: o.bookable,
        dayOffset: offset,
      }))

    return {
      offset,
      weekday,
      dateKey,
      label: dayLabel.format(date),
      isToday: offset === 0,
      items: [...fromRecurring, ...fromOneOff].sort(
        (a, b) => a.startMin - b.startMin,
      ),
    }
  })
}

/** The earliest event starting strictly after the current IST time. */
export function nextUp(
  clock: IstClock,
  days: BoardDay[],
): BoardItem | null {
  for (const day of days) {
    for (const item of day.items) {
      const absolute = day.offset * MINUTES_PER_DAY + item.startMin
      if (absolute > clock.minutes) return item
    }
  }
  return null
}

/** Banner status: "Open now · until 23:00", "Opens at 10:00", or "Opens at 10:00 tomorrow". */
export function bannerStatus(
  minutes: number,
  hours: { open: string; close: string },
): OpenStatus {
  const open = toMinutes(hours.open)
  const close = toMinutes(hours.close)
  if (minutes < open) return { isOpen: false, label: `Opens at ${hours.open}` }
  if (minutes < close) return { isOpen: true, label: `Open now · until ${hours.close}` }
  return { isOpen: false, label: `Opens at ${hours.open} tomorrow` }
}
