import type { Chapter } from '../types'

/** Three home chapters: the café's day, morning to evening. Copy is a placeholder. */
export const chapters = [
  {
    id: 'morning',
    title: 'Morning',
    copy: '[PLACEHOLDER: one line about morning coffee.]',
    image: '/media/gallery-17.jpg',
    imageAlt: 'A cup of Biscoff cappuccino on a wooden table.',
    link: { label: 'See the menu', to: '/menu' },
  },
  {
    id: 'afternoon',
    title: 'Afternoon',
    copy: '[PLACEHOLDER: one line about afternoon food and brunch.]',
    image: '/media/gallery-22.jpg',
    imageAlt: 'A bowl of curry and rice, photographed from above.',
    link: { label: 'See the menu', to: '/menu' },
  },
  {
    id: 'evening',
    title: 'Evening',
    copy: '[PLACEHOLDER: one line about evening events.]',
    image: '/media/gallery-12.jpg',
    imageAlt: 'A music poster announcing a live music night at Kuti.',
    link: { label: "This week's events", to: '/events' },
  },
] satisfies Chapter[]
