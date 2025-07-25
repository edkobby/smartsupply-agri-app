import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/data';

export function CategoriesSection() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">Shop by Category</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover fresh, locally sourced produce from trusted farmers in your area.
            </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((category) => (
            <Link href={`/products?category=${category.id}`} key={category.id} className="group">
              <Card className="overflow-hidden text-center hover:shadow-xl transition-shadow duration-300 h-full border-2 border-transparent hover:border-accent rounded-lg">
                <CardContent className="p-4 sm:p-6 flex flex-col items-center justify-center h-full">
                  <div className="relative w-24 h-24 mb-4">
                    <Image
                        src={category.image}
                        alt={category.name}
                        width={96}
                        height={96}
                        className="rounded-lg w-24 h-24 object-cover transition-transform duration-300 group-hover:scale-110"
                        data-ai-hint={category.dataAiHint}
                    />
                  </div>
                  <h3 className="font-semibold text-primary text-lg">{category.name}</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
