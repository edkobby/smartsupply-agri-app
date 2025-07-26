import type { Product, Category, Testimonial, Farm, Brand } from './types';

export const categories: Category[] = [
  { id: 'seeds-fertilizers', name: 'Seeds', image: 'https://smartsupplyagridemo.netlify.app/assets/images/icons/categories/1.svg', dataAiHint: 'seeds bag' },
  { id: 'tools', name: 'Tools', image: 'https://smartsupplyagridemo.netlify.app/assets/images/icons/categories/2.svg', dataAiHint: 'farming tools' },
  { id: 'equipment', name: 'Equipment', image: 'https://smartsupplyagridemo.netlify.app/assets/images/icons/categories/3.svg', dataAiHint: 'tractor' },
  { id: 'irrigation', name: 'Irrigation', image: 'https://smartsupplyagridemo.netlify.app/assets/images/icons/categories/4.svg', dataAiHint: 'sprinkler' },
  { id: 'pesticides', name: 'Pesticides', image: 'https://smartsupplyagridemo.netlify.app/assets/images/icons/categories/5.svg', dataAiHint: 'pesticide spray' },
  { id: 'animal-feed', name: 'Animal Feed', image: 'https://smartsupplyagridemo.netlify.app/assets/images/icons/categories/6.svg', dataAiHint: 'livestock feed' },
  { id: 'safety-gear', name: 'Safety Gear', image: 'https://smartsupplyagridemo.netlify.app/assets/images/icons/categories/7.svg', dataAiHint: 'safety gloves' },
  { id: 'agri-tech', name: 'Agri-Tech', image: 'https://smartsupplyagridemo.netlify.app/assets/images/icons/categories/8.svg', dataAiHint: 'farm drone' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Organic Compost Fertilizer',
    description: 'Rich, organic compost to boost soil health and plant growth. Perfect for all types of crops.',
    price: 25.99,
    images: ['https://smartsupplyagridemo.netlify.app/assets/images/products/fertilizer.jpg', 'https://smartsupplyagridemo.netlify.app/assets/images/products/fertilizer-2.jpg'],
    category: 'Seeds & Fertilizers',
    vendor: 'Green Valley Organics',
    rating: 4.8,
    reviews: 124,
    stock: 50,
    tags: ['organic', 'new'],
    dataAiHint: 'fertilizer bag'
  },
  {
    id: '2',
    name: 'Heavy-Duty Garden Hoe',
    description: 'A durable garden hoe with a comfortable grip, designed for tough soil and long-lasting use.',
    price: 32.50,
    images: ['https://smartsupplyagridemo.netlify.app/assets/images/products/hoe.jpg'],
    category: 'Tools',
    vendor: 'FarmHand Tools',
    rating: 4.9,
    reviews: 210,
    stock: 30,
    tags: ['sale'],
    dataAiHint: 'garden hoe'
  },
  {
    id: '3',
    name: 'Heirloom Tomato Seeds',
    description: 'A variety pack of non-GMO, open-pollinated heirloom tomato seeds for a colorful and flavorful harvest.',
    price: 8.00,
    images: ['https://smartsupplyagridemo.netlify.app/assets/images/products/tomato-seeds.jpg'],
    category: 'Seeds & Fertilizers',
    vendor: 'Heritage Seed Co.',
    rating: 4.7,
    reviews: 98,
    stock: 25,
    tags: ['new', 'organic'],
    dataAiHint: 'seed packet'
  },
  {
    id: '4',
    name: 'Drip Irrigation Kit',
    description: 'A complete drip irrigation kit for a 1/2 acre plot. Conserves water and improves crop yield.',
    price: 150.99,
    images: ['https://smartsupplyagridemo.netlify.app/assets/images/products/irrigation-kit.jpg'],
    category: 'Irrigation',
    vendor: 'AquaGrow Systems',
    rating: 4.6,
    reviews: 75,
    stock: 100,
    tags: ['sale'],
    dataAiHint: 'irrigation kit'
  },
  {
    id: '5',
    name: 'Portable Power Sprayer',
    description: 'A 5-gallon portable power sprayer for efficient application of pesticides and fertilizers.',
    price: 299.99,
    images: ['https://smartsupplyagridemo.netlify.app/assets/images/products/sprayer.jpg'],
    category: 'Equipment',
    vendor: 'AgriPower',
    rating: 4.8,
    reviews: 150,
    stock: 40,
    tags: ['new'],
    dataAiHint: 'power sprayer'
  },
  {
    id: '6',
    name: 'Organic Chicken Feed',
    description: 'A 50lb bag of certified organic, non-GMO layer feed for healthy hens and nutritious eggs.',
    price: 45.00,
    images: ['https://smartsupplyagridemo.netlify.app/assets/images/products/chicken-feed.jpg'],
    category: 'Animal Feed',
    vendor: 'Homestead Feeds',
    rating: 4.7,
    reviews: 88,
    stock: 70,
    tags: ['organic', 'new'],
    dataAiHint: 'chicken feed'
  },
   {
    id: '7',
    name: 'All-Purpose Farm Shovel',
    description: 'A rugged, multi-purpose shovel for digging, scooping, and all farm tasks. Tempered steel head.',
    price: 42.49,
    images: ['https://smartsupplyagridemo.netlify.app/assets/images/products/shovel.jpg'],
    category: 'Tools',
    vendor: 'FarmHand Tools',
    rating: 4.7,
    reviews: 88,
    stock: 70,
    tags: [],
    dataAiHint: 'farm shovel'
  },
  {
    id: '8',
    name: 'Neem Oil Pesticide',
    description: 'A 32oz bottle of concentrated cold-pressed neem oil. An effective organic solution for pest control.',
    price: 22.25,
    images: ['https://smartsupplyagridemo.netlify.app/assets/images/products/neem-oil.jpg'],
    category: 'Pesticides',
    vendor: 'Green Valley Organics',
    rating: 4.8,
    reviews: 112,
    stock: 35,
    tags: ['organic', 'sale'],
    dataAiHint: 'neem oil'
  }
];

