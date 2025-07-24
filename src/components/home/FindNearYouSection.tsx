import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function FindNearYouSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Find Products Near You</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore farms and vendors in your area to get the freshest local goods.
          </p>
        </div>
        <div className="relative aspect-video max-w-5xl mx-auto rounded-lg overflow-hidden shadow-xl">
            <Image
                src="https://placehold.co/1200x600"
                alt="Map of farms"
                layout="fill"
                objectFit="cover"
                data-ai-hint="map farms"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Button size="lg" asChild>
                    <Link href="/map">
                        View Interactive Map
                    </Link>
                </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
