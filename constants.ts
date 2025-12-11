import { MenuItem } from './types';

// Helper to format currency
export const formatRWF = (amount: number) => {
  return new Intl.NumberFormat('en-RW', { style: 'currency', currency: 'RWF', maximumFractionDigits: 0 }).format(amount);
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Speedster Double Burger',
    description: 'Double beef patty, cheddar, secret sauce, lettuce, tomato on a brioche bun.',
    price: 9500,
    category: 'burgers',
    image: 'https://picsum.photos/400/300?random=1',
    calories: 850,
    prepTimeMins: 8
  },
  {
    id: '2',
    name: 'Crispy Road Chicken',
    description: 'Fried chicken breast, pickles, spicy mayo, coleslaw.',
    price: 8000,
    category: 'burgers',
    image: 'https://picsum.photos/400/300?random=2',
    calories: 700,
    prepTimeMins: 10
  },
  {
    id: '3',
    name: 'Turbo Fries',
    description: 'Crispy shoestring fries with sea salt.',
    price: 3500,
    category: 'sides',
    image: 'https://picsum.photos/400/300?random=3',
    calories: 350,
    prepTimeMins: 3
  },
  {
    id: '4',
    name: 'Onion Rings',
    description: 'Beer-battered onion rings with ranch dip.',
    price: 4000,
    category: 'sides',
    image: 'https://picsum.photos/400/300?random=4',
    calories: 450,
    prepTimeMins: 4
  },
  {
    id: '5',
    name: 'Nitro Cold Brew',
    description: 'Smooth cold brew coffee infused with nitrogen.',
    price: 3500,
    category: 'drinks',
    image: 'https://picsum.photos/400/300?random=5',
    calories: 5,
    prepTimeMins: 1
  },
  {
    id: '6',
    name: 'Vanilla Shake',
    description: 'Classic vanilla bean milkshake with whipped cream.',
    price: 5000,
    category: 'drinks',
    image: 'https://picsum.photos/400/300?random=6',
    calories: 600,
    prepTimeMins: 3
  },
  {
    id: '7',
    name: 'Family Pit Stop Box',
    description: '4 Burgers, 4 Fries, 4 Drinks.',
    price: 45000,
    category: 'combos',
    image: 'https://picsum.photos/400/300?random=7',
    calories: 3200,
    prepTimeMins: 15
  },
  {
    id: '8',
    name: 'Driver Energy Combo',
    description: 'Double Burger + Large Coffee + Fries.',
    price: 15000,
    category: 'combos',
    image: 'https://picsum.photos/400/300?random=8',
    calories: 1200,
    prepTimeMins: 8
  }
];

export const CATEGORIES = ['all', 'burgers', 'combos', 'sides', 'drinks'];
