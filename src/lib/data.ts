

import type { Product, Category, Testimonial, Farm, Brand, BlogPost, Order, Address } from './types';

export const categories: Category[] = [
  { id: 'fruits', name: 'Fruits', image: 'https://images.unsplash.com/photo-157435234734_w=400', dataAiHint: 'fruits basket' },
  { id: 'vegetables', name: 'Vegetables', image: 'https://images.unsplash.com/photo-1590779276583-49_w=400', dataAiHint: 'vegetable crate' },
  { id: 'dairy-eggs', name: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1552890669-d_w=400', dataAiHint: 'milk eggs' },
  { id: 'meat-seafood', name: 'Meat & Seafood', image: 'https://images.unsplash.com/photo-1622393409_w=400', dataAiHint: 'fresh meat' },
  { id: 'bakery', name: 'Bakery', image: 'https://images.unsplash.com/photo-15813313_w=400', dataAiHint: 'fresh bread' },
  { id: 'pantry', name: 'Pantry', image: 'https://images.unsplash.com/photo-15809931_w=400', dataAiHint: 'pantry items' },
  { id: 'organic', name: 'Organic', image: 'https://images.unsplash.com/photo-1524222_w=400', dataAiHint: 'organic produce' },
  { id: 'prepared', name: 'Prepared', image: 'https://images.unsplash.com/photo-1550304_w=400', dataAiHint: 'prepared meal' },
];

export const fullCategories = [
    {
        id: 'vegetables',
        name: 'Fresh Vegetables',
        description: 'From leafy greens to root vegetables.',
        image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac8?q=80&w=2940&auto=format&fit=crop',
        itemCount: 42,
        dataAiHint: 'fresh vegetables'
    },
    {
        id: 'fruits',
        name: 'Fruits & Berries',
        description: 'Sweet, juicy, and full of flavor.',
        image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=2787&auto=format&fit=crop',
        itemCount: 56,
        dataAiHint: 'fresh fruits'
    },
    {
        id: 'dairy-eggs',
        name: 'Dairy & Eggs',
        description: 'Farm-fresh milk, cheese, and eggs.',
        image: 'https://images.unsplash.com/photo-1628088062854-37a1e856373b?q=80&w=2952&auto=format&fit=crop',
        itemCount: 25,
        dataAiHint: 'dairy products'
    },
    {
        id: 'meat-seafood',
        name: 'Meat & Seafood',
        description: 'Sustainably sourced and always fresh.',
        image: 'https://images.unsplash.com/photo-1615937691194-97dbf3f39424?q=80&w=2940&auto=format&fit=crop',
        itemCount: 30,
        dataAiHint: 'fresh meat'
    },
    {
        id: 'bakery',
        name: 'Artisan Bakery',
        description: 'Freshly baked breads and pastries.',
        image: 'https://images.unsplash.com/photo-1584486188544-dc2e1417aff1?q=80&w=2940&auto=format&fit=crop',
        itemCount: 18,
        dataAiHint: 'artisan bread'
    },
    {
        id: 'pantry',
        name: 'Pantry Staples',
        description: 'Grains, sauces, and essentials.',
        image: 'https://images.unsplash.com/photo-1594539113063-4552e4682496?q=80&w=2874&auto=format&fit=crop',
        itemCount: 80,
        dataAiHint: 'pantry items'
    },
    {
        id: 'organic',
        name: 'Organic Shop',
        description: 'Certified organic produce and products.',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2874&auto=format&fit=crop',
        itemCount: 95,
        dataAiHint: 'organic produce'
    },
    {
        id: 'seeds',
        name: 'Quality Seeds',
        description: 'Start your season with the best seeds.',
        image: 'https://images.unsplash.com/photo-1466692496532-6209b5085f97?q=80&w=2940&auto=format&fit=crop',
        itemCount: 120,
        dataAiHint: 'seeds planting'
    },
    {
        id: 'fertilizers',
        name: 'Fertilizers',
        description: 'Nourish your soil for a better yield.',
        image: 'https://images.unsplash.com/photo-1615114811284-956662d93704?q=80&w=2940&auto=format&fit=crop',
        itemCount: 35,
        dataAiHint: 'fertilizer bags'
    },
    {
        id: 'tools',
        name: 'Farming Tools',
        description: 'Durable and reliable tools for the job.',
        image: 'https://images.unsplash.com/photo-1455504490126-80ed4d5b63b0?q=80&w=2940&auto=format&fit=crop',
        itemCount: 75,
        dataAiHint: 'farming tools'
    }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Organic Strawberries',
    description: 'Sweet, juicy, and packed with flavor. Our organic strawberries are grown with care and picked at peak ripeness.',
    price: 8.50,
    images: ['https://images.unsplash.com/photo-1587486913049-52c181fd07ec?q=80&w=2940&auto=format&fit=crop', 'https://images.unsplash.com/photo-1588641775339-44b41c61853a?q=80&w=2874&auto=format&fit=crop'],
    category: 'Fruits',
    vendor: 'Sunshine Farms',
    rating: 4.9,
    reviews: 215,
    stock: 50,
    tags: ['organic', 'new', 'fresh'],
    dataAiHint: 'fresh strawberries'
  },
  {
    id: '2',
    name: 'Heirloom Tomatoes',
    description: 'A colorful assortment of heirloom tomatoes, bursting with rich, complex flavors. Perfect for salads and sauces.',
    price: 6.25,
    images: ['https://images.unsplash.com/photo-1582284540020-8acbe03f4924?q=80&w=2940&auto=format&fit=crop'],
    category: 'Vegetables',
    vendor: 'Green Valley Organics',
    rating: 4.8,
    reviews: 180,
    stock: 30,
    tags: ['sale', 'fresh'],
    dataAiHint: 'heirloom tomatoes'
  },
  {
    id: '3',
    name: 'Farm Fresh Eggs',
    description: 'A dozen large, brown, free-range eggs from happy, pasture-raised chickens. Notice the vibrant yolks!',
    price: 5.50,
    images: ['https://images.unsplash.com/photo-1598965675045-45c5e920360a?q=80&w=2940&auto=format&fit=crop'],
    category: 'Dairy & Eggs',
    vendor: 'Homestead Farms',
    rating: 4.9,
    reviews: 320,
    stock: 100,
    tags: ['new', 'fresh'],
    dataAiHint: 'farm eggs'
  },
  {
    id: '4',
    name: 'Artisanal Sourdough Bread',
    description: 'A crusty loaf of naturally leavened sourdough, made with organic flour and a long fermentation process.',
    price: 7.99,
    images: ['https://images.unsplash.com/photo-1589981422026-8d6281a8b3e8?q=80&w=2940&auto=format&fit=crop'],
    category: 'Bakery',
    vendor: 'The Local Loaf',
    rating: 4.7,
    reviews: 95,
    stock: 40,
    tags: ['sale', 'fresh'],
    dataAiHint: 'sourdough bread'
  },
  {
    id: '5',
    name: 'Fresh Spinach',
    description: 'Tender baby spinach leaves, triple-washed and ready to eat. Excellent for salads, smoothies, or sautéing.',
    price: 4.50,
    images: ['https://images.unsplash.com/photo-1576045057995-568f588f21fb?q=80&w=2874&auto=format&fit=crop'],
    category: 'Vegetables',
    vendor: 'Evergreen Acres',
    rating: 4.8,
    reviews: 150,
    stock: 80,
    tags: ['new', 'organic', 'fresh'],
    dataAiHint: 'fresh spinach'
  },
  {
    id: '6',
    name: 'Organic Blueberries',
    description: 'Plump and sweet organic blueberries, full of antioxidants. Perfect for snacking, baking, or on your morning oatmeal.',
    price: 9.00,
    images: ['https://images.unsplash.com/photo-1596591603953-60195c441a20?q=80&w=2940&auto=format&fit=crop'],
    category: 'Fruits',
    vendor: 'Sunshine Farms',
    rating: 4.9,
    reviews: 250,
    stock: 60,
    tags: ['organic', 'fresh'],
    dataAiHint: 'fresh blueberries'
  },
   {
    id: '7',
    name: 'Whole Milk',
    description: 'Creamy, delicious whole milk from grass-fed cows. Non-homogenized and gently pasteurized.',
    price: 4.75,
    images: ['https://images.unsplash.com/photo-1620189507195-68309c04c4d5?q=80&w=2940&auto=format&fit=crop'],
    category: 'Dairy & Eggs',
    vendor: 'Homestead Farms',
    rating: 4.8,
    reviews: 112,
    stock: 70,
    tags: ['fresh'],
    dataAiHint: 'milk bottle'
  },
  {
    id: '8',
    name: 'Rainbow Carrots',
    description: 'A beautiful bunch of rainbow carrots in various colors. Sweet, crunchy, and fun to eat.',
    price: 3.99,
    images: ['https://images.unsplash.com/photo-1590868309235-ea34bed7bd7f?q=80&w=2940&auto=format&fit=crop'],
    category: 'Vegetables',
    vendor: 'Green Valley Organics',
    rating: 4.7,
    reviews: 88,
    stock: 90,
    tags: ['organic', 'sale', 'fresh'],
    dataAiHint: 'rainbow carrots'
  }
];

