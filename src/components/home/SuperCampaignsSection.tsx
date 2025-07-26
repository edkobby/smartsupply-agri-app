import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function SuperCampaignsSection() {
    return (
        <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
                 <div className="text-left mb-10">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary">This Week's Harvest Highlights!</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative rounded-lg p-8 flex items-center bg-red-100/50 overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-primary">Fresh Strawberry</h3>
                            <p className="text-muted-foreground my-2">Sweet, Juicy & Ready to Eat</p>
                            <p className="text-3xl font-bold text-destructive mb-4">$8.50 <span className="text-lg font-normal text-muted-foreground">/punnet</span></p>
                            <Button asChild className="bg-destructive hover:bg-destructive/90 text-white rounded-md">
                                <Link href="/products/1">Shop Now</Link>
                            </Button>
                        </div>
                        <Image src="https://smartsupplyagridemo.netlify.app/assets/images/products/strawberry.png" alt="Fresh Strawberry" width={200} height={200} className="absolute right-4 bottom-4" data-ai-hint="fresh strawberries" />
                    </div>
                     <div className="relative rounded-lg p-8 flex items-center bg-green-100/50 overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-primary">Green Cabbage</h3>
                             <p className="text-muted-foreground my-2">Crisp, Fresh & Full of Vitamins</p>
                            <p className="text-3xl font-bold text-primary-dark mb-4">$2.99 <span className="text-lg font-normal text-muted-foreground">/head</span></p>
                            <Button asChild className="bg-primary hover:bg-secondary text-white rounded-md">
                                <Link href="/products/1">Shop Now</Link>
                            </Button>
                        </div>
                        <Image src="https://smartsupplyagridemo.netlify.app/assets/images/products/cabbage.png" alt="Green Cabbage" width={200} height={200} className="absolute right-4 bottom-4" data-ai-hint="green cabbage" />
                    </div>
                </div>
            </div>
        </section>
    )
}
