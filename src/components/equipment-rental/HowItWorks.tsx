
import { ScanSearch, FileText, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const steps = [
    {
        icon: ScanSearch,
        title: 'Browse & Select',
        description: 'Explore our catalog of available equipment and choose the tools you need for your specific task.'
    },
    {
        icon: FileText,
        title: 'Submit a Request',
        description: 'Fill out a simple rental form with your required dates and details. Our team will confirm availability.'
    },
    {
        icon: Truck,
        title: 'Delivery & Pickup',
        description: 'We deliver the equipment directly to your farm and pick it up when you\'re finished. It\'s that easy.'
    }
];

export const HowItWorks = () => (
    <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">How It Works</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Renting equipment is simple and straightforward.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                    <Card key={step.title} className="text-center group hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
                        <CardHeader>
                            <div className="mb-4">
                                <step.icon className="h-12 w-12 mx-auto text-accent group-hover:text-white transition-colors duration-300" />
                            </div>
                            <CardTitle className="text-2xl text-primary group-hover:text-white">{`Step ${index + 1}: ${step.title}`}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground group-hover:text-gray-300">{step.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);
