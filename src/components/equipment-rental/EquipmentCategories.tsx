
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const equipmentCategories = [
    {
        title: "Tractors",
        image: "https://images.unsplash.com/photo-1594745561081-35618ac6a64e?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "farm tractor"
    },
    {
        title: "Power Tillers",
        image: "https://images.unsplash.com/photo-1621443431955-8a27488c9462?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "power tiller"
    },
    {
        title: "Crop Sprayers",
        image: "https://images.unsplash.com/photo-1627920361339-b2f5b5c5d012?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "crop sprayer"
    },
    {
        title: "Irrigation Pumps",
        image: "https://images.unsplash.com/photo-1525286102393-8bf942695c68?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "irrigation pump"
    },
    {
        title: "Seed Planters",
        image: "https://images.unsplash.com/photo-1625807971434-5b458853a8a3?q=80&w=800&auto=format&fit=crop",
        link: "#",
        dataAiHint: "seed planter"
    },
    {
        title: "Harvesting Machines",
        image: "https://images.unsplash.com/photo-1625246333195-b9d6a33cf642?q=80&w=800&auto=format&fit=crop",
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
