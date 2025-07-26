"use client"
import React, { useState } from 'react';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/shared/ProductCard';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Product } from '@/lib/types';
import { Button } from '../ui/button';
import Image from 'next/image';
import Link from 'next/link';

export function DealsSection() {
    const [activeTab, setActiveTab] = useState('deals');

    const getFilteredProducts = (tab: string): Product[] => {
        switch(tab) {
        case 'deals':
            return products.filter(p => p.tags?.includes('sale')).slice(0, 4);
        case 'on-sale':
            return products.filter(p => p.tags?.includes('sale')).slice(0, 4);
        case 'new-arrivals':
            return products.filter(p => p.tags?.includes('new')).slice(0, 4);
        default:
            return [];
        }
    }

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
                <div className="relative rounded-lg overflow-hidden h-full">
                    <Image
                        src="https://smartsupplyagridemo.netlify.app/assets/images/misc/deal-banner.jpg"
                        alt="Farming equipment"
                        width={300}
                        height={500}
                        className="object-cover w-full h-full"
                        data-ai-hint="farming equipment"
                    />
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center text-white p-4">
                        <h3 className="text-3xl font-bold">Quality Equipment</h3>
                        <p className="my-4">Get the best deals on farming machinery.</p>
                        <Button asChild variant="accent" className="rounded-md">
                            <Link href="/products?category=equipment">Shop Now</Link>
                        </Button>
                    </div>
                </div>
            </div>
            <div className="md:col-span-3">
                 <Tabs defaultValue="deals" onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-3 md:w-fit h-auto mb-10 bg-transparent p-0 border-b">
                        <TabsTrigger value="deals" className="rounded-none text-base data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent">Deals of the Day</TabsTrigger>
                        <TabsTrigger value="on-sale" className="rounded-none text-base data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent">On Sale</TabsTrigger>
                        <TabsTrigger value="new-arrivals" className="rounded-none text-base data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent">New Arrivals</TabsTrigger>
                    </TabsList>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                        {getFilteredProducts(activeTab).map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </Tabs>
            </div>
        </div>
      </div>
    </section>
  );
}
