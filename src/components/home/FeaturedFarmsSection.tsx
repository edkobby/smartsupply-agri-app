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
    <section className="py-16 sm:py-24 bg-card">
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
                  <Card className="group overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
                    <Link href={`/farms/${farm.id}`} className="block">
                      <div className="relative">
                        <Image
                            src="https://placehold.co/400x200"
                            alt={`${farm.name} cover image`}
                            width={400}
                            height={200}
                            className="w-full h-32 object-cover"
                            data-ai-hint="farm landscape"
                        />
                         <div className="absolute bottom-0 left-4 translate-y-1/2">
                            <Image
                                src={farm.logo}
                                alt={`${farm.name} logo`}
                                width={64}
                                height={64}
                                className="rounded-full w-16 h-16 object-cover border-4 border-card bg-card"
                                data-ai-hint={farm.dataAiHint}
                            />
                        </div>
                      </div>
                      <CardContent className="p-4 pt-10">
                        <h3 className="font-bold text-lg text-primary truncate">{farm.name}</h3>
                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <MapPin className="w-4 h-4 mr-1"/>
                            <p>{farm.location}</p>
                        </div>
                         <div className="flex items-center gap-4 mt-2 justify-between">
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                <span className="text-sm font-semibold">{farm.rating}</span>
                                <span className="text-sm text-muted-foreground">({farm.reviews} reviews)</span>
                            </div>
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
