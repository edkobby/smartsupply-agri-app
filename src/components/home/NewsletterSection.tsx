import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function NewsletterSection() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold">Stay in the Loop</h2>
            <p className="mt-2 opacity-80">
              Subscribe to our newsletter for the latest updates, promotions, and farm-fresh news.
            </p>
          </div>
          <form className="flex w-full max-w-md ml-auto gap-2">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="bg-primary-foreground text-primary placeholder:text-muted-foreground"
            />
            <Button type="submit" variant="accent">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
