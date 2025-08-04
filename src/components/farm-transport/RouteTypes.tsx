
import { Card, CardContent } from '@/components/ui/card';
import { Home, Building, ShoppingCart, Users } from 'lucide-react';

const routeTypes = [
    {
        icon: Home,
        title: "Farm to Warehouse",
        description: "Move your harvest from your farm to our secure SmartSupply storage facilities."
    },
    {
        icon: Building,
        title: "Farm to Buyer (Direct)",
        description: "Direct delivery to restaurants, hotels, schools, or other large-scale buyers."
    },
    {
        icon: ShoppingCart,
        title: "Farm to Market Hub",
        description: "Transport your goods to central market hubs for distribution to smaller vendors."
    },
    {
        icon: Users,
        title: "Multi-Farm Aggregation",
        description: "We coordinate pickups from multiple farms in a region for cost-effective transport."
    }
];

export const RouteTypes = () => (
    <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Flexible Route Options</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    We offer a variety of logistics plans to fit your specific needs.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {routeTypes.map((route, index) => (
                    <Card key={index} className="text-center group hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border-2 border-primary/10">
                        <CardContent className="p-8">
                            <div className="mb-4">
                                <route.icon className="h-12 w-12 mx-auto text-accent group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-semibold text-primary group-hover:text-white">{route.title}</h3>
                            <p className="mt-2 text-muted-foreground group-hover:text-gray-300">{route.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);
