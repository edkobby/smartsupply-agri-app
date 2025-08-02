
import Image from 'next/image';
import type { Farm } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Facebook, Twitter, Instagram, Globe } from 'lucide-react';
import Link from 'next/link';

interface AboutFarmerSectionProps {
    farm: Farm;
}

const farmerImages: Record<string, string> = {
    '1': 'https://images.unsplash.com/photo-1580820216643-4d7533636f10?q=80&w=2940&auto=format&fit=crop',
    '2': 'https://images.unsplash.com/photo-1535287848498-f2a9956a2973?q=80&w=2940&auto=format&fit=crop',
    '3': 'https://images.unsplash.com/photo-1590794346282-15c9a638b5d5?q=80&w=2874&auto=format&fit=crop',
    '4': 'https://images.unsplash.com/photo-1581092921434-2eda333c5b57?q=80&w=2940&auto=format&fit=crop',
    '5': 'https://images.unsplash.com/photo-1563200788-1c4865ea1159?q=80&w=2940&auto=format&fit=crop',
    '6': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2820&auto=format&fit=crop',
};

export function AboutFarmerSection({ farm }: AboutFarmerSectionProps) {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary">About {farm.name}</h2>
                        <p className="text-muted-foreground">
                            Welcome to {farm.name}, a family-owned farm located in the heart of {farm.location}. For generations, we have been dedicated to cultivating the land with respect and care, using sustainable practices to grow the highest quality produce.
                        </p>
                        <p className="text-muted-foreground">
                            Our mission is simple: to bring fresh, healthy, and delicious food from our fields to your table. We believe in the importance of community and are proud to partner with SmartSupply Agri to connect with customers who share our passion for quality.
                        </p>
                        <div className="mt-8">
                            <h3 className="font-semibold text-lg text-primary mb-4">Connect with us:</h3>
                            <div className="flex space-x-3">
                                <Button variant="outline" size="icon" asChild><Link href="#"><Facebook/></Link></Button>
                                <Button variant="outline" size="icon" asChild><Link href="#"><Twitter/></Link></Button>
                                <Button variant="outline" size="icon" asChild><Link href="#"><Instagram/></Link></Button>
                                <Button variant="outline" size="icon" asChild><Link href="#"><Globe/></Link></Button>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-2xl">
                        <Image
                            src={farmerImages[farm.id] || farmerImages['1']}
                            alt={`The team at ${farm.name}`}
                            fill
                            className="object-cover"
                            data-ai-hint="farmer portrait"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
