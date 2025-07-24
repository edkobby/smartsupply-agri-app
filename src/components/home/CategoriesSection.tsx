import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/data';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export function CategoriesSection() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between mb-12 gap-4">
            <div className="max-w-xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Shop by Category</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Find exactly what you're looking for by browsing our curated categories.
                </p>
            </div>
            <Button variant="outline" asChild>
                <Link href="/products">View All Categories <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((category) => (
            <Link href={`/products?category=${category.id}`} key={category.id} className="group">
              <Card className="overflow-hidden text-center hover:shadow-lg transition-shadow duration-300 h-full">
                <CardContent className="p-4 sm:p-6 flex flex-col items-center justify-center h-full">
                  <div className="relative w-20 h-20 mb-4">
                    <Image
                        src={category.image}
                        alt={category.name}
                        width={80}
                        height={80}
                        className="rounded-full w-20 h-20 object-cover transition-transform duration-300 group-hover:scale-110"
                        data-ai-hint={category.dataAiHint}
                    />
                  </div>
                  <h3 className="font-semibold text-primary">{category.name}</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
