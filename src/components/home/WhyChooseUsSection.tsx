import { Award, Truck, ShieldCheck, Leaf, CreditCard, Smile } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
    {
        icon: <Award className="h-10 w-10 text-accent" />,
        title: "Verified Vendors",
        description: "We partner with trusted, high-quality farms to ensure you get the best products."
    },
    {
        icon: <Truck className="h-10 w-10 text-accent" />,
        title: "Logistics Support",
        description: "Efficient and reliable delivery service, bringing farm-fresh goods right to your doorstep."
    },
    {
        icon: <CreditCard className="h-10 w-10 text-accent" />,
        title: "Mobile Payments",
        description: "Secure and convenient payment options to make your checkout process seamless."
    },
    {
        icon: <Leaf className="h-10 w-10 text-accent" />,
        title: "Freshness & Sustainability",
        description: "Committed to sustainable practices and delivering the freshest products possible."
    }
]

export function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Why Choose SmartSupply</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner in farm-to-table commerce.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
                <Card key={index} className="text-center shadow-sm hover:shadow-lg transition-shadow border-0 bg-transparent">
                    <CardHeader>
                        <div className="flex justify-center mb-4">{feature.icon}</div>
                        <CardTitle>{feature.title}</CardTitle>
                        <CardDescription className="pt-2">{feature.description}</CardDescription>
                    </CardHeader>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
