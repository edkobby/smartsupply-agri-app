import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function SuperCampaignsSection() {
    return (
        <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
                 <div className="text-left mb-10">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary">Crisp & Fresh: Discover the Juiciest Apples of the Season!</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative rounded-lg p-8 flex items-center bg-red-100/50 overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-primary">Fresh Strawberry</h3>
                            <p className="text-muted-foreground my-2">100% Organic & Fresh</p>
                            <p className="text-3xl font-bold text-destructive mb-4">$10.50</p>
                            <Button asChild className="bg-destructive hover:bg-destructive/90 text-white rounded-md">
                                <Link href="/products/1">Shop Now</Link>
                            </Button>
                        </div>
                        <Image src="https://placehold.co/200x200" alt="Fresh Strawberry" width={200} height={200} className="absolute right-4 bottom-4" data-ai-hint="strawberry fruit" />
                    </div>
                     <div className="relative rounded-lg p-8 flex items-center bg-purple-100/50 overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-primary">Fresh Watermelon</h3>
                             <p className="text-muted-foreground my-2">Sweet & Juicy</p>
                            <p className="text-3xl font-bold text-purple-600 mb-4">$12.00</p>
                            <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white rounded-md">
                                <Link href="/products/1">Shop Now</Link>
                            </Button>
                        </div>
                        <Image src="https://placehold.co/200x200" alt="Fresh Watermelon" width={200} height={200} className="absolute right-4 bottom-4" data-ai-hint="watermelon slice" />
                    </div>
                </div>
            </div>
        </section>
    )
}
