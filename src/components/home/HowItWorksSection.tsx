import { ShoppingBasket, Tractor, PackageCheck, UserPlus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const steps = [
    {
        icon: <UserPlus className="h-12 w-12 text-accent" />,
        title: "1. Register",
        description: "Create your account to start shopping and get access to exclusive deals from local farms."
    },
    {
        icon: <ShoppingBasket className="h-12 w-12 text-accent" />,
        title: "2. Browse & Order",
        description: "Explore a wide variety of fresh products and add your favorites to your cart."
    },
    {
        icon: <Tractor className="h-12 w-12 text-accent" />,
        title: "3. We Harvest & Pack",
        description: "Our partner farmers harvest your order fresh and pack it with care to ensure top quality."
    },
    {
        icon: <PackageCheck className="h-12 w-12 text-accent" />,
        title: "4. Delivered to You",
        description: "Your order is delivered straight from the farm to your doorstep at your convenience."
    }
]

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting farm-fresh goods has never been easier. Follow these simple steps.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
                <Card key={index} className="text-center shadow-lg hover:shadow-2xl transition-shadow bg-white rounded-xl border-none">
                    <CardHeader className="p-8">
                        <div className="flex justify-center mb-5 p-4 bg-yellow-100 rounded-full w-fit mx-auto">{step.icon}</div>
                        <CardTitle className="text-2xl font-bold text-primary">{step.title}</CardTitle>
                        <CardDescription className="pt-2 text-base">{step.description}</CardDescription>
                    </CardHeader>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
