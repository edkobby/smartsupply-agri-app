
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';

const benefits = [
    "Boosts buyer trust and confidence.",
    "Enables efficient logistics and handling.",
    "Helps small farms compete in retail markets.",
    "Complies with food safety and market standards."
];

export const WhyItMatters = () => {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-96 md:h-full w-full rounded-xl overflow-hidden shadow-2xl">
                        <Image 
                            src="https://images.unsplash.com/photo-1563200788-1c4865ea1159?q=80&w=2940&auto=format&fit=crop"
                            alt="A customer happily receiving a box of fresh produce" 
                            fill
                            className="object-cover"
                            data-ai-hint="happy customer"
                        />
                    </div>
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary">Why Good Packaging Matters</h2>
                        <p className="text-muted-foreground">
                            Great packaging does more than just protect your product; it tells your story, builds your brand, and creates a memorable experience for your customers.
                        </p>
                        <ul className="space-y-3 pl-0">
                            {benefits.map(benefit => (
                                <li key={benefit} className="flex items-start gap-3 list-none">
                                    <CheckCircle className="h-6 w-6 text-primary mt-1" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                         <Badge className="mt-6 text-base py-2 px-4 bg-accent/10 text-accent border-accent/20">
                            "70% of buyers say packaging influences their purchasing decisions."
                        </Badge>
                    </div>
                </div>
            </div>
        </section>
    );
};
