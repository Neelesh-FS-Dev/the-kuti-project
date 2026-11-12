import type { ReelItem } from '../types'

/**
 * Reels from the supplied archive, 9:16. Only reels with no visible people
 * are included. Titles are neutral labels, not captions. Pinned is an
 * editorial choice to confirm with the client.
 */
export const reels = [
  { id: 'r01', src: '/media/reel-01.mp4', poster: '/media/reel-01-poster.jpg', title: 'Kuti reel: sandwiches', category: 'food', pinned: false, people: false, permission: null },
  { id: 'r02', src: '/media/reel-02.mp4', poster: '/media/reel-02-poster.jpg', title: 'Kuti reel: espresso', category: 'coffee', pinned: true, people: false, permission: null },
  { id: 'r03', src: '/media/reel-03.mp4', poster: '/media/reel-03-poster.jpg', title: 'Kuti reel: espresso pull', category: 'coffee', pinned: false, people: false, permission: null },
  { id: 'r04', src: '/media/reel-04.mp4', poster: '/media/reel-04-poster.jpg', title: 'Kuti reel: cold brew', category: 'coffee', pinned: false, people: false, permission: null },
  { id: 'r05', src: '/media/reel-05.mp4', poster: '/media/reel-05-poster.jpg', title: 'Kuti reel: the café in the evening', category: 'venue', pinned: false, people: false, permission: null },
  { id: 'r06', src: '/media/reel-06.mp4', poster: '/media/reel-06-poster.jpg', title: 'Kuti reel: drinks trio', category: 'coffee', pinned: false, people: false, permission: null },
  { id: 'r07', src: '/media/reel-07.mp4', poster: '/media/reel-07-poster.jpg', title: 'Kuti reel: toast', category: 'food', pinned: false, people: false, permission: null },
  { id: 'r08', src: '/media/reel-08.mp4', poster: '/media/reel-08-poster.jpg', title: 'Kuti reel: truffle oats', category: 'food', pinned: false, people: false, permission: null },
] satisfies ReelItem[]
