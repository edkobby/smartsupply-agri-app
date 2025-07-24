import { Award, Truck, ShieldCheck, Leaf, CreditCard, Smile } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';

const features = [
    {
        icon: <Award className="h-8 w-8 text-secondary" />,
        title: "Verified Vendors",
        description: "We partner with trusted, high-quality farms."
    },
    {
        icon: <Leaf className="h-8 w-8 text-secondary" />,
        title: "Fresh & Sustainable",
        description: "Committed to delivering the freshest products."
    },
    {
        icon: <Truck className="h-8 w-8 text-secondary" />,
        title: "Logistics Support",
        description: "Reliable delivery service to your doorstep."
    },
    {
        icon: <CreditCard className="h-8 w-8 text-secondary" />,
        title: "Secure Payments",
        description: "Convenient and secure checkout process."
    },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Why Choose SmartSupply?</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Your trusted partner in farm-to-table commerce. We connect you with the best local producers, ensuring quality, freshness, and convenience.
                </p>
                <div className="grid sm:grid-cols-2 gap-8 mt-8">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <div className="bg-secondary/10 p-3 rounded-full flex-shrink-0">
                                {feature.icon}
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-primary">{feature.title}</h3>
                                <p className="text-muted-foreground mt-1">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="order-1 lg:order-2">
                <Image 
                    src="https://placehold.co/500x500"
                    alt="Happy farmer holding a crate of vegetables"
                    width={500}
                    height={500}
                    className="rounded-lg shadow-xl w-full"
                    data-ai-hint="farmer vegetables"
                />
            </div>
        </div>
      </div>
    </section>
  );
}
