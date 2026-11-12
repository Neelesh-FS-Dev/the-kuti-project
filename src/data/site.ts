import type { NavLink, SiteInfo } from '../types'

/**
 * Café details. Anything not confirmed by the client is marked [PLACEHOLDER]
 * in the UI or left null here. Address and phone come from the existing build.
 */
export const site = {
  name: 'The Kuti Project',
  tagline: 'Crafted Coffee • Thoughtful Food • Unhurried Moments',
  timezone: 'Asia/Kolkata',
  hours: { open: '10:00', close: '23:00' },
  phone: '+91 86689 95947',
  phoneHref: 'tel:+918668995947',
  address:
    'Survey 128/3, Plot 147, RK Villa, Ram Indu Park Colony, Baner, Pune',
  addressLines: [
    'Survey 128/3, Plot 147, RK Villa',
    'Ram Indu Park Colony, Baner',
    'Pune, Maharashtra',
  ],
  instagram: '@kutipune',
  instagramUrl: 'https://www.instagram.com/kutipune',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Kuti+Project+Ram+Indu+Park+Baner+Pune',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Ram+Indu+Park+Colony+Baner+Pune&output=embed',
  menuPdf: null,
  bookingUrl: '#',
  showDemoBanner: true,
  features: { catering: false, careers: false },
} satisfies SiteInfo

export const navLinks: NavLink[] = [
  { label: 'Menu', to: '/menu' },
  { label: 'Events', to: '/events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reels', to: '/reels' },
  { label: 'About', to: '/about' },
  { label: 'Visit', to: '/visit' },
]
