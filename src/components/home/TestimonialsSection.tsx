"use client"
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonials } from '@/lib/data';
import { Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay"

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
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
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary">What Our Customers Say</h2>
              <p className="mt-2 text-lg text-muted-foreground">
                  Stories from happy customers and proud farm partners.
              </p>
            </div>
            <div className="flex items-center gap-2">
                  <CarouselPrevious className="relative -top-0 -left-0 -translate-y-0 h-10 w-10" />
                  <CarouselNext className="relative -top-0 -right-0 -translate-y-0 h-10 w-10" />
            </div>
          </div>
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                 <div className="p-2 h-full">
                    <Card className="bg-white h-full flex flex-col shadow-md rounded-xl border">
                        <CardContent className="p-6 flex flex-col h-full">
                            <div className="flex items-center mb-4">
                                <Avatar className="w-14 h-14 transition-transform hover:scale-110">
                                    <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait"/>
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="ml-4">
                                    <p className="font-semibold text-primary text-base group-hover:underline">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                                </div>
                            </div>
                            <div className="flex mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-4 w-4 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}`} />
                                ))}
                            </div>
                            <blockquote className="text-muted-foreground text-sm flex-grow">"{testimonial.comment}"</blockquote>
                        </CardContent>
                    </Card>
                 </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
