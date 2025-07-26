import type { Product, Category, Testimonial, Farm, Brand } from './types';

export const categories: Category[] = [
  { id: 'fresh-produce', name: 'Fresh', image: 'https://placehold.co/80x80', dataAiHint: 'vegetables fruits' },
  { id: 'dairy-products', name: 'Milk', image: 'https://placehold.co/80x80', dataAiHint: 'milk carton' },
  { id: 'meat-poultry', name: 'Meat', image: 'https://placehold.co/80x80', dataAiHint: 'raw steak' },
  { id: 'bakery-items', name: 'Snacks', image: 'https://placehold.co/80x80', dataAiHint: 'potato chips' },
  { id: 'beverages', name: 'Beverages', image: 'https://placehold.co/80x80', dataAiHint: 'juice bottle' },
  { id: 'pantry-staples', name: 'Beauty', image: 'https://placehold.co/80x80', dataAiHint: 'cosmetics cream' },
  { id: 'frozen-foods', name: 'Bread', image: 'https://placehold.co/80x80', dataAiHint: 'fresh bread' },
  { id: 'organic-goods', name: 'Eggs', image: 'https://placehold.co/80x80', dataAiHint: 'eggs carton' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Organic Heirloom Tomatoes',
    description: 'Juicy, sweet, and bursting with flavor. Our heirloom tomatoes are grown with care and picked at peak ripeness.',
    price: 4.99,
    images: ['https://placehold.co/400x400', 'https://placehold.co/400x400', 'https://placehold.co/400x400'],
    category: 'Fresh Produce',
    vendor: 'Green Valley Farms',
    rating: 4.8,
    reviews: 124,
    stock: 50,
    tags: ['organic', 'fresh', 'new'],
    dataAiHint: 'heirloom tomatoes'
  },
  {
    id: '2',
    name: 'Organic Cucumbers',
    description: 'Crisp and refreshing organic cucumbers, perfect for salads and snacks.',
    price: 2.50,
    images: ['https://placehold.co/400x400'],
    category: 'Fresh Produce',
    vendor: 'Sunny Meadow Homestead',
    rating: 4.9,
    reviews: 210,
    stock: 30,
    tags: ['fresh', 'organic'],
    dataAiHint: 'cucumbers'
  },
  {
    id: '3',
    name: 'Red Apples',
    description: 'Sweet and crunchy red apples, great for a healthy snack.',
    price: 3.00,
    images: ['https://placehold.co/400x400'],
    category: 'Fresh Produce',
    vendor: 'Orchard Hill',
    rating: 4.7,
    reviews: 98,
    stock: 25,
    tags: ['new', 'sale'],
    dataAiHint: 'red apples'
  },
  {
    id: '4',
    name: 'Green Bell Pepper',
    description: 'Fresh and crisp green bell peppers, ideal for cooking and salads.',
    price: 1.99,
    images: ['https://placehold.co/400x400'],
    category: 'Fresh Produce',
    vendor: 'Orchard Hill',
    rating: 4.6,
    reviews: 75,
    stock: 100,
    tags: ['fresh', 'sale'],
    dataAiHint: 'green bell pepper'
  },
  {
    id: '5',
    name: 'Green Cabbage',
    description: 'A fresh head of green cabbage, perfect for slaws and stews.',
    price: 2.99,
    images: ['https://placehold.co/400x400'],
    category: 'Fresh Produce',
    vendor: 'Creekstone Ranch',
    rating: 4.8,
    reviews: 150,
    stock: 40,
    tags: ['organic'],
    dataAiHint: 'cabbage'
  },
  {
    id: '6',
    name: 'Fresh Organic Carrots',
    description: 'A bunch of sweet and crunchy organic carrots, perfect for roasting, juicing, or snacking.',
    price: 3.49,
    images: ['https://placehold.co/400x400'],
    category: 'Fresh Produce',
    vendor: 'Green Valley Farms',
    rating: 4.7,
    reviews: 88,
    stock: 70,
    tags: ['organic', 'fresh', 'new'],
    dataAiHint: 'fresh carrots'
  },
   {
    id: '7',
    name: 'Gala Apples',
    description: 'Sweet and crisp Gala apples, sold by the pound.',
    price: 2.49,
    images: ['https://placehold.co/400x400'],
    category: 'Fresh Produce',
    vendor: 'Green Valley Farms',
    rating: 4.7,
    reviews: 88,
    stock: 70,
    tags: ['fresh', 'new'],
    dataAiHint: 'gala apples'
  },
  {
    id: '8',
    name: 'Red Bell Pepper',
    description: 'Sweet and vibrant red bell peppers, perfect for adding color and flavor to any dish.',
    price: 2.25,
    images: ['https://placehold.co/400x400'],
    category: 'Fresh Produce',
    vendor: 'The Curd Nerd',
    rating: 4.8,
    reviews: 112,
    stock: 35,
    tags: ['sale'],
    dataAiHint: 'red bell pepper'
  }
];

