import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function SuperCampaignsSection() {
    return (
        <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
                 <div className="text-left mb-10">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary">Top Quality Supplies for a Bountiful Harvest!</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative rounded-lg p-8 flex items-center bg-red-100/50 overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-primary">Hybrid Corn Seeds</h3>
                            <p className="text-muted-foreground my-2">High Yield & Disease Resistant</p>
                            <p className="text-3xl font-bold text-destructive mb-4">$55.50</p>
                            <Button asChild className="bg-destructive hover:bg-destructive/90 text-white rounded-md">
                                <Link href="/products/1">Shop Now</Link>
                            </Button>
                        </div>
                        <Image src="https://smartsupplyagridemo.netlify.app/assets/images/products/corn-seeds.png" alt="Hybrid Corn Seeds" width={200} height={200} className="absolute right-4 bottom-4" data-ai-hint="corn seeds bag" />
                    </div>
                     <div className="relative rounded-lg p-8 flex items-center bg-purple-100/50 overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-primary">Power Tiller</h3>
                             <p className="text-muted-foreground my-2">Heavy Duty & Efficient</p>
                            <p className="text-3xl font-bold text-purple-600 mb-4">$1250.00</p>
                            <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white rounded-md">
                                <Link href="/products/1">Shop Now</Link>
                            </Button>
                        </div>
                        <Image src="https://smartsupplyagridemo.netlify.app/assets/images/products/power-tiller.png" alt="Power Tiller" width={200} height={200} className="absolute right-4 bottom-4" data-ai-hint="power tiller" />
                    </div>
                </div>
            </div>
        </section>
    )
}
