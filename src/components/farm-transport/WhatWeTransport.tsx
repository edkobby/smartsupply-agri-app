
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const transportItems = [
    {
        title: "Fruits & Vegetables",
        image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac8?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "fresh vegetables"
    },
    {
        title: "Grains & Cereals",
        image: "https://images.unsplash.com/photo-1505672203323-915e8b4d82f7?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "grain field"
    },
    {
        title: "Packaged & Labeled Goods",
        image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "packaged goods"
    },
    {
        title: "Livestock",
        image: "https://images.unsplash.com/photo-1592205193012-424a91901173?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "cattle truck"
    },
    {
        title: "Dairy & Eggs",
        image: "https://images.unsplash.com/photo-1628088062854-37a1e856373b?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "dairy products"
    },
    {
        title: "Farming Equipment",
        image: "https://images.unsplash.com/photo-1594745561081-35618ac6a64e?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "farm machinery"
    }
];

export const WhatWeTransport = () => (
    <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">What We Transport</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    We handle a wide range of agricultural products with the care and expertise they deserve.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {transportItems.map((item, index) => (
                    <Link href={item.link} key={index} className="group relative block overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                        <div className="relative h-96 w-full">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={item.dataAiHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        </div>
                        <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                            <h3 className="text-2xl font-bold">{item.title}</h3>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                <Button variant="secondary" className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30">
                                    Request Transport <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);
