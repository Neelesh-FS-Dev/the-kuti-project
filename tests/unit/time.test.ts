import { describe, expect, it } from 'vitest'
import { bannerStatus, buildWeek, istClock, nextUp, openStatus, toMinutes } from '../../src/lib/time'
import { recurring } from '../../src/data/recurring'
import type { OneOffEvent, RecurringEvent } from '../../src/types'

// Build an instant from an IST wall-clock time (IST is UTC+05:30).
function ist(y: number, m: number, d: number, h: number, min: number): Date {
  return new Date(Date.UTC(y, m - 1, d, h, min) - 5.5 * 60 * 60 * 1000)
}

const HOURS = { open: '10:00', close: '23:00' }

describe('open status boundaries (IST)', () => {
  const at = (h: number, min: number) => openStatus(istClock(ist(2026, 11, 12, h, min)).minutes, HOURS)

  it('is closed at 09:59 and says when it opens', () => {
    expect(at(9, 59)).toEqual({ isOpen: false, label: 'Opens at 10:00' })
  })
  it('is open at 10:00', () => {
    expect(at(10, 0)).toEqual({ isOpen: true, label: 'Open now' })
  })
  it('is open at 22:59', () => {
    expect(at(22, 59).isOpen).toBe(true)
  })
  it('is closed at 23:00 and says when it returns', () => {
    expect(at(23, 0)).toEqual({ isOpen: false, label: 'Back at 10:00 tomorrow' })
  })
})

describe('IST clock', () => {
  it('reads the calendar in IST, not the local zone', () => {
    // 2026-11-12 is a Thursday (weekday 4) in IST.
    const clock = istClock(ist(2026, 11, 12, 12, 0))
    expect(clock.weekday).toBe(4)
    expect(clock.minutes).toBe(12 * 60)
    expect([clock.y, clock.m, clock.d]).toEqual([2026, 11, 12])
  })

  it('converts minute strings to integer minutes', () => {
    expect(toMinutes('10:00')).toBe(600)
    expect(toMinutes('23:00')).toBe(1380)
  })
})

describe('week board', () => {
  it('shows seven days starting today and marks only today', () => {
    const days = buildWeek(istClock(ist(2026, 11, 12, 12, 0)), recurring, [])
    expect(days).toHaveLength(7)
    expect(days.filter((d) => d.isToday)).toHaveLength(1)
    expect(days[0].isToday).toBe(true)
  })

  it('wraps from Saturday through Sunday into the following week', () => {
    // 2026-11-14 is a Saturday.
    const days = buildWeek(istClock(ist(2026, 11, 14, 12, 0)), recurring, [])
    expect(days.map((d) => d.weekday)).toEqual([6, 0, 1, 2, 3, 4, 5])
    const karaoke = days.find((d) => d.items.some((i) => i.id === 'karaoke'))
    expect(karaoke?.offset).toBe(1)
  })

  it('places each recurring event on its weekday, in start order', () => {
    const custom: RecurringEvent[] = [
      { id: 'late', kind: 'live', title: 'Late', day: 4, start: '21:00', description: null, poster: null, bookable: false },
      { id: 'early', kind: 'movie', title: 'Early', day: 4, start: '18:00', description: null, poster: null, bookable: false },
    ]
    const days = buildWeek(istClock(ist(2026, 11, 12, 12, 0)), custom, [])
    expect(days[0].items.map((i) => i.id)).toEqual(['early', 'late'])
  })

  it('adds one-off events on their IST date', () => {
    const oneOffs: OneOffEvent[] = [
      { id: 'special', title: 'Special', date: '2026-11-14', start: '20:00', description: null, poster: null, bookable: false },
    ]
    const days = buildWeek(istClock(ist(2026, 11, 12, 12, 0)), [], oneOffs)
    expect(days[2].items.map((i) => i.id)).toEqual(['special'])
  })
})

describe('next up', () => {
  it('points at the next event after now, across days', () => {
    const clock = istClock(ist(2026, 11, 12, 12, 0)) // Thursday noon
    const next = nextUp(clock, buildWeek(clock, recurring, []))
    expect(next?.id).toBe('movie-night')
    expect(next?.dayOffset).toBe(1)
  })

  it('skips an event that has already started today', () => {
    const clock = istClock(ist(2026, 11, 13, 20, 0)) // Friday 20:00, after the 19:00 movie
    const next = nextUp(clock, buildWeek(clock, recurring, []))
    expect(next?.id).toBe('live-music')
  })

  it('still answers after closing time', () => {
    const clock = istClock(ist(2026, 11, 12, 23, 30))
    expect(nextUp(clock, buildWeek(clock, recurring, []))).not.toBeNull()
  })
})

describe('banner status line', () => {
  const at = (h: number, min: number) => bannerStatus(istClock(ist(2026, 11, 12, h, min)).minutes, HOURS)

  it('says Opens at 10:00 at 09:59', () => {
    expect(at(9, 59)).toEqual({ isOpen: false, label: 'Opens at 10:00' })
  })
  it('says Open now · until 23:00 at 10:00', () => {
    expect(at(10, 0)).toEqual({ isOpen: true, label: 'Open now · until 23:00' })
  })
  it('still says open at 22:59', () => {
    expect(at(22, 59)).toEqual({ isOpen: true, label: 'Open now · until 23:00' })
  })
  it('says it opens tomorrow at 23:00', () => {
    expect(at(23, 0)).toEqual({ isOpen: false, label: 'Opens at 10:00 tomorrow' })
  })
})
