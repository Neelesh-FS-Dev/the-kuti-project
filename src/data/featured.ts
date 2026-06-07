import type { FeaturedItem } from '../types'

/** Highlight cards shown on the home page. */
export const featured: FeaturedItem[] = [
  {
    name: 'Matcha Latte',
    category: 'Matcha',
    description:
      'Ceremonial-grade matcha whisked into silky steamed milk — grassy, smooth and quietly energising.',
    accent: 'from-matcha/80 to-matchadeep',
  },
  {
    name: 'Truffle & Parm Fries',
    category: 'Small Bites',
    description:
      'Golden fries tossed in truffle oil and finished with a flurry of shaved parmesan.',
    accent: 'from-clay to-mocha',
  },
  {
    name: 'Gyoza',
    category: 'Small Bites',
    description:
      'Pan-seared dumplings with a juicy vegetable filling and a bright, tangy dip.',
    accent: 'from-mocha to-coffee',
  },
  {
    name: "Grandma's Margarita Pizza",
    category: 'Pizzas',
    description:
      'Slow-proofed dough, San Marzano tomato, fresh mozzarella and fragrant basil.',
    accent: 'from-coffee to-espresso',
  },
  {
    name: 'Tiramisu',
    category: 'Desserts',
    description:
      'Coffee-soaked layers under airy mascarpone, dusted with bittersweet cocoa.',
    accent: 'from-mocha/90 to-espresso',
  },
]
