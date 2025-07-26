"use client"
import React, { useState } from 'react';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/shared/ProductCard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { Product } from '@/lib/types';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function FeaturedProductsSection() {
  const [activeTab, setActiveTab] = useState('popular');

  const getFilteredProducts = (tab: string): Product[] => {
    switch(tab) {
      case 'popular':
        return [...products].sort((a,b) => b.reviews - a.reviews).slice(0, 8);
      case 'new':
        return products.filter(p => p.tags?.includes('new')).slice(0, 8);
      case 'organic':
        return products.filter(p => p.tags?.includes('organic')).slice(0, 8);
      case 'nearby':
        // Placeholder for nearby logic
        return products.slice(0, 8);
      default:
        return [];
    }
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
           <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">Popular Products</h2>
            <p className="mt-2 text-lg text-muted-foreground">
                Check out the freshest arrivals and best-selling products.
            </p>
           </div>
           <Button variant="outline" asChild className="border-accent text-accent hover:bg-accent hover:text-white rounded-md">
                <Link href="/products">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>

        <Tabs defaultValue="popular" onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 md:w-fit h-auto mb-10 bg-primary/5 rounded-full p-1">
                <TabsTrigger value="popular" className="rounded-full text-base data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg">Popular</TabsTrigger>
                <TabsTrigger value="new" className="rounded-full text-base data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg">New</TabsTrigger>
                <TabsTrigger value="organic" className="rounded-full text-base data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg">Organic</TabsTrigger>
                <TabsTrigger value="nearby" className="rounded-full text-base data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg">Nearby</TabsTrigger>
            </TabsList>
            <ProductGrid products={getFilteredProducts(activeTab)} />
        </Tabs>
      </div>
    </section>
  );
}

const ProductGrid = ({ products }: { products: Product[] }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
    </div>
);