export const testimonials: Testimonial[] = [
    {
        name: 'Sarah L.',
        location: 'Greenwood',
        comment: 'The quality of the produce is unmatched. I love knowing I\'m supporting local farmers and feeding my family the best.',
        image: 'https://placehold.co/100x100',
        rating: 5
    },
    {
        name: 'Mike R.',
        location: 'Oakdale',
        comment: 'SmartSupply has changed the way I shop for groceries. The convenience and freshness are incredible. Highly recommended!',
        image: 'https://placehold.co/100x100',
        rating: 5
    },
    {
        name: 'Jessica P.',
        location: 'Maple Creek',
        comment: 'As a small farmer, this platform has given me access to a whole new market. It\'s easy to use and has been great for my business.',
        image: 'https://placehold.co/100x100',
        rating: 5
    },
    {
        name: 'David Chen',
        location: 'Greenwood',
        comment: 'I\'m consistently impressed with the variety and quality. The featured farms section helped me discover some amazing local producers I never knew about.',
        image: 'https://placehold.co/100x100',
        rating: 4
    },
    {
        name: 'Emily White',
        location: 'Oakdale',
        comment: 'The fruits are always so fresh and juicy. My kids love the apples and berries. A fantastic service!',
        image: 'https://placehold.co/100x100',
        rating: 5
    },
];

export const farms: Farm[] = [
    { id: '1', name: 'Green Valley Farms', logo: 'https://placehold.co/100x100', location: 'Greenwood', management: 'SmartSupply-managed', rating: 4.8, reviews: 124, dataAiHint: 'farm logo' },
    { id: '2', name: 'Sunny Meadow Homestead', logo: 'https://placehold.co/100x100', location: 'Oakdale', management: 'Self-managed', rating: 4.9, reviews: 210, dataAiHint: 'farm logo' },
    { id: '3', name: 'Orchard Hill', logo: 'https://placehold.co/100x100', location: 'Maple Creek', management: 'Self-managed', rating: 4.6, reviews: 75, dataAiHint: 'farm logo' },
    { id: '4', name: 'Creekstone Ranch', logo: 'https://placehold.co/100x100', location: 'Greenwood', management: 'SmartSupply-managed', rating: 4.8, reviews: 150, dataAiHint: 'farm logo' },
    { id: '5', name: 'The Local Loaf', logo: 'https://placehold.co/100x100', location: 'Oakdale', management: 'Self-managed', rating: 4.7, reviews: 98, dataAiHint: 'farm logo' },
    { id: '6', name: 'Bee-utiful Honey Co.', logo: 'https://placehold.co/100x100', location: 'Maple Creek', management: 'Self-managed', rating: 4.9, reviews: 180, dataAiHint: 'farm logo' }
];

export const brands: Brand[] = [
    { id: '1', name: 'Story', logo: 'https://placehold.co/150x50' },
    { id: '2', name: 'Thunder', logo: 'https://placehold.co/150x50' },
    { id: '3', name: 'Milk', logo: 'https://placehold.co/150x50' },
    { id: '4', name: 'Coconut', logo: 'https://placehold.co/150x50' },
    { id: '5', name: 'Thunder', logo: 'https://placehold.co/150x50' },
];
