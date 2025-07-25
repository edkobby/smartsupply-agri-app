import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent">
      <div className="container mx-auto px-4 py-24 sm:py-32 md:py-40">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <div className="inline-block bg-yellow-100 text-yellow-600 font-semibold py-1 px-3 rounded-full text-sm mb-4">
              PREMIUM QUALITY GUARANTEED
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary mt-2 uppercase">
              Support
              <br />
              <span className="text-accent">Local Farmers</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
              Join thousands of customers who choose to support sustainable agriculture while enjoying the freshest produce available.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-yellow-500 text-white rounded-full px-8 py-6 text-base font-semibold">
                <Link href="/products">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8 py-6 text-base font-semibold">
                <Link href="/farms">
                  View Farmers
                </Link>
              </Button>
            </div>
          </div>
          <div className="hidden md:block">
            <Image 
              src="https://placehold.co/600x500" 
              alt="A basket of fresh vegetables"
              width={600}
              height={500}
              className="rounded-lg shadow-xl"
              priority
              data-ai-hint="wheat grains"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
