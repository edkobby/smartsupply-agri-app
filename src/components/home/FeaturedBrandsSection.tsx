import Link from 'next/link';
import Image from 'next/image';
import { brands } from '@/lib/data';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export function FeaturedBrandsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary">Search By Brand</h2>
            </div>
            <Button variant="outline" asChild className="border-accent text-accent hover:bg-accent hover:text-white rounded-md">
                <Link href="/brands">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center">
          {brands.map((brand) => (
            <Link href={`/products?brand=${brand.id}`} key={brand.id} className="group flex justify-center">
              <Image
                src={brand.logo}
                alt={brand.name}
                width={150}
                height={50}
                className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300 hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
