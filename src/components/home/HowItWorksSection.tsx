import { ShoppingBasket, Tractor, PackageCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const steps = [
    {
        icon: <ShoppingBasket className="h-10 w-10 text-accent" />,
        title: "1. Browse & Order",
        description: "Explore a wide variety of fresh products from local farms and add your favorites to your cart."
    },
    {
        icon: <Tractor className="h-10 w-10 text-accent" />,
        title: "2. We Harvest & Pack",
        description: "Our partner farmers harvest your order fresh. We then carefully pack it to ensure quality."
    },
    {
        icon: <PackageCheck className="h-10 w-10 text-accent" />,
        title: "3. Delivered to You",
        description: "Your order is delivered straight from the farm to your doorstep at your convenience."
    }
]

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting farm-fresh goods has never been easier.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
                <Card key={index} className="text-center shadow-sm hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <div className="flex justify-center mb-4">{step.icon}</div>
                        <CardTitle>{step.title}</CardTitle>
                        <CardDescription className="pt-2">{step.description}</CardDescription>
                    </CardHeader>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
