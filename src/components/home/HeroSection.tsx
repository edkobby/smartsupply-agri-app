"use client";

import Link from 'next/link';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';

const heroSlides = [
  {
    image:
      'https://smartsupplyagridemo.netlify.app/assets/images/hero/1.jpg',
    alt: 'A farmer in a lush green field',
    hint: 'farmer field',
    badge: 'TOP-TIER SUPPLIES',
    title: 'Powering Modern Agriculture',
    description:
      "Discover top-quality seeds, equipment, and solutions to boost your farm's productivity and yield.",
    primaryCta: {
      text: 'Shop Now',
      link: '/products',
    },
    secondaryCta: {
      text: 'Rent Equipment',
      link: '/equipment',
    },
  },
  {
    image:
      'https://smartsupplyagridemo.netlify.app/assets/images/misc/deal-banner.jpg',
    alt: 'A tractor working in a field at sunset',
    hint: 'tractor field sunset',
    badge: 'ADVANCED MACHINERY',
    title: 'Efficiency in Every Acre',
    description:
      'Explore our range of high-performance tractors and farming equipment for optimal results.',
    primaryCta: {
      text: 'View Equipment',
      link: '/products?category=equipment',
    },
    secondaryCta: {
      text: 'Learn More',
      link: '/about',
    },
  },
  {
    image:
      'https://smartsupplyagridemo.netlify.app/assets/images/about/1.jpg',
    alt: 'Farmers inspecting crops',
    hint: 'farmers inspecting crops',
    badge: 'ORGANIC SOLUTIONS',
    title: 'Sustainable Farming Starts Here',
    description:
      'From organic seeds to natural pest control, find everything you need for sustainable agriculture.',
    primaryCta: {
      text: 'Shop Organic',
      link: '/products?category=organic',
    },
    secondaryCta: {
      text: 'Our Mission',
      link: '/about',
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
              <div className="relative h-[600px] flex items-center">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  layout="fill"
                  objectFit="cover"
                  className="opacity-50"
                  priority={index === 0}
                  data-ai-hint={slide.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                <div className="container mx-auto px-4 relative z-10">
                  <div className="max-w-2xl">
                    <div className="inline-block bg-destructive text-white font-semibold py-1 px-3 rounded-md text-sm mb-4 animate-fade-in-up">
                      {slide.badge}
                    </div>
                    <h1
                      className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase animate-fade-in-up"
                      style={{ animationDelay: '0.2s' }}
                    >
                      {slide.title}
                    </h1>
                    <p
                      className="mt-6 text-lg text-gray-300 max-w-xl animate-fade-in-up"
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
                        className="bg-destructive hover:bg-destructive/90 text-white rounded-md px-8 py-6 text-base font-semibold transition-transform hover:scale-105"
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
      </Carousel>
    </section>
  );
}
