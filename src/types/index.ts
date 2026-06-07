/**
 * Shared TypeScript interfaces for The Kuti Project website.
 */

export interface NavLink {
  label: string
  to: string
}

export interface MenuItem {
  name: string
  description?: string
  /** Optional tag, e.g. "Bestseller", "Signature" */
  tag?: string
}

export interface MenuSubGroup {
  title: string
  items: MenuItem[]
}

export interface MenuCategory {
  id: string
  title: string
  /** Short editorial blurb shown under the category title */
  blurb: string
  /** Flat list of items, OR sub-grouped items (e.g. Hot / Cold beverages) */
  items?: MenuItem[]
  groups?: MenuSubGroup[]
}

export interface FeaturedItem {
  name: string
  category: string
  description: string
  /** Gradient class used for the placeholder imagery */
  accent: string
}

export interface Feature {
  /** lucide-react icon name resolved in the component */
  icon: string
  title: string
  description: string
}

export interface Review {
  name: string
  initials: string
  rating: number
  date: string
  highlight: string
  body: string
  /** Optional source platform, e.g. "Google", "Zomato" */
  source?: string
}

export interface SiteInfo {
  name: string
  tagline: string
  taglineParts: string[]
  phone: string
  phoneHref: string
  address: string
  addressLines: string[]
  hours: string
  costForTwo: string
  instagram: string
  instagramUrl: string
  mapsUrl: string
  mapsEmbedUrl: string
  cuisines: string[]
}