export const testimonials: Testimonial[] = [
    {
        name: 'Sarah L.',
        location: 'Greenwood',
        comment: 'The quality of the produce is unmatched. I love knowing my food is coming from local farms. The strawberries were the best I\'ve ever had!',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
        rating: 5
    },
    {
        name: 'Michael B.',
        location: 'Oakdale',
        comment: 'Incredibly fast delivery and the freshest vegetables. It\'s like having a farmer\'s market at my front door. Highly recommend!',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
        rating: 5
    },
    {
        name: 'Jessica P.',
        location: 'Maple Creek',
        comment: 'As a busy mom, SmartSupply is a lifesaver. I can get healthy, organic food for my family without the hassle. The quality is always amazing.',
        image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400&auto=format&fit=crop',
        rating: 5
    },
    {
        name: 'David C.',
        location: 'Greenwood',
        comment: 'I\'m consistently impressed with the variety and freshness. The heirloom tomatoes were absolutely delicious.',
        image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop',
        rating: 4
    },
    {
        name: 'Emily R.',
        location: 'Oakdale',
        comment: 'The farm-fresh eggs have the most beautiful orange yolks. You can really taste the difference!',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop',
        rating: 5
    },
];

export const farms: Farm[] = [
    { id: '1', name: 'Green Valley Organics', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-1.svg', location: 'Greenwood', management: 'SmartSupply-managed', rating: 4.8, reviews: 124, dataAiHint: 'farm logo' },
    { id: '2', name: 'Sunshine Farms', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-2.svg', location: 'Oakdale', management: 'Self-managed', rating: 4.9, reviews: 210, dataAiHint: 'farm logo' },
    { id: '3', name: 'Homestead Farms', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-3.svg', location: 'Maple Creek', management: 'Self-managed', rating: 4.6, reviews: 75, dataAiHint: 'farm logo' },
    { id: '4', name: 'Evergreen Acres', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-4.svg', location: 'Greenwood', management: 'SmartSupply-managed', rating: 4.8, reviews: 150, dataAiHint: 'farm logo' },
    { id: '5', name: 'The Local Loaf', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-5.svg', location: 'Oakdale', management: 'Self-managed', rating: 4.7, reviews: 98, dataAiHint: 'farm logo' },
    { id: '6', name: 'Creekside Dairy', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-1.svg', location: 'Maple Creek', management: 'Self-managed', rating: 4.9, reviews: 180, dataAiHint: 'farm logo' }
];

export const brands: Brand[] = [
    { id: '1', name: 'Green Valley Organics', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-1.svg' },
    { id: '2', name: 'Sunshine Farms', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-2.svg' },
    { id: '3', name: 'Homestead Farms', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-3.svg' },
    { id: '4', 'name': 'Evergreen Acres', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-4.svg' },
    { id: '5', 'name': 'The Local Loaf', logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-5.svg' },
];

export const blogPosts: BlogPost[] = [
    {
        id: '1',
        slug: 'crisp-veggies-vibrant-health',
        title: 'Crisp veggies bring vibrant health',
        excerpt: 'We all intend to plan ahead, but too often let the day-to-day minutia get in the way of making a calendar for the year.',
        image: 'https://images.unsplash.com/photo-1540420773420-a36a77e009a4?q=80&w=800&auto=format&fit=crop',
        category: 'Nutrition',
        author: 'Jane Doe',
        date: '2023-08-11T10:00:00Z',
        dataAiHint: 'vegetable bowl'
    },
    {
        id: '2',
        slug: 'juicy-fruits-natures-delight',
        title: 'Juicy fruits, nature\'s sweet delight',
        excerpt: 'Never ever think of giving up. Winners never quit and quitters never win. Take all negative words out of your mental dictionary and focus.',
        image: 'https://images.unsplash.com/photo-1464965911861-746a04b4b4ae?q=80&w=800&auto=format&fit=crop',
        category: 'Health',
        author: 'John Smith',
        date: '2023-08-11T11:00:00Z',
        dataAiHint: 'fruit platter'
    },
    {
        id: '3',
        slug: 'leafy-greens-immune-system',
        title: 'Leafy greens for a strong immune system',
        excerpt: 'We all intend to plan ahead, but too often let the day-to-day minutia get in the way of making a calendar for the year.',
        image: 'https://images.unsplash.com/photo-1543362905-f2423ef7e062?q=80&w=800&auto=format&fit=crop',
        category: 'Farming',
        author: 'Emily White',
        date: '2023-08-05T14:30:00Z',
        dataAiHint: 'leafy greens'
    },
    {
        id: '4',
        slug: 'seasonal-produce-fresh-flavorful',
        title: 'Seasonal produce, fresh and flavorful',
        excerpt: 'The day-to-day minutia get in the way of making a calendar for the year. But it is not impossible to change this.',
        image: 'https://images.unsplash.com/photo-1615485210701-a39324a4a4e5?q=80&w=800&auto=format&fit=crop',
        category: 'Cooking',
        author: 'Michael Green',
        date: '2021-12-27T09:00:00Z',
        dataAiHint: 'seasonal vegetables'
    },
    {
        id: '5',
        slug: 'colorful-berries-antioxidants',
        title: 'Colorful berries, a burst of antioxidants',
        excerpt: 'We all intend to plan ahead, but too often let the day-to-day minutia get in the way of making a calendar for the year.',
        image: 'https://images.unsplash.com/photo-1626079922511-6daf2294101a?q=80&w=800&auto=format&fit=crop',
        category: 'Nutrition',
        author: 'Jane Doe',
        date: '2021-12-20T16:00:00Z',
        dataAiHint: 'mixed berries'
    },
    {
        id: '6',
        slug: 'farm-fresh-veggies-soil-to-table',
        title: 'Farm-fresh veggies, from soil to table',
        excerpt: 'We all intend to plan ahead, but too often let the day-to-day minutia get in the way of making a calendar for the year. Sure, you can\'t know every...',
        image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac8?q=80&w=800&auto=format&fit=crop',
        category: 'Farming',
        author: 'John Smith',
        date: '2021-12-05T11:45:00Z',
        dataAiHint: 'fresh vegetables'
    },
    {
        id: '7',
        slug: 'sustainability-in-modern-farming',
        title: 'Sustainability in Modern Farming',
        excerpt: 'Exploring the methods and benefits of sustainable agriculture and how it impacts our food and planet.',
        image: 'https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=800&auto=format&fit=crop',
        category: 'Farming',
        author: 'Emily White',
        date: '2023-07-22T10:00:00Z',
        dataAiHint: 'sustainable farming'
    },
    {
        id: '8',
        slug: 'the-art-of-composting',
        title: 'The Art of Composting at Home',
        excerpt: 'Turn your kitchen scraps into nutrient-rich soil. A beginner\'s guide to starting your own compost bin.',
        image: 'https://images.unsplash.com/photo-1604262226365-91a32235414a?q=80&w=800&auto=format&fit=crop',
        category: 'Gardening',
        author: 'Michael Green',
        date: '2023-06-15T13:00:00Z',
        dataAiHint: 'compost pile'
    }
];

export const orders: Order[] = [
  {
    id: 'SS-2024001',
    date: '2024-07-22T10:00:00Z',
    status: 'Delivered',
    items: [
      { productId: '1', name: 'Organic Strawberries', quantity: 2, price: 8.50 },
      { productId: '3', name: 'Farm Fresh Eggs', quantity: 1, price: 5.50 }
    ],
    total: 22.50
  },
  {
    id: 'SS-2024002',
    date: '2024-07-20T14:30:00Z',
    status: 'Shipped',
    items: [
      { productId: '2', name: 'Heirloom Tomatoes', quantity: 3, price: 6.25 },
      { productId: '4', name: 'Artisanal Sourdough Bread', quantity: 1, price: 7.99 }
    ],
    total: 26.74
  },
  {
    id: 'SS-2024003',
    date: '2024-07-19T09:15:00Z',
    status: 'Processing',
    items: [
      { productId: '5', name: 'Fresh Spinach', quantity: 2, price: 4.50 },
      { productId: '7', name: 'Whole Milk', quantity: 1, price: 4.75 }
    ],
    total: 13.75
  },
  {
    id: 'SS-2024004',
    date: '2024-07-18T18:00:00Z',
    status: 'Cancelled',
    items: [
      { productId: '6', name: 'Organic Blueberries', quantity: 1, price: 9.00 }
    ],
    total: 9.00
  },
   {
    id: 'SS-2024005',
    date: '2024-06-15T11:00:00Z',
    status: 'Delivered',
    items: [
      { productId: '8', name: 'Rainbow Carrots', quantity: 2, price: 3.99 },
      { productId: '3', name: 'Farm Fresh Eggs', quantity: 2, price: 5.50 }
    ],
    total: 18.98
  }
];

export const userAddresses: Address[] = [
    {
        id: '1',
        name: 'Jessica',
        street: '123 Green Way',
        city: 'Farmville',
        state: 'AG',
        zip: '54321',
        phone: '(123) 456-7890',
        isDefault: true,
    },
    {
        id: '2',
        name: 'Jessica',
        street: '456 Orchard Lane',
        apartment: 'Apt. B',
        city: 'Oakdale',
        state: 'AG',
        zip: '54322',
        phone: '(123) 555-0199',
        isDefault: false,
    }
]
