import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/data';

export function CategoriesSection() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Shop by Category</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Find exactly what you're looking for by browsing our curated categories.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((category) => (
            <Link href={`/products?category=${category.id}`} key={category.id} className="group">
              <Card className="overflow-hidden text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-4 sm:p-6 flex flex-col items-center justify-center">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={80}
                    height={80}
                    className="rounded-full w-20 h-20 object-cover mb-4 transition-transform duration-300 group-hover:scale-110"
                    data-ai-hint={category.dataAiHint}
                  />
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
