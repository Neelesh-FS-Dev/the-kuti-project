import type { GalleryItem } from '../types'

/**
 * Gallery photos from the supplied Instagram archive. Only images with no
 * visible people are included. Reviewed at thumbnail size, so re-check each
 * at full size before launch. See docs/permissions.md.
 */
export const gallery = [
  { id: 'g01', src: '/media/gallery-01.jpg', alt: 'The Kuti counter with its wordmark on a white wall.', category: 'venue', people: false, permission: null },
  { id: 'g02', src: '/media/gallery-02.jpg', alt: 'A caprese pizza with cherry tomatoes and mozzarella on paper.', category: 'food', people: false, permission: null },
  { id: 'g03', src: '/media/gallery-03.jpg', alt: 'A spinach and tomato pizza, seen from above.', category: 'food', people: false, permission: null },
  { id: 'g04', src: '/media/gallery-04.jpg', alt: 'A quiet corner with shelves of books and plants.', category: 'venue', people: false, permission: null },
  { id: 'g05', src: '/media/gallery-05.jpg', alt: 'A plate of sandwich with greens on a wooden table.', category: 'food', people: false, permission: null },
  { id: 'g06', src: '/media/gallery-06.jpg', alt: 'Green leaves and a plant, with a quiet reminder about pace.', category: 'venue', people: false, permission: null },
  { id: 'g07', src: '/media/gallery-07.jpg', alt: 'Close-up of green leaves in soft light.', category: 'venue', people: false, permission: null },
  { id: 'g08', src: '/media/gallery-08.jpg', alt: 'A plant against a dark background with a short line of text.', category: 'venue', people: false, permission: null },
  { id: 'g10', src: '/media/gallery-10.jpg', alt: 'A window seat with cushions and a warm drink on the table.', category: 'venue', people: false, permission: null },
  { id: 'g11', src: '/media/gallery-11.jpg', alt: 'A spread of brunch dishes and pizza on a wooden table.', category: 'food', people: false, permission: null },
  { id: 'g12', src: '/media/gallery-12.jpg', alt: 'A music calendar poster for live nights at Kuti.', category: 'events', people: false, permission: null },
  { id: 'g13', src: '/media/gallery-13.jpg', alt: 'Banana sundae French toast with chocolate sauce.', category: 'food', people: false, permission: null },
  { id: 'g14', src: '/media/gallery-14.jpg', alt: 'French toast topped with chocolate and ice cream.', category: 'food', people: false, permission: null },
  { id: 'g15', src: '/media/gallery-15.jpg', alt: 'A slice of French toast with chocolate drizzle on a plate.', category: 'food', people: false, permission: null },
  { id: 'g16', src: '/media/gallery-16.jpg', alt: 'Noodles with herbs and chilli on a dark plate.', category: 'food', people: false, permission: null },
  { id: 'g17', src: '/media/gallery-17.jpg', alt: 'A cup of Biscoff cappuccino on a wooden table.', category: 'coffee', people: false, permission: null },
  { id: 'g18', src: '/media/gallery-18.jpg', alt: 'Espresso and milk layered in a glass, with dark coffee below.', category: 'coffee', people: false, permission: null },
  { id: 'g19', src: '/media/gallery-19.jpg', alt: 'A latte with latte art in a white cup on a saucer.', category: 'coffee', people: false, permission: null },
  { id: 'g20', src: '/media/gallery-20.jpg', alt: 'A curry poster with a bowl of rice and curry.', category: 'food', people: false, permission: null },
  { id: 'g21', src: '/media/gallery-21.jpg', alt: 'A bowl of rice with curry on a wooden table.', category: 'food', people: false, permission: null },
  { id: 'g22', src: '/media/gallery-22.jpg', alt: 'A bowl of curry and rice, photographed from above.', category: 'food', people: false, permission: null },
  { id: 'g23', src: '/media/gallery-23.jpg', alt: 'A romesco-style baked dish in a dark pan.', category: 'food', people: false, permission: null },
  { id: 'g24', src: '/media/gallery-24.jpg', alt: 'A baked dish with cheese and vegetables in a dark pan.', category: 'food', people: false, permission: null },
  { id: 'g25', src: '/media/gallery-25.jpg', alt: 'A garden with string lights and trees at dusk.', category: 'venue', people: false, permission: null },
] satisfies GalleryItem[]