export const testimonials: Testimonial[] = [
    {
        name: 'John K.',
        location: 'Greenwood',
        comment: 'The quality of the equipment is top-notch. SmartSupply has become my go-to for all my farming needs.',
        image: 'https://smartsupplyagridemo.netlify.app/assets/images/avatar/1.png',
        rating: 5
    },
    {
        name: 'Maria G.',
        location: 'Oakdale',
        comment: 'Fast delivery and excellent customer service. The organic fertilizers have done wonders for my crops.',
        image: 'https://smartsupplyagridemo.netlify.app/assets/images/avatar/2.png',
        rating: 5
    },
    {
        name: 'David P.',
        location: 'Maple Creek',
        comment: 'As a small farmer, this platform gives me access to supplies I couldn\'t find locally. It\'s been a game-changer for my business.',
        image: 'https://smartsupplyagridemo.netlify.app/assets/images/avatar/3.png',
        rating: 5
    },
    {
        name: 'Chen W.',
        location: 'Greenwood',
        comment: 'I\'m consistently impressed with the variety and quality. The irrigation systems are efficient and easy to set up.',
        image: 'https://smartsupplyagridemo.netlify.app/assets/images/avatar/4.png',
        rating: 4
    },
    {
        name: 'Emily S.',
        location: 'Oakdale',
        comment: 'The seeds have a great germination rate. A fantastic and reliable service!',
        image: 'https://smartsupplyagridemo.netlify.app/assets/images/avatar/5.png',
        rating: 5
    },
];

export const farms: Farm[] = [
    { id: '1', name: 'Green Valley Organics', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/1.svg', location: 'Greenwood', management: 'SmartSupply-managed', rating: 4.8, reviews: 124, dataAiHint: 'farm logo' },
    { id: '2', name: 'FarmHand Tools', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/2.svg', location: 'Oakdale', management: 'Self-managed', rating: 4.9, reviews: 210, dataAiHint: 'farm logo' },
    { id: '3', name: 'Heritage Seed Co.', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/3.svg', location: 'Maple Creek', management: 'Self-managed', rating: 4.6, reviews: 75, dataAiHint: 'farm logo' },
    { id: '4', name: 'AquaGrow Systems', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/4.svg', location: 'Greenwood', management: 'SmartSupply-managed', rating: 4.8, reviews: 150, dataAiHint: 'farm logo' },
    { id: '5', name: 'AgriPower', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/5.svg', location: 'Oakdale', management: 'Self-managed', rating: 4.7, reviews: 98, dataAiHint: 'farm logo' },
    { id: '6', name: 'Homestead Feeds', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/1.svg', location: 'Maple Creek', management: 'Self-managed', rating: 4.9, reviews: 180, dataAiHint: 'farm logo' }
];

export const brands: Brand[] = [
    { id: '1', name: 'AgroMax', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/1.svg' },
    { id: '2', name: 'CropPro', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/2.svg' },
    { id: '3', name: 'FarmHand', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/3.svg' },
    { id: '4', 'name': 'SoilBoost', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/4.svg' },
    { id: '5', 'name': 'YieldMaster', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/5.svg' },
];
