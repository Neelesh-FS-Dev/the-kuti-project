/**
 * Shared TypeScript interfaces for The Kuti Project website.
 */

export interface NavLink {
  label: string
  to: string
}

export interface SiteInfo {
  name: string
  tagline: string
  timezone: string
  /** 24-hour "HH:MM" strings. Confirm per day with the client. */
  hours: { open: string; close: string }
  phone: string
  phoneHref: string
  address: string
  addressLines: string[]
  instagram: string
  instagramUrl: string
  mapsUrl: string
  mapsEmbedUrl: string
  /** Null until the client supplies the menu PDF. */
  menuPdf: string | null
  /** Booking link. '#' until supplied. */
  bookingUrl: string
  showDemoBanner: boolean
  features: { catering: boolean; careers: boolean }
}

export type MenuTabId = 'coffee' | 'drinks' | 'food' | 'brunch'

export interface MenuSection {
  title: string
  items: string[]
}

export interface MenuTab {
  id: MenuTabId
  label: string
  /** Shown above the sections, for placeholder or intro copy. */
  note: string
  sections: MenuSection[]
}

export type EventKind = 'movie' | 'live' | 'karaoke' | 'special'

export interface RecurringEvent {
  id: string
  kind: Exclude<EventKind, 'special'>
  title: string
  /** 0 = Sunday … 6 = Saturday (matches Date.getUTCDay). */
  day: number
  /** 24-hour "HH:MM" in IST. */
  start: string
  description: string | null
  poster: string | null
  bookable: boolean
}

export interface OneOffEvent {
  id: string
  title: string
  /** ISO calendar date in IST, "YYYY-MM-DD". */
  date: string
  start: string
  description: string | null
  poster: string | null
  bookable: boolean
}

export type GalleryCategory = 'coffee' | 'food' | 'venue' | 'events'

export interface GalleryItem {
  id: string
  src: string
  alt: string
  category: GalleryCategory
  /** Must be reviewed before publishing. True means a person is visible. */
  people: boolean
  /** Permission reference from docs/permissions.md, required when people is true. */
  permission: string | null
}

export type ReelCategory = 'coffee' | 'food' | 'venue'

export interface ReelItem {
  id: string
  src: string
  poster: string
  title: string
  category: ReelCategory
  pinned: boolean
  people: boolean
  permission: string | null
}

export interface Chapter {
  id: string
  title: string
  copy: string
  image: string
  imageAlt: string
  link: NavLink
}
