"use client"
import React, { useState } from 'react';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/shared/ProductCard';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Product } from '@/lib/types';
import { Button } from '../ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const bannerSlides = [
    {
        image: "https://smartsupplyagridemo.netlify.app/assets/images/misc/deal-banner.jpg",
        alt: "Farming equipment",
        hint: "farming equipment",
        title: "Quality Equipment",
        description: "Get the best deals on farming machinery.",
        link: "/products?category=equipment",
    },
    {
        image: "https://smartsupplyagridemo.netlify.app/assets/images/campaigns/2.png",
        alt: "Seeds and fertilizers",
        hint: "seeds fertilizer",
        title: "Top-Grade Seeds",
        description: "Everything you need for a successful planting season.",
        link: "/products?category=seeds-fertilizers",
    },
     {
        image: "https://smartsupplyagridemo.netlify.app/assets/images/campaigns/3.png",
        alt: "Irrigation systems",
        hint: "irrigation system",
        title: "Smart Irrigation",
        description: "Water-efficient solutions for modern farms.",
        link: "/products?category=irrigation",
    }
]

export function DealsSection() {
    const [activeTab, setActiveTab] = useState('deals');
    const plugin = React.useRef(
        Autoplay({ delay: 4000, stopOnInteraction: true })
    );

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
                <Carousel
                    plugins={[plugin.current]}
                    className="w-full h-full"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                    opts={{ loop: true }}
                >
                    <CarouselContent className="h-full">
                        {bannerSlides.map((slide, index) => (
                             <CarouselItem key={index} className="h-full">
                                <div className="relative rounded-lg overflow-hidden h-full">
                                    <Image
                                        src={slide.image}
                                        alt={slide.alt}
                                        width={300}
                                        height={500}
                                        className="object-cover w-full h-full"
                                        data-ai-hint={slide.hint}
                                    />
                                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center text-white p-4">
                                        <h3 className="text-3xl font-bold">{slide.title}</h3>
                                        <p className="my-4">{slide.description}</p>
                                        <Button asChild variant="accent" className="rounded-md">
                                            <Link href={slide.link}>Shop Now</Link>
                                        </Button>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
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
