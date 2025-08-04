
import { Send, Package, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const steps = [
    {
        icon: Send,
        title: 'Send Us Your Product',
        description: 'Arrange for your produce to be delivered to one of our regional packaging centers.'
    },
    {
        icon: Package,
        title: 'Choose a Plan',
        description: 'Select a packaging and branding plan that fits your needs and budget. We can help you decide.'
    },
    {
        icon: Truck,
        title: 'We Pack & Deliver',
        description: 'We professionally pack, label, and either return your product or deliver it straight to buyers.'
    }
];

export const ProcessFlow = () => (
    <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Our Simple Process</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Getting your products ready for market is as easy as 1-2-3.
                </p>
            </div>
            <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-primary/10 hidden md:block" aria-hidden="true"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {steps.map((step, index) => (
                        <Card key={step.title} className="text-center group hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border-2 border-primary/10">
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
        </div>
    </section>
);
