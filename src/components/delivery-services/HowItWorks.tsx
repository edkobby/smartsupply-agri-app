
import { PackageSearch, Truck, LocateFixed } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const steps = [
    {
        icon: PackageSearch,
        title: 'We Pick Up',
        description: 'Schedule a pickup from your farm or one of our convenient SmartSupply storage hubs.'
    },
    {
        icon: Truck,
        title: 'We Deliver',
        description: 'Your produce is transported in our temperature-controlled vehicles to ensure it arrives fresh.'
    },
    {
        icon: LocateFixed,
        title: 'You Track It',
        description: 'Get real-time status updates and delivery confirmations right from your dashboard.'
    }
];

export const HowItWorks = () => (
    <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Simple & Reliable Delivery</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Getting your produce to market has never been easier.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                    <Card key={step.title} className="text-center group hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border-0">
                        <CardContent className="p-8">
                            <div className="mb-4">
                                <step.icon className="h-12 w-12 mx-auto text-accent group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-2xl font-semibold text-primary group-hover:text-white">{`Step ${index + 1}: ${step.title}`}</h3>
                            <p className="mt-2 text-muted-foreground group-hover:text-gray-300">{step.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);
