import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';

export function NewsletterSection() {
  return (
    <section className="bg-primary/90">
      <div className="container mx-auto px-4 py-12">
        <div className="bg-primary text-white rounded-lg p-8 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
                <Send className="h-10 w-10 text-accent" />
                <div>
                    <h2 className="text-xl font-bold">Sign Up Newsletter</h2>
                    <p className="opacity-80">
                        Get the latest updates on new products and exclusive offers.
                    </p>
                </div>
            </div>
            <form className="flex w-full max-w-md gap-2">
                <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-white text-primary placeholder:text-muted-foreground h-12 rounded-md text-base px-4 flex-grow focus:shadow-lg focus:outline-accent"
                />
                <Button type="submit" size="lg" variant="accent" className="rounded-md h-12 text-base font-semibold px-6 transition-transform hover:scale-105">
                Subscribe
                </Button>
            </form>
        </div>
      </div>
    </section>
  );
}
