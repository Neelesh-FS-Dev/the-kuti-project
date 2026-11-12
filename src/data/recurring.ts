import type { RecurringEvent } from '../types'

/**
 * Weekly line-up. Days and times come from the café's posters but are not
 * yet confirmed, so bookable stays false and descriptions stay placeholders.
 * [CONFIRM] all values with the client.
 */
export const recurring = [
  {
    id: 'movie-night',
    kind: 'movie',
    title: 'Movie Night',
    day: 5,
    start: '19:00',
    description: null,
    poster: null,
    bookable: false,
  },
  {
    id: 'live-music',
    kind: 'live',
    title: 'Live Music',
    day: 6,
    start: '19:00',
    description: null,
    poster: null,
    bookable: false,
  },
  {
    id: 'karaoke',
    kind: 'karaoke',
    title: 'Karaoke',
    day: 0,
    start: '14:00',
    description: null,
    poster: null,
    bookable: false,
  },
] satisfies RecurringEvent[]
