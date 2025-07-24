"use client"
import React, { useState } from 'react';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/shared/ProductCard';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { Product } from '@/lib/types';

export function FeaturedProductsSection() {
  const [activeTab, setActiveTab] = useState('new');

  const getFilteredProducts = (tab: string): Product[] => {
    switch(tab) {
      case 'new':
        return products.filter(p => p.tags?.includes('new')).slice(0, 8);
      case 'featured':
         return [...products].sort((a,b) => b.reviews - a.reviews).slice(0,8);
      case 'top-rated':
        return [...products].sort((a,b) => b.rating - a.rating).slice(0, 8);
      default:
        return [];
    }
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="font-semibold text-secondary">New & Noteworthy</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Discover What's New</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Check out the freshest arrivals and best-selling products from our local partners.
          </p>
        </div>

        <Tabs defaultValue="new" onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:w-fit mx-auto h-auto mb-8">
                <TabsTrigger value="new">New Arrival</TabsTrigger>
                <TabsTrigger value="featured">Featured</TabsTrigger>
                <TabsTrigger value="top-rated">Top Rated</TabsTrigger>
            </TabsList>
             <TabsContent value="new">
                <ProductCarousel products={getFilteredProducts('new')} />
             </TabsContent>
             <TabsContent value="featured">
                 <ProductCarousel products={getFilteredProducts('featured')} />
            </TabsContent>
            <TabsContent value="top-rated">
                 <ProductCarousel products={getFilteredProducts('top-rated')} />
            </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

const ProductCarousel = ({ products }: { products: Product[] }) => (
    <Carousel
        opts={{
            align: "start",
            loop: products.length > 4,
        }}
        className="w-full"
    >
        <CarouselContent>
            {products.map((product) => (
            <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <div className="p-1">
                <ProductCard product={product} />
                </div>
            </CarouselItem>
            ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
    </Carousel>
);
