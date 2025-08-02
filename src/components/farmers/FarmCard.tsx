
"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Farm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Star, MapPin } from 'lucide-react';

interface FarmCardProps {
  farm: Farm;
}

export function FarmCard({ farm }: FarmCardProps) {
  return (
    <Card className="group overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col rounded-lg transform hover:-translate-y-2">
      <CardContent className="p-6 flex flex-col items-center text-center">
        <div className="relative w-28 h-28 mb-4">
          <Image
            src={farm.logo}
            alt={`${farm.name} logo`}
            width={100}
            height={100}
            className="object-contain transition-transform duration-300 group-hover:scale-110"
            data-ai-hint="farm logo"
          />
        </div>
        <h3 className="font-bold text-xl text-primary">{farm.name}</h3>
        <div className="flex items-center text-sm text-muted-foreground my-2">
            <MapPin className="h-4 w-4 mr-1"/>
            <span>{farm.location}</span>
        </div>
        <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < farm.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}`} />
            ))}
            <span className="text-sm text-muted-foreground ml-1">({farm.reviews} Reviews)</span>
        </div>
         <p className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full mt-3">{farm.management}</p>
        <Button asChild className="mt-4" variant="outline">
            <Link href={`/products?farm=${farm.id}`}>View Products</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

