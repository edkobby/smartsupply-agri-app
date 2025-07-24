import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-t from-background via-background/80 to-transparent">
        <div className="container mx-auto px-4 py-24 sm:py-32 md:py-40">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary">
                        Fresh From The Farm,
                        <br />
                        <span className="text-accent">Direct To Your Door.</span>
                    </h1>
                    <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
                        Discover the best local produce, dairy, and artisanal goods. We connect you with trusted farmers for unparalleled freshness and quality.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                        <Button asChild size="lg">
                            <Link href="/products">
                                Shop All Products <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="ghost">
                            <Link href="/about">
                                Learn More
                            </Link>
                        </Button>
                    </div>
                </div>
                <div className="hidden md:block">
                    <Image 
                        src="https://placehold.co/600x400" 
                        alt="A basket of fresh vegetables"
                        width={600}
                        height={400}
                        className="rounded-lg shadow-xl"
                        priority
                        data-ai-hint="vegetables basket"
                    />
                </div>
            </div>
        </div>
    </section>
  );
}
