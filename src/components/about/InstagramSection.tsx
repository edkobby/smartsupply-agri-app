
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Instagram } from 'lucide-react';

const images = [
    { src: 'https://images.unsplash.com/photo-1579113800036-39182b86a642?q=80&w=800&auto=format&fit=crop', alt: 'Fresh produce', hint: 'fresh produce' },
    { src: 'https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?q=80&w=800&auto=format&fit=crop', alt: 'Farmer in a field', hint: 'farmer field' },
    { src: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop', alt: 'Basket of fruits', hint: 'fruit basket' },
    { src: 'https://images.unsplash.com/photo-1500356536419-8fab09a20253?q=80&w=800&auto=format&fit=crop', alt: 'Tractor on a farm', hint: 'farm tractor' },
    { src: 'https://images.unsplash.com/photo-1627736935639-566a01b2c4c4?q=80&w=800&auto=format&fit=crop', alt: 'Close up of vegetables', hint: 'vegetables closeup' },
    { src: 'https://images.unsplash.com/photo-1563200788-1c4865ea1159?q=80&w=800&auto=format&fit=crop', alt: 'Happy customer', hint: 'happy customer' },
]

export const InstagramSection = () => {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">Follow Our Journey</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Get a behind-the-scenes look at our farms, products, and community on Instagram.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 my-12">
                    {images.map((image, index) => (
                        <Link href="#" key={index} className="group relative block overflow-hidden">
                            <Image 
                                src={image.src} 
                                alt={image.alt} 
                                width={400} 
                                height={400} 
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                data-ai-hint={image.hint}
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram className="w-8 h-8 text-white" />
                            </div>
                        </Link>
                    ))}
                </div>
                <Button asChild variant="accent" size="lg">
                    <Link href="#" target="_blank" rel="noopener noreferrer">
                        <Instagram className="mr-2 h-5 w-5" /> Follow @SmartSupplyAgri
                    </Link>
                </Button>
            </div>
        </section>
    )
}
