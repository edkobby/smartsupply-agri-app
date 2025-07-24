import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function NewsletterSection() {
  return (
    <section className="bg-primary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="relative bg-primary text-primary-foreground rounded-lg overflow-hidden p-8 md:p-12">
            <div className="absolute inset-0">
                <Image src="https://placehold.co/1200x400" alt="farm background" layout="fill" objectFit="cover" className="opacity-10" data-ai-hint="farm illustration" />
            </div>
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-3xl font-bold">Stay in the Loop</h2>
                    <p className="mt-2 opacity-80 max-w-md">
                    Subscribe to our newsletter for the latest updates, promotions, and farm-fresh news delivered straight to your inbox.
                    </p>
                </div>
                <form className="flex w-full max-w-md ml-auto gap-2">
                    <Input
                    type="email"
                    placeholder="Enter your email address"
                    className="bg-primary-foreground/90 text-primary placeholder:text-muted-foreground"
                    />
                    <Button type="submit" variant="secondary">
                    Subscribe
                    </Button>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
}
