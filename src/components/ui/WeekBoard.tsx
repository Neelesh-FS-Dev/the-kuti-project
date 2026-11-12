import { oneOffEvents } from '../../data/events'
import { recurring } from '../../data/recurring'
import { site } from '../../data/site'
import { buildWeek, fromMinutes, istClock, nextUp, openStatus, toMinutes, WEEKDAYS } from '../../lib/time'
import { useNow } from '../../lib/useNow'

const kindLabel = { movie: 'Movie Night', live: 'Live Music', karaoke: 'Karaoke', special: 'Special' } as const

// Sticker colour per event kind. The posters use the same three colours.
const sticker = {
  movie: 'bg-yellow text-black',
  live: 'bg-pink text-black',
  karaoke: 'bg-teal text-cream',
  special: 'bg-paper text-black ring-1 ring-black',
} as const

/**
 * Seven-day board from today, in IST. Each event is a poster-style sticker with
 * its time as text. Before the browser clock is ready it shows the weekly line-up
 * without dates, so prerendered HTML has no stale "today".
 */
export default function WeekBoard() {
  const now = useNow()

  if (!now) {
    return (
      <ol className="grid gap-3 md:grid-cols-3">
        {recurring.map((r) => (
          <li key={r.id} className={`rounded-[12px] p-5 ${sticker[r.kind]}`}>
            <p className="poster-label text-2xl">{r.title}</p>
            <p className="mt-2 text-sm font-medium">
              {WEEKDAYS[r.day]} · {fromMinutes(toMinutes(r.start))} IST
            </p>
          </li>
        ))}
      </ol>
    )
  }

  const clock = istClock(now)
  const days = buildWeek(clock, recurring, oneOffEvents)
  const next = nextUp(clock, days)
  const status = openStatus(clock.minutes, site.hours)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-black" role="status">
          {status.label}
          {!status.isOpen && ' · the week is below'}
        </p>
        {next && (
          <p className="flex flex-wrap items-center gap-2 text-sm text-black">
            <span className="poster-label rounded-full bg-black px-3 py-1 text-xs text-yellow">Next up</span>
            <span className="font-medium">
              {next.title} · {next.dayOffset === 0 ? 'today' : days[next.dayOffset].label} at {next.start}
            </span>
          </p>
        )}
      </div>

      <ol className="grid gap-3 lg:grid-cols-7">
        {days.map((day) => (
          <li key={day.dateKey} className={day.isToday ? 'fade-in' : undefined}>
            <div
              className={`flex h-full flex-row gap-4 rounded-[12px] border p-4 lg:flex-col lg:gap-3 ${
                day.isToday ? 'border-teal bg-teal text-cream' : 'border-black/15 bg-paper text-black'
              }`}
            >
              <div className="flex min-w-[6.5rem] flex-col lg:min-w-0 lg:flex-row lg:items-baseline lg:justify-between lg:gap-2">
                <p className="poster-label text-xl">{WEEKDAYS[day.weekday].slice(0, 3)}</p>
                <div className="flex items-center gap-2">
                  {day.isToday && (
                    <span className="poster-label rounded-full bg-yellow px-2 py-0.5 text-xs text-black">Today</span>
                  )}
                  <p className={`text-xs ${day.isToday ? 'text-cream' : 'text-ink-muted'}`}>{day.label}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-2">
                {day.items.length === 0 ? (
                  <p className={`text-sm ${day.isToday ? 'text-cream' : 'text-ink-muted'}`}>Coffee and brunch</p>
                ) : (
                  day.items.map((item) => (
                    <p
                      key={`${day.offset}-${item.id}`}
                      className={`poster-label w-fit rounded-md px-2 py-1 text-sm ${sticker[item.kind]}`}
                    >
                      {item.title} · {item.start}
                      <span className="sr-only"> ({kindLabel[item.kind]})</span>
                    </p>
                  ))
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
