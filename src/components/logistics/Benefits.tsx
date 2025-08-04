
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Clock, ShieldCheck, Users } from 'lucide-react';

const benefits = [
    {
        icon: TrendingUp,
        title: "Fewer Losses",
        description: "Professional handling and cold storage reduces spoilage and damage."
    },
    {
        icon: Clock,
        title: "Save Time & Labor",
        description: "We handle the complex logistics so you can focus on farming."
    },
    {
        icon: ShieldCheck,
        title: "Transparent Coordination",
        description: "Stay informed with real-time updates and a single point of contact."
    },
    {
        icon: Users,
        title: "Wider Market Access",
        description: "Reach more buyers through our established marketplace and delivery network."
    }
];

export const Benefits = () => (
    <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Key Benefits</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Partnering with SmartSupply Logistics streamlines your entire operation.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {benefits.map((benefit, index) => (
                    <Card key={index} className="text-center p-6 shadow-lg border-primary/10 rounded-xl transform transition-transform hover:-translate-y-2">
                        <div className="mb-4 inline-block bg-primary/10 p-4 rounded-full">
                            <benefit.icon className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-primary">{benefit.title}</h3>
                        <p className="mt-2 text-muted-foreground">{benefit.description}</p>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);
