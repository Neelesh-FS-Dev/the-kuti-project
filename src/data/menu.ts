import type { MenuCategory } from '../types'

/**
 * Full menu for The Kuti Project. 100% vegetarian.
 * Descriptions are crafted in-house for the brand — no placeholder copy.
 */
export const menu: MenuCategory[] = [
  {
    id: 'matcha',
    title: 'Matcha',
    blurb: 'Stone-ground ceremonial matcha, whisked slow and served bright.',
    items: [
      {
        name: 'Iced Matcha Latte',
        description:
          'Ceremonial-grade matcha over chilled milk and a single ice-clear cube. Grassy, smooth, quietly energising.',
        tag: 'Signature',
      },
      {
        name: 'Matcha Latte',
        description:
          'Hand-whisked matcha folded into steamed milk for a warm, velvety cup with a gentle earthy finish.',
      },
      {
        name: "Izumi's Surprise Frappe",
        description:
          'Our blended matcha indulgence — frosty, lightly sweet and finished the way only Izumi would approve.',
        tag: 'House Favourite',
      },
    ],
  },
  {
    id: 'coffee',
    title: 'Coffee & Beverages',
    blurb:
      'Single-origin beans, dialled in daily. Pulled hot or poured long over ice.',
    groups: [
      {
        title: 'Hot Beverages',
        items: [
          {
            name: 'Americano',
            description: 'A clean, full-bodied shot lengthened with hot water.',
          },
          {
            name: 'Cappuccino',
            description: 'Espresso, steamed milk and a deep cap of dense foam.',
          },
          {
            name: 'Espresso',
            description: 'A concentrated, syrupy shot — the heart of it all.',
          },
          {
            name: 'Flat White',
            description: 'Double ristretto under silky micro-foam milk.',
          },
          {
            name: 'Latte',
            description: 'Smooth espresso lengthened with gently steamed milk.',
          },
          {
            name: 'Mocha',
            description: 'Espresso, steamed milk and rich dark chocolate.',
          },
          {
            name: 'Hot Chocolate Classic',
            description: 'Slow-melted couverture chocolate, warm and comforting.',
          },
          {
            name: 'Hot Chocolate Choco Nut',
            description: 'Classic hot chocolate with a roasted hazelnut swirl.',
          },
        ],
      },
      {
        title: 'Cold Beverages',
        items: [
          {
            name: 'Cafe Frappe',
            description: 'Blended iced coffee, thick, frothy and crowd-loved.',
          },
          {
            name: 'Hazelnut Frappe',
            description: 'Cafe frappe with toasted hazelnut through every sip.',
          },
          {
            name: "Lewis's Favourite Frappe",
            description: 'The blend Lewis keeps coming back for — ask and you’ll see.',
            tag: 'House Favourite',
          },
          {
            name: 'Iced Americano',
            description: 'Long black espresso poured over ice. Crisp and clean.',
          },
          {
            name: 'Iced Cappuccino',
            description: 'Chilled espresso and cold milk with an airy foam top.',
          },
          {
            name: 'Iced Mocha',
            description: 'Cold espresso, milk and dark chocolate over ice.',
          },
          {
            name: 'Regular Cold Brew',
            description: 'Steeped 18 hours for a smooth, low-acidity pour.',
          },
          {
            name: 'Come Back To Earth',
            description:
              'Vietnamese-style iced coffee — bold brew laced with sweetened condensed milk.',
            tag: 'Signature',
          },
        ],
      },
    ],
  },
  {
    id: 'small-bites',
    title: 'Small Bites',
    blurb: 'Plates made for sharing, lingering and second helpings.',
    items: [
      {
        name: 'Avo On Toast',
        description:
          'Smashed avocado on toasted sourdough with chilli, lemon and a crack of pepper.',
      },
      {
        name: 'Chipotle Cheese Fries',
        description: 'Crisp fries under smoky chipotle and a molten cheese pour.',
      },
      { name: 'Fries', description: 'Golden, sea-salted and impossible to stop.' },
      {
        name: 'Gyoza',
        description:
          'Pan-seared dumplings with a juicy vegetable filling and tangy dip.',
        tag: 'Bestseller',
      },
      {
        name: 'Loaded Nachos And Beans',
        description:
          'Tortilla chips piled with spiced beans, cheese, salsa and jalapeños.',
      },
      {
        name: 'Sabudana Croquettes',
        description:
          'Crisp sago-and-peanut croquettes — a comforting local twist.',
      },
      {
        name: 'Truffle And Parm Fries',
        description: 'Fries tossed in truffle oil and shaved parmesan.',
        tag: 'Signature',
      },
    ],
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    blurb: 'Pressed, stacked and built on fresh-baked bread.',
    items: [
      {
        name: 'Pesto And Mush',
        description:
          'Basil pesto, sautéed mushrooms and melted cheese, pressed warm.',
      },
      {
        name: 'Spinach And Corn',
        description: 'Creamy spinach and sweet corn in a toasted grilled stack.',
      },
    ],
  },
  {
    id: 'mains',
    title: 'Mains',
    blurb: 'Slow-simmered sauces and hand-finished plates for a proper sit-down.',
    items: [
      {
        name: 'Alfredo',
        description: 'Silky parmesan cream sauce over al dente pasta.',
      },
      {
        name: 'Aglio Olio Peperoncino',
        description: 'Garlic, olive oil and chilli flakes — simple and fiery.',
      },
      {
        name: 'Arrabbiata',
        description: 'Spicy slow-cooked tomato sauce with garlic and herbs.',
      },
      {
        name: 'Paneer Steak And Tomato Rice',
        description:
          'Seared marinated paneer steak over fragrant herbed tomato rice.',
        tag: 'Signature',
      },
      {
        name: 'Penne Seminara',
        description: 'Rustic penne in a rich, well-spiced house sauce.',
      },
    ],
  },
  {
    id: 'pizzas',
    title: 'Pizzas',
    blurb: 'Slow-proofed dough, blistered in the oven, dressed with intent.',
    items: [
      {
        name: "Grandma's Margarita",
        description: 'San Marzano tomato, fresh mozzarella and basil. A classic.',
        tag: 'Bestseller',
      },
      {
        name: 'Bianca White Parmesan Veggies',
        description: 'White base, parmesan and seasonal vegetables — no red sauce.',
      },
      {
        name: 'Kala Masala Cheese And Lasun Dust',
        description:
          'Kolhapuri-spiced kala masala, cheese and a dusting of garlic.',
        tag: 'Signature',
      },
      {
        name: 'Olives Jalapeno Peppers Pizza',
        description: 'Black olives, jalapeños and bell peppers over melted cheese.',
      },
    ],
  },
  {
    id: 'salads',
    title: 'Salads',
    blurb: 'Crisp, bright and made to balance the table.',
    items: [
      {
        name: 'Caesar Salad',
        description:
          'Crisp romaine, herbed croutons and shaved parmesan in a creamy dressing.',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    blurb: 'The sweet pause your coffee has been waiting for.',
    items: [
      {
        name: 'Soft Dough Cookie',
        description: 'Warm, gooey-centred cookie with melting chocolate pockets.',
      },
      {
        name: 'Tiramisu',
        description:
          'Coffee-soaked layers under airy mascarpone and a dusting of cocoa.',
        tag: 'Signature',
      },
      {
        name: 'Tres Leches',
        description: 'Three-milk soaked sponge — light, cool and quietly decadent.',
      },
    ],
  },
]
