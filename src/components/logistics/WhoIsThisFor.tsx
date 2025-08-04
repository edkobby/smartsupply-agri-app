
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';

const targetAudience = [
    "Farmers unfamiliar with digital selling platforms.",
    "Remote or rural producers with limited market access.",
    "Cooperatives needing streamlined bulk logistics.",
    "Large-scale farms looking to outsource their supply chain."
];

export const WhoIsThisFor = () => {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-96 md:h-full w-full rounded-xl overflow-hidden shadow-2xl">
                        <Image 
                            src="https://images.unsplash.com/photo-1535287848498-f2a9956a2973?q=80&w=2940&auto=format&fit=crop"
                            alt="A group of diverse farmers" 
                            fill
                            className="object-cover"
                            data-ai-hint="farmers team"
                        />
                    </div>
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary">Is This Service Right For You?</h2>
                        <p className="text-muted-foreground">
                            Our end-to-end logistics management is ideal for:
                        </p>
                        <ul className="space-y-3 pl-0">
                            {targetAudience.map(item => (
                                <li key={item} className="flex items-start gap-3 list-none">
                                    <CheckCircle className="h-6 w-6 text-primary mt-1 shrink-0" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                         <Badge className="mt-6 text-base py-2 px-4 bg-accent/10 text-accent border-accent/20">
                            Trusted by 1,200+ farms across the region
                        </Badge>
                    </div>
                </div>
            </div>
        </section>
    );
};
