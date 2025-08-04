
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

const benefits = [
    { text: "Affordable pricing based on load type and region.", icon: CheckCircle },
    { text: "Wide regional reach with experienced local drivers.", icon: CheckCircle },
    { text: "Climate-controlled options for sensitive produce.", icon: CheckCircle },
    { text: "Real-time coordination and GPS tracking.", icon: CheckCircle },
    { text: "Secure loading and handling for bulk orders.", icon: CheckCircle },
];

export const WhyChooseUs = () => {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                     <div className="relative h-96 md:h-full w-full rounded-xl overflow-hidden shadow-2xl">
                        <Image 
                            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2940&auto=format&fit=crop"
                            alt="A delivery van on a scenic road" 
                            fill
                            className="object-cover"
                            data-ai-hint="delivery van"
                        />
                    </div>
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary">Why Choose SmartSupply Transport?</h2>
                        <p className="text-muted-foreground">
                           We're more than just a delivery service. We're a logistics partner dedicated to the success of your farm.
                        </p>
                        <ul className="space-y-4 pl-0 mt-6">
                            {benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-3 list-none">
                                    <benefit.icon className="h-6 w-6 text-primary mt-1 shrink-0" />
                                    <span>{benefit.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
