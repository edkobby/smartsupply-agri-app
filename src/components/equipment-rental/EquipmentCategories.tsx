
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const equipmentCategories = [
    {
        title: "Tractors",
        image: "https://placehold.co/800x800.png",
        link: "#",
        dataAiHint: "farm tractor"
    },
    {
        title: "Power Tillers",
        image: "https://placehold.co/800x800.png",
        link: "#",
        dataAiHint: "power tiller"
    },
    {
        title: "Crop Sprayers",
        image: "https://placehold.co/800x800.png",
        link: "#",
        dataAiHint: "crop sprayer"
    },
    {
        title: "Irrigation Pumps",
        image: "https://placehold.co/800x800.png",
        link: "#",
        dataAiHint: "irrigation pump"
    },
    {
        title: "Seed Planters",
        image: "https://placehold.co/800x800.png",
        link: "#",
        dataAiHint: "seed planter"
    },
    {
        title: "Harvesting Machines",
        image: "https://placehold.co/800x800.png",
        link: "#",
        dataAiHint: "harvester machine"
    }
];

export const EquipmentCategories = () => (
    <section id="equipment-categories" className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Browse Our Equipment</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Find the right tools for every job on the farm, available for flexible rental periods.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {equipmentCategories.map((category) => (
                    <Link href={category.link} key={category.title} className="group relative block overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                        <div className="relative h-96 w-full">
                            <Image
                                src={category.image}
                                alt={category.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={category.dataAiHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        </div>
                        <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                            <h3 className="text-2xl font-bold">{category.title}</h3>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                <Button variant="secondary" className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30">
                                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);
