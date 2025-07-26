import Link from 'next/link';
import Image from 'next/image';
import { farms } from '@/lib/data';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export function FeaturedBrandsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary">Shop By Farm</h2>
            </div>
            <Button variant="outline" asChild className="border-accent text-accent hover:bg-accent hover:text-white rounded-md">
                <Link href="/farms">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center">
          {farms.slice(0,5).map((farm) => (
            <Link href={`/products?farm=${farm.id}`} key={farm.id} className="group flex justify-center">
              <Image
                src={farm.logo}
                alt={farm.name}
                width={150}
                height={50}
                className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300 hover:scale-105"
                data-ai-hint="farm logo"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
