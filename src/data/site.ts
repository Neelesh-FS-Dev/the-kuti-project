import type { NavLink, SiteInfo } from '../types'

export const site: SiteInfo = {
  name: 'The Kuti Project',
  tagline: 'Crafted Coffee • Thoughtful Food • Unhurried Moments',
  taglineParts: ['Crafted Coffee', 'Thoughtful Food', 'Unhurried Moments'],
  phone: '+91 86689 95947',
  phoneHref: 'tel:+918668995947',
  address:
    'Survey 128/3, Plot 147, RK Villa, Ram Indu Park Colony, Baner, Pune',
  addressLines: [
    'Survey 128/3, Plot 147, RK Villa',
    'Ram Indu Park Colony, Baner',
    'Pune, Maharashtra',
  ],
  hours: '10:00 AM – 11:00 PM',
  costForTwo: '₹1,100 for two',
  instagram: '@kutipune',
  instagramUrl: 'https://www.instagram.com/kutipune',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Kuti+Project+Ram+Indu+Park+Baner+Pune',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Ram+Indu+Park+Colony+Baner+Pune&output=embed',
  cuisines: [
    'Specialty Coffee',
    'Cafe',
    'Pizza',
    'Sandwiches',
    'Fast Food',
    'Desserts',
    'Beverages',
  ],
}

export const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Visit Us', to: '/visit' },
]
