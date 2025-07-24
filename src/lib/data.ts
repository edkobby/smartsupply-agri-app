import type { Product, Category, Testimonial, Farm } from './types';

export const categories: Category[] = [
  { id: 'fresh-produce', name: 'Fresh Produce', image: 'https://placehold.co/150x150', dataAiHint: 'vegetables basket' },
  { id: 'organic-goods', name: 'Organic Goods', image: 'https://placehold.co/150x150', dataAiHint: 'organic food' },
  { id: 'dairy-products', name: 'Dairy Products', image: 'https://placehold.co/150x150', dataAiHint: 'milk cheese' },
  { id: 'meat-poultry', name: 'Meat & Poultry', image: 'https://placehold.co/150x150', dataAiHint: 'raw steak' },
  { id: 'bakery-items', name: 'Bakery Items', image: 'https://placehold.co/150x150', dataAiHint: 'fresh bread' },
  { id: 'pantry-staples', name: 'Pantry Staples', image: 'https://placehold.co/150x150', dataAiHint: 'flour sugar' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Organic Heirloom Tomatoes',
    description: 'Juicy, sweet, and bursting with flavor. Our heirloom tomatoes are grown with care and picked at peak ripeness.',
    price: 4.99,
    images: ['https://placehold.co/600x600', 'https://placehold.co/600x600', 'https://placehold.co/600x600'],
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
    name: 'Pasture-Raised Eggs',
    description: 'A dozen of our finest pasture-raised eggs. Rich yolks and firm whites make for the perfect breakfast.',
    price: 6.50,
    images: ['https://placehold.co/600x600', 'https://placehold.co/600x600'],
    category: 'Dairy Products',
    vendor: 'Sunny Meadow Homestead',
    rating: 4.9,
    reviews: 210,
    stock: 30,
    tags: ['fresh'],
    dataAiHint: 'eggs carton'
  },
  {
    id: '3',
    name: 'Artisanal Sourdough Bread',
    description: 'A crusty loaf of naturally leavened sourdough bread, made with organic flour and a whole lot of love.',
    price: 7.00,
    images: ['https://placehold.co/600x600'],
    category: 'Bakery Items',
    vendor: 'The Local Loaf',
    rating: 4.7,
    reviews: 98,
    stock: 25,
    tags: ['new'],
    dataAiHint: 'sourdough bread'
  },
  {
    id: '4',
    name: 'Granny Smith Apples',
    description: 'Crisp, tart, and perfect for baking or a healthy snack. Sold by the pound.',
    price: 2.99,
    images: ['https://placehold.co/600x600'],
    category: 'Fresh Produce',
    vendor: 'Orchard Hill',
    rating: 4.6,
    reviews: 75,
    stock: 100,
    tags: ['fresh', 'sale'],
    dataAiHint: 'green apples'
  },
  {
    id: '5',
    name: 'Grass-Fed Ground Beef',
    description: 'One pound of premium, lean grass-fed ground beef. Perfect for burgers, tacos, and more.',
    price: 9.99,
    images: ['https://placehold.co/600x600'],
    category: 'Meat & Poultry',
    vendor: 'Creekstone Ranch',
    rating: 4.8,
    reviews: 150,
    stock: 40,
    tags: ['organic'],
    dataAiHint: 'ground beef'
  },
  {
    id: '6',
    name: 'Raw Wildflower Honey',
    description: 'Unfiltered and unpasteurized honey, straight from the hive. A taste of nature\'s sweetness.',
    price: 12.00,
    images: ['https://placehold.co/600x600'],
    category: 'Pantry Staples',
    vendor: 'Bee-utiful Honey Co.',
    rating: 4.9,
    reviews: 180,
    stock: 60,
    tags: ['organic', 'new'],
    dataAiHint: 'honey jar'
  },
  {
    id: '7',
    name: 'Fresh Organic Carrots',
    description: 'A bunch of sweet and crunchy organic carrots, perfect for roasting, juicing, or snacking.',
    price: 3.49,
    images: ['https://placehold.co/600x600'],
    category: 'Fresh Produce',
    vendor: 'Green Valley Farms',
    rating: 4.7,
    reviews: 88,
    stock: 70,
    tags: ['organic', 'fresh', 'new'],
    dataAiHint: 'fresh carrots'
  },
  {
    id: '8',
    name: 'Sharp Cheddar Cheese',
    description: 'An 8oz block of aged sharp cheddar cheese, with a crumbly texture and nutty flavor.',
    price: 8.25,
    images: ['https://placehold.co/600x600'],
    category: 'Dairy Products',
    vendor: 'The Curd Nerd',
    rating: 4.8,
    reviews: 112,
    stock: 35,
    tags: [],
    dataAiHint: 'cheddar cheese'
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
    }
];

export const farms: Farm[] = [
    { id: '1', name: 'Green Valley Farms', logo: 'https://placehold.co/100x100', location: 'Greenwood', management: 'SmartSupply-managed', rating: 4.8, reviews: 124, dataAiHint: 'farm logo' },
    { id: '2', name: 'Sunny Meadow Homestead', logo: 'https://placehold.co/100x100', location: 'Oakdale', management: 'Self-managed', rating: 4.9, reviews: 210, dataAiHint: 'farm logo' },
    { id: '3', name: 'Orchard Hill', logo: 'https://placehold.co/100x100', location: 'Maple Creek', management: 'Self-managed', rating: 4.6, reviews: 75, dataAiHint: 'farm logo' },
    { id: '4', name: 'Creekstone Ranch', logo: 'https://placehold.co/100x100', location: 'Greenwood', management: 'SmartSupply-managed', rating: 4.8, reviews: 150, dataAiHint: 'farm logo' },
    { id: '5', name: 'The Local Loaf', logo: 'https://placehold.co/100x100', location: 'Oakdale', management: 'Self-managed', rating: 4.7, reviews: 98, dataAiHint: 'farm logo' },
    { id: '6', name: 'Bee-utiful Honey Co.', logo: 'https://placehold.co/100x100', location: 'Maple Creek', management: 'Self-managed', rating: 4.9, reviews: 180, dataAiHint: 'farm logo' }
];
