
"use client";

import Link from 'next/link';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1619566636858-58a745811d21?q=80&w=2940&auto=format&fit=crop',
    alt: 'A farmer in a lush green field holding a crate of fresh vegetables',
    hint: 'farmer fresh vegetables',
    badge: 'FARM-FRESH DAILY',
    title: 'Straight from the Farm, to You',
    description: "Discover the freshest, locally-sourced vegetables delivered directly to your doorstep. Taste the difference quality makes.",
    primaryCta: {
      text: 'Shop Vegetables',
      link: '/products?category=vegetables',
    },
    secondaryCta: {
      text: 'Find a Farm',
      link: '/farms',
    },
  },
  {
    image: 'https://images.unsplash.com/photo-1601252323199-18c0cd15a31a?q=80&w=2832&auto=format&fit=crop',
    alt: 'A vibrant assortment of fresh fruits',
    hint: 'fresh fruits',
    badge: 'SWEET & JUICY',
    title: 'A Symphony of Fruits',
    description: "Explore our wide selection of seasonal and exotic fruits, picked at the peak of ripeness for maximum flavor.",
    primaryCta: {
      text: 'Shop Fruits',
      link: '/products?category=fruits',
    },
    secondaryCta: {
      text: 'Our Mission',
      link: '/about',
    },
  },
  {
    image: 'https://images.unsplash.com/photo-1505672203323-915e8b4d82f7?q=80&w=2940&auto=format&fit=crop',
    alt: 'A field of golden grain ready for harvest',
    hint: 'grain field',
    badge: 'HEART OF THE HARVEST',
    title: 'Wholesome Grains & Cereals',
    description: "From nutritious oats to hearty wheat, stock your pantry with the finest grains sourced from local fields.",
    primaryCta: {
      text: 'Browse Grains',
      link: '/products?category=grains',
    },
    secondaryCta: {
      text: 'Learn More',
      link: '/about',
    },
  },
  {
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2874&auto=format&fit=crop',
    alt: 'A basket filled with fresh organic produce',
    hint: 'organic produce',
    badge: 'CERTIFIED ORGANIC',
    title: 'Pure Goodness, Grown Naturally',
    description: 'From organic greens to natural dairy, find everything you need for a healthy, sustainable lifestyle.',
    primaryCta: {
      text: 'Shop Organic',
      link: '/products?category=organic',
    },
    secondaryCta: {
      text: 'Our Standards',
      link: '/about',
    },
  },
  {
    image: 'https://images.unsplash.com/photo-1586201375822-52c674c5e8b4?q=80&w=2940&auto=format&fit=crop',
    alt: 'A person holding a handful of quality seeds',
    hint: 'seeds planting',
    badge: 'FOR OUR FARMERS',
    title: 'Quality Seeds for Great Yields',
    description: "Start your season right with our high-quality, tested seeds for a variety of crops.",
    primaryCta: {
      text: 'Shop Seeds',
      link: '/products?category=seeds',
    },
    secondaryCta: {
      text: 'Farmer Services',
      link: '/services',
    },
  },
  {
    image: 'https://images.unsplash.com/photo-1615114811284-956662d93704?q=80&w=2940&auto=format&fit=crop',
    alt: 'Bags of fertilizer stacked neatly',
    hint: 'fertilizer bags',
    badge: 'FARM ESSENTIALS',
    title: 'Nourish Your Soil',
    description: "Boost your crop health and productivity with our range of organic and conventional fertilizers.",
    primaryCta: {
      text: 'Shop Fertilizers',
      link: '/products?category=fertilizers',
    },
    secondaryCta: {
      text: 'Soil Health Tips',
      link: '/blog',
    },
  },
   {
    image: 'https://images.unsplash.com/photo-1621443431955-8a27488c9462?q=80&w=2940&auto=format&fit=crop',
    alt: 'Farming tools organized in a workshop',
    hint: 'farming tools',
    badge: 'TOOLS & EQUIPMENT',
    title: 'The Right Tools for the Job',
    description: "From hand tools to light machinery, find reliable equipment to make your farm work more efficient.",
    primaryCta: {
      text: 'Browse Equipment',
      link: '/products?category=tools',
    },
    secondaryCta: {
      text: 'Equipment Rental',
      link: '/equipment-rental',
    },
  },
];

export function HeroSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <section className="relative bg-gray-900 text-white">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {heroSlides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[550px] md:h-[600px] flex items-center">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  layout="fill"
                  objectFit="cover"
                  className="brightness-75"
                  priority={index === 0}
                  data-ai-hint={slide.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                <div className="container mx-auto px-4 relative z-10">
                  <div className="max-w-2xl">
                    <div className="inline-block bg-accent text-white font-semibold py-1 px-3 rounded-md text-sm mb-4 animate-fade-in-up">
                      {slide.badge}
                    </div>
                    <h1
                      className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase animate-fade-in-up"
                      style={{ animationDelay: '0.2s' }}
                    >
                      {slide.title}
                    </h1>
                    <p
                      className="mt-6 text-lg text-gray-200 max-w-xl animate-fade-in-up"
                      style={{ animationDelay: '0.4s' }}
                    >
                      {slide.description}
                    </p>
                    <div
                      className="mt-10 flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up"
                      style={{ animationDelay: '0.6s' }}
                    >
                      <Button
                        asChild
                        size="lg"
                        variant="accent"
                        className="rounded-md px-8 py-6 text-base font-semibold transition-transform hover:scale-105"
                      >
                        <Link href={slide.primaryCta.link}>
                          {slide.primaryCta.text}{' '}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="border-white text-white hover:bg-white hover:text-primary rounded-md px-8 py-6 text-base font-semibold transition-transform hover:scale-105 bg-white/10 backdrop-blur-sm"
                      >
                        <Link href={slide.secondaryCta.link}>
                          {slide.secondaryCta.text}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 text-white bg-black/30 hover:bg-black/50 border-white/50" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 text-white bg-black/30 hover:bg-black/50 border-white/50" />
      </Carousel>
    </section>
  );
}
