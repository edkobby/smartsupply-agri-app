"use client"
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { farms } from '@/lib/data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export function FeaturedFarmsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Featured Farms</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet the dedicated farmers and vendors who bring you the freshest products.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {farms.map((farm) => (
              <CarouselItem key={farm.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <div className="p-1">
                  <Card className="group overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <Link href={`/farms/${farm.id}`} className="block">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <Image
                            src={farm.logo}
                            alt={`${farm.name} logo`}
                            width={80}
                            height={80}
                            className="rounded-full w-20 h-20 object-cover border-2 border-primary/10 transition-transform duration-300 group-hover:scale-110"
                            data-ai-hint={farm.dataAiHint}
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-lg text-primary truncate">{farm.name}</h3>
                            <p className="text-sm text-muted-foreground">{farm.location}</p>
                             <div className="flex items-center gap-1 mt-1">
                                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                <span className="text-sm text-muted-foreground">{farm.rating} ({farm.reviews} reviews)</span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4">
                           <Badge variant={farm.management === 'SmartSupply-managed' ? 'default' : 'secondary'}>
                            {farm.management}
                           </Badge>
                        </div>
                      </CardContent>
                    </Link>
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
