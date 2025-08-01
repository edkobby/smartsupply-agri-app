
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

const tags = ['Local Farming', 'Community', 'Sustainability', 'Fresh Produce', 'Ethical Sourcing'];

export const TeamHighlightSection = () => {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
                        <Image 
                            src="https://images.unsplash.com/photo-1535287848498-f2a9956a2973?q=80&w=2940&auto=format&fit=crop"
                            alt="A team of farmers standing in a field" 
                            fill
                            className="object-cover"
                            data-ai-hint="farmers team"
                        />
                    </div>
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary">Experienced and Hardworking Team</h2>
                        <p className="text-muted-foreground">
                            Our strength lies in our community. SmartSupply is more than just a marketplace; it's a network of passionate farmers, dedicated suppliers, and conscious consumers working together. We are committed to bridging the gap between you and the hardworking individuals who grow your food.
                        </p>
                        <p className="text-muted-foreground">
                           By fostering direct relationships, we ensure our farm partners receive fair compensation for their labor, empowering them to thrive and invest in sustainable practices. This direct connection guarantees that you receive the freshest, highest-quality products while supporting local economies and resilient food systems.
                        </p>
                         <div className="flex flex-wrap gap-2 mt-6">
                            {tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-base">{`#${tag}`}</Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
