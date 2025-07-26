import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative bg-gray-900 text-white h-[600px] flex items-center">
      <Image 
        src="https://smartsupplyagridemo.netlify.app/assets/images/hero/1.jpg" 
        alt="A farmer in a lush green field"
        layout="fill"
        objectFit="cover"
        className="opacity-50"
        priority
        data-ai-hint="farmer field"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-block bg-destructive text-white font-semibold py-1 px-3 rounded-md text-sm mb-4 animate-fade-in-up">
            TOP-TIER SUPPLIES
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Powering Modern Agriculture
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-xl animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            Discover top-quality seeds, equipment, and solutions to boost your farm's productivity and yield.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button asChild size="lg" variant="accent" className="rounded-md px-8 py-6 text-base font-semibold transition-transform hover:scale-105">
              <Link href="/products">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" className="bg-destructive hover:bg-destructive/90 text-white rounded-md px-8 py-6 text-base font-semibold transition-transform hover:scale-105">
              <Link href="/equipment">
                Rent Equipment
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
