"use client"
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonials } from '@/lib/data';
import { Star, Quote } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay"

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">What Our Community Says</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Stories from happy customers and proud farm partners.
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
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                 <div className="p-4 h-full">
                    <Card className="bg-white h-full flex flex-col shadow-lg rounded-xl">
                        <CardContent className="p-8 flex flex-col h-full relative">
                            <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/10" />
                            <div className="flex items-center mb-4">
                                <Avatar className="w-16 h-16 border-4 border-accent">
                                    <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait"/>
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="ml-4">
                                    <p className="font-semibold text-primary text-lg">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                                </div>
                            </div>
                            <blockquote className="text-muted-foreground italic text-base mb-4 flex-grow">"{testimonial.comment}"</blockquote>
                            <div className="flex mt-auto">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'fill-accent text-accent' : 'fill-gray-300 text-gray-300'}`} />
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                 </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
