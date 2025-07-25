import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function NewsletterSection() {
  return (
    <section className="bg-primary">
      <div className="container mx-auto px-4 py-16">
        <div className="relative text-white rounded-lg overflow-hidden p-8 md:p-12">
            <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold">Stay Fresh with Our Updates</h2>
                <p className="mt-4 opacity-80 max-w-2xl mx-auto text-lg">
                Get the latest updates on fresh arrivals and exclusive offers
                </p>
                <form className="mt-8 flex flex-col sm:flex-row w-full max-w-lg mx-auto gap-3">
                    <Input
                    type="email"
                    placeholder="Enter your email address"
                    className="bg-white text-primary placeholder:text-muted-foreground h-14 rounded-full text-base px-6 flex-grow"
                    />
                    <Button type="submit" variant="accent" size="lg" className="bg-accent hover:bg-yellow-500 text-white rounded-full h-14 text-base font-semibold px-8">
                    Subscribe Now
                    </Button>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
}
