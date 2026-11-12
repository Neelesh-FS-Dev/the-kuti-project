import type { MenuTab } from '../types'

/**
 * Menu item names carried over from the existing build. Prices and
 * descriptions are not confirmed, so they are not shown: every price reads
 * "₹ TBC" and no descriptions or tags are invented. 100% vegetarian per the
 * café's own listing.
 */
export const menu = [
  {
    id: 'coffee',
    label: 'Coffee',
    note: 'Prices are indicative. Final menu to follow.',
    sections: [
      {
        title: 'Hot',
        items: [
          'Americano',
          'Cappuccino',
          'Espresso',
          'Flat White',
          'Latte',
          'Mocha',
        ],
      },
      {
        title: 'Cold',
        items: [
          'Iced Americano',
          'Iced Cappuccino',
          'Iced Mocha',
          'Regular Cold Brew',
          'Come Back To Earth',
          'Cafe Frappe',
          'Hazelnut Frappe',
          "Lewis's Favourite Frappe",
        ],
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    note: 'Prices are indicative. Final menu to follow.',
    sections: [
      {
        title: 'Matcha',
        items: [
          'Iced Matcha Latte',
          'Matcha Latte',
          "Izumi's Surprise Frappe",
        ],
      },
      {
        title: 'Chocolate',
        items: ['Hot Chocolate Classic', 'Hot Chocolate Choco Nut'],
      },
    ],
  },
  {
    id: 'food',
    label: 'Food',
    note: 'Prices are indicative. Final menu to follow.',
    sections: [
      {
        title: 'Small bites',
        items: [
          'Avo On Toast',
          'Chipotle Cheese Fries',
          'Fries',
          'Gyoza',
          'Loaded Nachos And Beans',
          'Sabudana Croquettes',
          'Truffle And Parm Fries',
        ],
      },
      {
        title: 'Sandwiches',
        items: ['Pesto And Mush', 'Spinach And Corn'],
      },
      {
        title: 'Mains',
        items: [
          'Alfredo',
          'Aglio Olio Peperoncino',
          'Arrabbiata',
          'Paneer Steak And Tomato Rice',
          'Penne Seminara',
        ],
      },
      {
        title: 'Pizzas',
        items: [
          "Grandma's Margarita",
          'Bianca White Parmesan Veggies',
          'Kala Masala Cheese And Lasun Dust',
          'Olives Jalapeno Peppers Pizza',
        ],
      },
      { title: 'Salads', items: ['Caesar Salad'] },
      {
        title: 'Desserts',
        items: ['Soft Dough Cookie', 'Tiramisu', 'Tres Leches'],
      },
    ],
  },
  {
    id: 'brunch',
    label: 'Brunch',
    note: '[PLACEHOLDER: brunch menu to be confirmed by the café.]',
    sections: [],
  },
] satisfies MenuTab[]
