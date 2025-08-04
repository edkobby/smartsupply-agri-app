
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tractor, Truck, Warehouse, Package, Waypoints, Wrench } from "lucide-react";

const services = [
    {
        icon: Wrench,
        title: "Equipment Rental",
        description: "Access a wide range of farming machines like tractors, tillers, and sprayers without the upfront cost."
    },
    {
        icon: Truck,
        title: "Delivery Services",
        description: "Fast, reliable, and safe transport for your produce directly to customers and local markets."
    },
    {
        icon: Warehouse,
        title: "Storage & Warehousing",
        description: "Secure, climate-controlled local storage centers to keep your produce fresh and reduce spoilage."
    },
    {
        icon: Waypoints,
        title: "Farm-to-Market Transport",
        description: "Efficient bulk and inter-farm logistics to move your harvest to processing facilities or markets."
    },
    {
        icon: Package,
        title: "Packaging & Branding",
        description: "Professional help with labeling, custom packaging design, and making your products market-ready."
    },
    {
        icon: Tractor,
        title: "Logistics Management",
        description: "A fully managed, end-to-end supply chain service, so you can focus on farming."
    }
];

export const ServicesGrid = () => (
    <section id="services-grid" className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Our Core Services</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    We provide the tools and infrastructure to help you grow, manage, and scale your farming operations.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <Card key={index} className="text-center group hover:bg-primary/5 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl flex flex-col">
                        <CardHeader>
                            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit group-hover:bg-accent transition-colors duration-300">
                                <service.icon className="h-10 w-10 text-primary group-hover:text-white" />
                            </div>
                        </CardHeader>
                        <CardContent className="flex flex-col flex-grow">
                            <CardTitle className="text-xl font-semibold text-primary mb-2">{service.title}</CardTitle>
                            <p className="text-muted-foreground flex-grow">{service.description}</p>
                            <Button variant="link" className="mt-4 text-primary font-semibold">
                                Learn More
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);
