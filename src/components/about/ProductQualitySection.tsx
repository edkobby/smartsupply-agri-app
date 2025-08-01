
import Image from 'next/image';

export const ProductQualitySection = () => {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="prose prose-lg max-w-none">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary">Carefully Selected Quality Products</h2>
                        <p className="text-muted-foreground">
                            At SmartSupply, quality is not just a promise—it's our foundation. Every item in our marketplace is meticulously selected to ensure it meets the highest standards of freshness, flavor, and nutritional value. We work directly with our trusted farm partners who share our commitment to sustainable and ethical practices.
                        </p>
                        <p className="text-muted-foreground">
                            From the moment a seed is planted to the time your order arrives at your door, we maintain a rigorous quality control process. Products are harvested at peak ripeness, handled with care, and delivered swiftly to preserve their natural goodness. We believe you deserve to know where your food comes from, and we're proud to bring you products you can trust.
                        </p>
                    </div>
                    <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
                         <Image 
                            src="https://images.unsplash.com/photo-1627736935639-566a01b2c4c4?q=80&w=2940&auto=format&fit=crop"
                            alt="A person holding a basket of fresh vegetables" 
                            fill
                            className="object-cover"
                            data-ai-hint="fresh vegetables basket"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
