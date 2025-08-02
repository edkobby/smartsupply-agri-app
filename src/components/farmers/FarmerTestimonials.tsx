
"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { Testimonial } from '@/lib/types';
import Autoplay from "embla-carousel-autoplay"
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

interface FarmerTestimonialsProps {
    testimonials: Testimonial[];
}

export const FarmerTestimonials = ({ testimonials }: FarmerTestimonialsProps) => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">What People Are Saying</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                Real feedback from customers who love our products.
            </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: true,
            }),
          ]}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2">
                 <div className="p-1 h-full">
                    <Card className="bg-background h-full flex flex-col shadow-lg rounded-xl border overflow-hidden">
                        <CardContent className="p-8 flex flex-col h-full items-center text-center">
                            <Avatar className="w-20 h-20 mb-4 ring-4 ring-primary/10">
                                <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait" />
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}`} />
                                ))}
                            </div>
                            <blockquote className="text-muted-foreground italic text-base flex-grow mb-4">"{testimonial.comment}"</blockquote>
                            <div>
                                <p className="font-semibold text-primary text-lg">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                            </div>
                        </CardContent>
                    </Card>
                 </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-2rem] top-1/2 -translate-y-1/2 z-10" />
          <CarouselNext className="absolute right-[-2rem] top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
      </div>
    </section>
  )
}
