
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const services = [
    {
        title: "Custom Produce Bags",
        description: "For fruits, grains, herbs, and more.",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "produce bag"
    },
    {
        title: "Eco-Friendly Boxes",
        description: "For shipping, local sales, and gift sets.",
        image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "eco friendly box"
    },
    {
        title: "Branded Labels & Tags",
        description: "Add logos, QR codes, and product info.",
        image: "https://images.unsplash.com/photo-1455587734955-081b22074882?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "branded label"
    },
    {
        title: "Tamper-Proof Seals",
        description: "For packaged dairy, juices, and sauces.",
        image: "https://images.unsplash.com/photo-1615114811284-956662d93704?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "tamper proof seal"
    },
    {
        title: "Batch & Date Coding",
        description: "Print harvest dates and batch info.",
        image: "https://images.unsplash.com/photo-1586201375822-52c674c5e8b4?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "date coding"
    },
    {
        title: "Complete Branding Kits",
        description: "A full suite of design services for your brand.",
        image: "https://images.unsplash.com/photo-1572044162416-1ffd192d1378?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "branding kit"
    }
];

export const PackagingServices = () => (
    <section id="packaging-services" className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">What We Do</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    From simple bags to complete branding, we provide packaging solutions that protect your products and attract customers.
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
                                    View Samples <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);
