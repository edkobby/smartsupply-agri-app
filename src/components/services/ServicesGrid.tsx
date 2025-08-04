
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const services = [
    {
        title: "Equipment Rental",
        description: "Access farming machines like tractors, tillers, and sprayers.",
        image: "https://images.unsplash.com/photo-1594745561081-35618ac6a64e?q=80&w=800&auto=format&fit=crop",
        link: "/equipment-rental",
        dataAiHint: "farm machinery"
    },
    {
        title: "Delivery Services",
        description: "Fast and safe transport for your produce directly to customers.",
        image: "https://images.unsplash.com/photo-1606758057222-51a144314569?q=80&w=800&auto=format&fit=crop",
        link: "/delivery-services",
        dataAiHint: "delivery van"
    },
    {
        title: "Storage & Warehousing",
        description: "Secure local storage centers to keep your produce fresh.",
        image: "https://images.unsplash.com/photo-1587293852726-70cdb122c294?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "warehouse interior"
    },
    {
        title: "Farm-to-Market Transport",
        description: "Efficient bulk and inter-farm logistics for your harvest.",
        image: "https://images.unsplash.com/photo-1616431832405-3ea236a36650?q=80&w=800&auto=format&fit=crop",
        link: "/farm-transport",
        dataAiHint: "truck rural road"
    },
    {
        title: "Packaging & Branding",
        description: "Custom labeling and design to make your products market-ready.",
        image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=800&auto=format&fit=crop",
        link: "/packaging",
        dataAiHint: "packaged produce"
    },
    {
        title: "Logistics Management",
        description: "A fully managed supply chain service, so you can focus on farming.",
        image: "https://images.unsplash.com/photo-1578574577315-3f160d005795?q=80&w=800&auto=format&fit=crop",
        link: "/logistics",
        dataAiHint: "team loading goods"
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
                    <Link href={service.link} key={index} className="group relative block overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                        <div className="relative h-96 w-full">
                            <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={service.dataAiHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        </div>
                        <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                            <h3 className="text-2xl font-bold">{service.title}</h3>
                            <p className="mt-2 opacity-90">{service.description}</p>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                <Button variant="secondary" className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30">
                                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);
