
"use client";

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { products, blogPosts } from '@/lib/data';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';

const productCategories = [
    { id: 'all-products', name: 'All Products'},
    { id: 'bakery', name: 'Bakery'},
    { id: 'dairy', name: 'Dairy'},
    { id: 'fruits', name: 'Fruits'},
    { id: 'grocery', name: 'Grocery'},
    { id: 'prepared-deli', name: 'Prepared & Deli'},
    { id: 'seafood-meat', name: 'Seafood & Meat'},
    { id: 'vegetables', name: 'Vegetables'},
]

const archives = [
    { name: 'August 2023', count: 3 },
    { name: 'December 2021', count: 5 },
]

export function BlogSidebar() {
  const blogCategories = Array.from(new Set(blogPosts.map(p => p.category))).map(cat => ({
    name: cat,
    count: blogPosts.filter(p => p.category === cat).length
  }));

  return (
    <aside className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Search</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search blog..." className="pl-10 h-12" />
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {blogCategories.map((cat) => (
              <li key={cat.name}>
                <Link href="#" className="flex justify-between items-center text-muted-foreground hover:text-primary group">
                  <span className="flex items-center">
                    <ChevronRight className="h-4 w-4 mr-2 transition-transform group-hover:translate-x-1"/>
                    {cat.name}
                  </span>
                  <span className="text-sm font-semibold">{cat.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle className="text-xl">Featured Products</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            {products.slice(0, 3).map(product => (
                <div key={product.id} className="flex items-center gap-4 group">
                    <div className="relative w-20 h-20 rounded-md overflow-hidden">
                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" data-ai-hint={product.dataAiHint}/>
                    </div>
                    <div>
                        <Link href={`/products/${product.id}`}><h4 className="font-semibold text-base group-hover:text-primary">{product.name}</h4></Link>
                         <div className="flex items-center gap-1 my-1">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < product.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}`} />
                            ))}
                        </div>
                        <p className="font-bold text-primary">₵{product.price.toFixed(2)}</p>
                    </div>
                </div>
            ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Recent Posts</CardTitle>
        </CardHeader>
        <CardContent>
           <ul className="space-y-3">
            {blogPosts.slice(0, 5).map((post) => (
              <li key={post.id}>
                <Link href={`/blog/${post.slug}`} className="flex items-start gap-4 group">
                    <div className="relative w-20 h-20 rounded-md overflow-hidden shrink-0">
                        <Image src={post.image} alt={post.title} fill className="object-cover" data-ai-hint={post.dataAiHint}/>
                    </div>
                    <div>
                         <h4 className="font-semibold text-base leading-tight group-hover:text-primary">{post.title}</h4>
                         <p className="text-sm text-muted-foreground mt-1">{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Product Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
             {productCategories.map((cat) => (
              <div key={cat.id} className="flex items-center space-x-3">
                <Checkbox id={cat.id} />
                <label htmlFor={cat.id} className="text-base font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 hover:text-primary cursor-pointer">
                  {cat.name}
                </label>
              </div>
            ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Archives</CardTitle>
        </CardHeader>
        <CardContent>
           <ul className="space-y-3">
            {archives.map((archive) => (
              <li key={archive.name}>
                <Link href="#" className="flex justify-between items-center text-muted-foreground hover:text-primary group">
                  <span className="flex items-center">
                    <ChevronRight className="h-4 w-4 mr-2 transition-transform group-hover:translate-x-1"/>
                    {archive.name}
                  </span>
                  <span className="text-sm font-semibold">{archive.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </aside>
  );
}
