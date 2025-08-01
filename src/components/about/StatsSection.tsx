
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Users, Smile, Earth, Truck } from 'lucide-react';

const stats = [
    { title: 'Products', value: '3,000+', icon: Leaf },
    { title: 'Happy Customers', value: '15,000+', icon: Smile },
    { title: 'Verified Farmers', value: '1,200+', icon: Users },
    { title: 'Deliveries Made', value: '50,000+', icon: Truck },
];

export const StatsSection = () => {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <Card key={index} className="text-center group hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
                            <CardContent className="p-6">
                                <div className="mb-4">
                                    <stat.icon className="h-12 w-12 mx-auto text-accent group-hover:text-white transition-colors duration-300" />
                                </div>
                                <p className="text-4xl font-bold text-primary group-hover:text-white transition-colors duration-300">{stat.value}</p>
                                <p className="text-lg text-muted-foreground group-hover:text-gray-300 transition-colors duration-300">{stat.title}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
