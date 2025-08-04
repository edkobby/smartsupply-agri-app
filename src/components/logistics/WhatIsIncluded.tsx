
import { Card, CardContent } from '@/components/ui/card';
import { Truck, Warehouse, Package, ListPlus, CircleDollarSign, MapPin } from 'lucide-react';

const includedServices = [
    {
        icon: Truck,
        title: "Pickup From Farm",
        description: "We collect your produce directly from your farm or designated aggregation point."
    },
    {
        icon: Warehouse,
        title: "Warehousing",
        description: "Secure cold and dry storage options to maintain freshness and reduce spoilage."
    },
    {
        icon: Package,
        title: "Professional Packaging",
        description: "Market-ready packaging and labeling to make your products stand out."
    },
    {
        icon: ListPlus,
        title: "Marketplace Listing",
        description: "We list your products on the SmartSupply marketplace to reach a wider audience."
    },
    {
        icon: CircleDollarSign,
        title: "Transport to Buyer",
        description: "Coordinated transport to bulk buyers, markets, or other destinations."
    },
    {
        icon: MapPin,
        title: "Last-Mile Delivery",
        description: "We handle the final delivery to the end customer's doorstep."
    }
];

export const WhatIsIncluded = () => (
    <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">What's Included in Our Full-Service Logistics</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
                    A complete farm-to-customer solution designed to save you time and maximize your profits.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {includedServices.map((service, index) => (
                    <Card key={index} className="text-center group hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border-2 border-primary/10">
                        <CardContent className="p-8">
                            <div className="mb-4">
                                <service.icon className="h-12 w-12 mx-auto text-accent group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-semibold text-primary group-hover:text-white">{service.title}</h3>
                            <p className="mt-2 text-muted-foreground group-hover:text-gray-300">{service.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);
