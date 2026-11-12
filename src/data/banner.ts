/**
 * Home banner content. Anything unconfirmed is marked [PLACEHOLDER] or [CONFIRM].
 * Image renditions live in public/media/banner-hero-*. They are separate from the gallery's
 * files, so the gallery is not affected by banner changes.
 */
export const banner = {
  headline: 'crafted coffee, thoughtful food.',
  subline: 'unhurried moments.',
  label: 'This week at kuti',
  weeklyLine: 'Movie nights Fridays, live music Saturdays, karaoke Sundays. [CONFIRM]',
  primary: { label: 'See the menu', to: '/menu' },
  secondary: { label: "This week's events", to: '/events' },
  address: 'Ram Indu Park Colony, Baner, Pune',
  image: {
    jpg780: '/media/banner-hero-780.jpg',
    jpgWide: '/media/banner-hero-wide.jpg',
    avif780: '/media/banner-hero-780.avif',
    avifWide: '/media/banner-hero-wide.avif',
    alt: 'Three café photos side by side: shelves of books and plants, the courtyard with tables under the trees, and a window seat with cushions.',
    objectPosition: 'center 50%',
    /** 24px AVIF, shown behind the photo while it loads. */
    blur: 'data:image/avif;base64,AAAAGGZ0eXBhdmlmAAAAAGF2aWZtaWYxAAABh21ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAHBpY3QAAAAAAAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAADnBpdG0AAAAAAAEAAAA4aWluZgAAAAAAAgAAABVpbmZlAgAAAAABAABhdjAxAAAAABVpbmZlAgAAAQACAABFeGlmAAAAABppcmVmAAAAAAAAAA5jZHNjAAIAAQABAAAAqmlwcnAAAACIaXBjbwAAABNjb2xybmNseAACAAIABoAAAAAMY2xsaQDLAEAAAAAUaXNwZQAAAAAAAAAYAAAADgAAAChjbGFwAAAAGAAAAAEAAAANAAAAAQAAAAAAAAAB/8AAAACAAAAAAAAJaXJvdAAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAGmlwbWEAAAAAAAAAAQABB4ECAwaHhIUAAAAsaWxvYwAAAABEAAACAAEAAAABAAAB/QAAAFMAAgAAAAEAAAGvAAAATgAAAAFtZGF0AAAAAAAAALEAAAAGRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAFoKADAAQAAAABAAADKgAAAAASAAoNAAAAAh30//gQICBoQDJAEAHYANNNNCjtN5tDlCwj9/OzsFQHwbapivMYj9F8M0PMGYd+BWuPC15rFzTW1hYRJFU3L2H22HDKeomGM/aSgA==',
  },
} as const
