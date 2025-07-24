"use client"
import React, { useState } from 'react';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/shared/ProductCard';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { Product } from '@/lib/types';

export function FeaturedProductsSection() {
  const [activeTab, setActiveTab] = useState('popular');

  const getFilteredProducts = (): Product[] => {
    switch(activeTab) {
      case 'new':
        return products.filter(p => p.tags?.includes('new')).slice(0, 8);
      case 'organic':
        return products.filter(p => p.tags?.includes('organic')).slice(0, 8);
      case 'sale':
         return products.filter(p => p.tags?.includes('sale')).slice(0, 8);
      case 'popular':
      default:
        return [...products].sort((a,b) => b.reviews - a.reviews).slice(0,8);
    }
  }

  const filteredProducts = getFilteredProducts();

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Best Selling Products</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Check out the freshest arrivals and best-selling products from our local partners.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 md:w-fit mx-auto h-auto mb-8">
                <TabsTrigger value="popular">Popular</TabsTrigger>
                <TabsTrigger value="new">New</TabsTrigger>
                <TabsTrigger value="organic">Organic</TabsTrigger>
                <TabsTrigger value="sale">On Sale</TabsTrigger>
            </TabsList>
             <TabsContent value={activeTab}>
                <Carousel
                opts={{
                    align: "start",
                    loop: filteredProducts.length > 4,
                }}
                className="w-full"
                >
                <CarouselContent>
                    {filteredProducts.map((product) => (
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
            </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
