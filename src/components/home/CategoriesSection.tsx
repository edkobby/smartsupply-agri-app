import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/data';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export function CategoriesSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary">Items/Categories</h2>
              <p className="mt-2 text-lg text-muted-foreground">
                  Browse our wide range of agricultural supplies.
              </p>
            </div>
            <Button variant="outline" asChild className="border-accent text-accent hover:bg-accent hover:text-white rounded-md">
                <Link href="/categories">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6">
          {categories.map((category) => (
            <Link href={`/products?category=${category.id}`} key={category.id} className="group">
              <Card className="overflow-hidden text-center hover:shadow-xl transition-shadow duration-300 h-full border-2 border-gray-200 hover:border-primary rounded-lg hover:scale-105">
                <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                  <div className="relative w-20 h-20 mb-3">
                    <Image
                        src={category.image}
                        alt={category.name}
                        width={80}
                        height={80}
                        className="rounded-lg object-contain transition-transform duration-300 group-hover:scale-110"
                        data-ai-hint={category.dataAiHint}
                    />
                  </div>
                  <h3 className="font-semibold text-primary text-base">{category.name}</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
