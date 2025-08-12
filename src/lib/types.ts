

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  vendor: string;
  rating: number;
  reviews: number;
  stock: number;
  tags?: ('organic' | 'fresh' | 'new' | 'sale')[];
  dataAiHint?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  dataAiHint?: string;
  description?: string;
  itemCount?: number;
}

export interface Testimonial {
  name: string;
  location: string;
  comment: string;
  image: string;
  rating: number;
}

export interface Farm {
  id: string;
  name: string;
  logo: string;
  location: string;
  management: 'SmartSupply-managed' | 'Self-managed';
  rating: number;
  reviews: number;
  dataAiHint?: string;
  email?: string;
  phone?: string;
  status?: 'Active' | 'Pending' | 'Inactive';
  productsCount?: number;
  totalSales?: number;
  contactName?: string;
  description?: string;
  coverImage?: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
    author: string;
    date: string; // ISO 8601 format
    dataAiHint?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  date: string; // ISO 8601 format
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: OrderItem[];
  total: number;
}

export interface Address {
  id: string;
  name: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  isDefault: boolean;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    avatar: string;
    location: string;
    orders: number;
    totalSpent: number;
    status: 'Active' | 'New' | 'Inactive';
    phone?: string;
    notes?: string;
}

export interface HeroSlide {
  image: string;
  alt: string;
  hint: string;
  badge: string;
  title: string;
  description: string;
  primaryCta: {
    text: string;
    link: string;
  };
  secondaryCta: {
    text: string;
    link: string;
  };
}
