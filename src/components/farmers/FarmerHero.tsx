
import Image from 'next/image';
import type { Farm } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

interface FarmerHeroProps {
    farm: Farm;
}

const farmImages: Record<string, string> = {
    '1': 'https://images.unsplash.com/photo-1444858291040-5c7f765d8767?q=80&w=2940&auto=format&fit=crop',
    '2': 'https://images.unsplash.com/photo-1470162656305-6f429ba81a4e?q=80&w=2940&auto=format&fit=crop',
    '3': 'https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=2940&auto=format&fit=crop',
    '4': 'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=2874&auto=format&fit=crop',
    '5': 'https://images.unsplash.com/photo-1500595046743-cd27a16e443c?q=80&w=2942&auto=format&fit=crop',
    '6': 'https://images.unsplash.com/photo-1505672203323-915e8b4d82f7?q=80&w=2940&auto=format&fit=crop',
};

const Breadcrumbs = ({ farmName }: { farmName: string }) => (
    <div className="text-sm text-white absolute top-8 left-1/2 -translate-x-1/2 z-20 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/farmers" className="hover:underline">Farmers</Link>
        <span className="mx-2">/</span>
        <span className="font-medium">{farmName}</span>
    </div>
);

export function FarmerHero({ farm }: FarmerHeroProps) {
    const isTopSeller = farm.rating > 4.7;

    return (
        <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image
                    src={farmImages[farm.id] || farmImages['1']}
                    alt={`Cover image for ${farm.name}`}
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint="farm landscape"
                />
            </div>
            <div className="absolute inset-0 bg-black/50 z-10"></div>
            
            <Breadcrumbs farmName={farm.name} />

            <div className="relative z-20 text-center px-4 animate-fade-in-up">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight">{farm.name}</h1>
                <p className="mt-4 text-xl md:text-2xl max-w-2xl mx-auto text-gray-200">
                    Your trusted source for fresh, locally-grown produce.
                </p>
                <div className="absolute top-[-4rem] right-[-4rem] sm:top-0 sm:right-0 flex flex-col gap-2">
                    {farm.management === 'SmartSupply-managed' && <Badge variant="secondary" className="text-base py-1 px-3">Organic Certified</Badge>}
                    {isTopSeller && <Badge variant="destructive" className="text-base py-1 px-3">Top Seller</Badge>}
                </div>
            </div>
        </section>
    );
}
