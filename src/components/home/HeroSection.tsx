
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
import { heroSlides } from '@/lib/data';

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
                  fill
                  objectFit="cover"
                  className=""
                  priority={index === 0}
                  data-ai-hint={slide.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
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
                        className="px-8 py-6 text-base font-semibold transition-transform hover:scale-105 rounded-full"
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
                        className="border-white text-white hover:bg-white hover:text-primary px-8 py-6 text-base font-semibold transition-transform hover:scale-105 bg-white/10 backdrop-blur-sm rounded-full"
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
