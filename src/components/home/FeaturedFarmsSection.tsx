"use client"
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin } from 'lucide-react';
import { farms } from '@/lib/data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export function FeaturedFarmsSection() {
  return (
    <section className="py-16 sm:py-24 bg-white">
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
              <CarouselItem key={farm.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="group overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-xl">
                    <Link href={`/farms/${farm.id}`} className="block">
                      <div className="relative">
                        <Image
                            src="https://placehold.co/400x200"
                            alt={`${farm.name} cover image`}
                            width={400}
                            height={200}
                            className="w-full h-40 object-cover"
                            data-ai-hint="farm landscape"
                        />
                         <div className="absolute bottom-0 left-4 translate-y-1/2">
                            <Image
                                src={farm.logo}
                                alt={`${farm.name} logo`}
                                width={80}
                                height={80}
                                className="rounded-full w-20 h-20 object-cover border-4 border-white bg-white shadow-md"
                                data-ai-hint={farm.dataAiHint}
                            />
                        </div>
                      </div>
                      <CardContent className="p-6 pt-14">
                        <h3 className="font-bold text-xl text-primary truncate group-hover:text-accent">{farm.name}</h3>
                        <div className="flex items-center text-base text-muted-foreground mt-2">
                            <MapPin className="w-5 h-5 mr-2 text-accent"/>
                            <p>{farm.location}</p>
                        </div>
                         <div className="flex items-center gap-4 mt-4 justify-between">
                            <div className="flex items-center gap-1">
                                <Star className="w-5 h-5 fill-accent text-accent" />
                                <span className="text-base font-semibold text-primary">{farm.rating}</span>
                                <span className="text-base text-muted-foreground">({farm.reviews} reviews)</span>
                            </div>
                           <Badge variant={farm.management === 'SmartSupply-managed' ? 'default' : 'secondary'} className="text-sm rounded-md">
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
