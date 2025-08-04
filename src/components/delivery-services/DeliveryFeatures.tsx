
import Image from 'next/image';
import { Card } from '@/components/ui/card';

const features = [
    {
        title: "Cold Storage Vehicles",
        description: "Our fleet is equipped with refrigeration to keep your produce at the optimal temperature during transit.",
        image: "https://images.unsplash.com/photo-1576016752634-1b5e6ce5e8b3?q=80&w=800&auto=format&fit=crop",
        dataAiHint: "refrigerated truck"
    },
    {
        title: "Scheduled Routes",
        description: "We run regular, reliable routes to major markets and distribution centers, ensuring timely delivery.",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop",
        dataAiHint: "delivery van"
    },
    {
        title: "Bulk Order Handling",
        description: "Whether it's a few crates or a full truckload, our team is equipped to handle orders of any size.",
        image: "https://images.unsplash.com/photo-1616431832405-3ea236a36650?q=80&w=800&auto=format&fit=crop",
        dataAiHint: "truck rural road"
    },
    {
        title: "Customer Notifications",
        description: "Keep your buyers informed with automated delivery updates and arrival notifications.",
        image: "https://images.unsplash.com/photo-1611117775522-5a3316f1c39c?q=80&w=800&auto=format&fit=crop",
        dataAiHint: "person phone notification"
    },
];

export const DeliveryFeatures = () => (
    <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Features of Our Delivery Service</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    We've built our service with the needs of farmers and buyers in mind.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {features.map((feature) => (
                     <Card key={feature.title} className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex items-center">
                         <div className="relative h-full w-2/5">
                            <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                objectFit="cover"
                                className="transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={feature.dataAiHint}
                            />
                            <div className="absolute inset-0 bg-black/20" />
                        </div>
                        <div className="p-6 w-3/5">
                            <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                            <p className="mt-2 text-muted-foreground">{feature.description}</p>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);
