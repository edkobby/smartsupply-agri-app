
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const regions = ["Greater Accra", "Ashanti", "Eastern", "Western", "Central", "Volta"];

export const CoverageMap = () => (
    <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                     <div className="text-left mb-8">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary">Our Delivery Network</h2>
                        <p className="mt-2 text-lg text-muted-foreground">
                            We're constantly expanding our reach to connect more farms with more customers.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {regions.map(region => (
                            <Badge key={region} variant="secondary" className="text-base py-2 px-4">{region} Region</Badge>
                        ))}
                         <Badge variant="outline" className="text-base py-2 px-4 border-accent text-accent">And more coming soon!</Badge>
                    </div>
                </div>
                <div className="relative h-96 w-full">
                     <Image
                        src="https://images.unsplash.com/photo-1604353453406-88c81827419e?q=80&w=1200&auto=format&fit=crop"
                        alt="Map of Ghana highlighting delivery regions"
                        fill
                        className="object-contain"
                        data-ai-hint="ghana map"
                    />
                </div>
            </div>
        </div>
    </section>
);
