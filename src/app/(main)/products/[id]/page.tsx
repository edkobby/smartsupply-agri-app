

"use client";

import { useState, useMemo, useEffect } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Star, Heart, GitCompare, Minus, Plus, ShoppingCart, ShieldCheck, Truck, CalendarDays } from 'lucide-react';
import { ProductCard } from '@/components/shared/ProductCard';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist.tsx';
import { useCountdown } from '@/hooks/use-countdown';

const Breadcrumbs = ({ product }: { product: Product }) => (
    <div className="text-sm text-muted-foreground bg-primary/5 py-4">
        <div className="container mx-auto">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:text-primary">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-primary font-medium">{product.name}</span>
        </div>
    </div>
);

const ProductImageGallery = ({ product }: { product: Product }) => {
    const [selectedImage, setSelectedImage] = useState(product.images[0]);
    return (
        <div className="lg:col-span-3">
            <Card className="overflow-hidden">
                <CardContent className="p-4">
                    <div className="relative aspect-square w-full">
                        <Image
                            src={selectedImage}
                            alt={product.name}
                            fill
                            className="object-contain rounded-lg transition-all duration-300"
                            data-ai-hint={product.dataAiHint}
                        />
                    </div>
                </CardContent>
            </Card>
            <div className="grid grid-cols-5 gap-2 mt-2">
                {product.images.map((img, index) => (
                    <Card
                        key={index}
                        className={`overflow-hidden cursor-pointer border-2 ${selectedImage === img ? 'border-primary' : 'border-transparent'}`}
                        onClick={() => setSelectedImage(img)}
                    >
                        <CardContent className="p-1">
                            <div className="relative aspect-square">
                                <Image src={img} alt={`${product.name} thumbnail ${index + 1}`} fill className="object-contain rounded-md" data-ai-hint={product.dataAiHint} />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

const SaleCountdown = () => {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => { setIsClient(true) }, []);
    
    const [days, hours, minutes, seconds] = useCountdown(new Date(Date.now() + 5 * 24 * 60 * 60 * 1000));
    
    if (!isClient) {
        return null;
    }

    return (
        <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4 flex items-center justify-between">
                <div>
                    <p className="font-semibold text-destructive">FLASH SALE ENDS IN:</p>
                </div>
                <div className="flex items-center gap-2 font-mono text-lg font-bold text-destructive">
                    <div className="flex flex-col items-center"><span className="p-2 bg-destructive/10 rounded-md">{String(days).padStart(2, '0')}</span><span className="text-xs font-normal">Days</span></div>
                    <div className="flex flex-col items-center"><span className="p-2 bg-destructive/10 rounded-md">{String(hours).padStart(2, '0')}</span><span className="text-xs font-normal">Hrs</span></div>
                    <div className="flex flex-col items-center"><span className="p-2 bg-destructive/10 rounded-md">{String(minutes).padStart(2, '0')}</span><span className="text-xs font-normal">Min</span></div>
                    <div className="flex flex-col items-center"><span className="p-2 bg-destructive/10 rounded-md">{String(seconds).padStart(2, '0')}</span><span className="text-xs font-normal">Sec</span></div>
                </div>
            </CardContent>
        </Card>
    )
}

const ProductInfo = ({ product }: { product: Product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const [quantity, setQuantity] = useState(1);
    
    const isSale = product.tags?.includes('sale');
    const originalPrice = isSale ? product.price * 1.2 : product.price;

    return (
        <div className="lg:col-span-4 space-y-4">
            <div className="space-y-2">
                {isSale && <Badge variant="destructive">SALE</Badge>}
                <h1 className="text-3xl md:text-4xl font-bold text-primary">{product.name}</h1>
                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < product.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}`} />)}
                        <span className="text-muted-foreground ml-1">({product.reviews} Reviews)</span>
                    </div>
                    <Separator orientation="vertical" className="h-4"/>
                    <span className="text-secondary font-semibold">SKU: {`SS-${product.id.padStart(4, '0')}`}</span>
                </div>
            </div>

            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-destructive">₵{product.price.toFixed(2)}</span>
                {isSale && <span className="text-xl text-muted-foreground line-through">₵{originalPrice.toFixed(2)}</span>}
            </div>

            <p className="text-muted-foreground">{product.description}</p>
            
            {isSale && <SaleCountdown />}

            <Separator />
            
            <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-md">
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus className="h-4 w-4"/></Button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q + 1)}><Plus className="h-4 w-4"/></Button>
                </div>
                <Button size="lg" className="flex-grow" onClick={() => addToCart(product, quantity)}><ShoppingCart className="mr-2 h-5 w-5"/> Add to Cart</Button>
            </div>
            
            <div className="flex items-center gap-2">
                 <Button variant="outline" size="sm" onClick={() => toggleWishlist(product)}>
                    <Heart className={`mr-2 h-4 w-4 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    {isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                 </Button>
                 <Button variant="outline" size="sm"><GitCompare className="mr-2 h-4 w-4"/> Compare</Button>
            </div>
            
            <Card>
                <CardContent className="p-4 space-y-3 text-sm">
                    <div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-primary"/><p>100% Quality & Freshness Guarantee</p></div>
                    <div className="flex items-center gap-3"><Truck className="h-5 w-5 text-primary"/><p>Free Delivery on orders over ₵50</p></div>
                    <div className="flex items-center gap-3"><CalendarDays className="h-5 w-5 text-primary"/><p>Harvested: {new Date().toLocaleDateString()}</p></div>
                </CardContent>
            </Card>

        </div>
    );
}

const ProductDetailsTabs = ({ product }: { product: Product }) => {
    return (
        <div className="lg:col-span-7 mt-12">
            <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="info">Additional Info</TabsTrigger>
                    <TabsTrigger value="faq">FAQ</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews (12)</TabsTrigger>
                </TabsList>
                <TabsContent value="description" className="py-6 prose max-w-none">
                    <p>{product.description}</p>
                    <p>Sourced from {product.vendor}, these are some of the finest {product.name.toLowerCase()} you can find. Our commitment to quality means you get fresh, delicious, and healthy produce every time.</p>
                </TabsContent>
                <TabsContent value="info" className="py-6">
                    <Card>
                        <CardContent className="p-6">
                            <ul className="space-y-2">
                                <li><strong>Weight:</strong> 1lb</li>
                                <li><strong>Vendor:</strong> {product.vendor}</li>
                                <li><strong>Category:</strong> {product.category}</li>
                                <li><strong>Tags:</strong> {product.tags?.join(', ')}</li>
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="faq" className="py-6">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>How is this product stored?</AccordionTrigger>
                            <AccordionContent>Our products are stored in temperature-controlled facilities to ensure maximum freshness from the farm to your door.</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>What is your return policy?</AccordionTrigger>
                            <AccordionContent>We offer a 100% satisfaction guarantee. If you are not happy, please contact us within 24 hours for a refund or replacement.</AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </TabsContent>
                <TabsContent value="reviews" className="py-6">
                    Review content goes here
                </TabsContent>
            </Tabs>
        </div>
    )
}

const YouMayAlsoLike = ({ currentProduct }: { currentProduct: Product }) => {
    const similarProducts = useMemo(() => {
        // Logic to find similar products based on tags, etc.
        return products.filter(p => p.id !== currentProduct.id && p.tags?.some(tag => currentProduct.tags?.includes(tag))).slice(0, 6);
    }, [currentProduct]);
    
    if (similarProducts.length === 0) return null;

    return (
        <div className="py-16">
            <h2 className="text-2xl font-bold text-primary mb-6">You May Also Like</h2>
            <Carousel opts={{ align: "start", loop: true }}>
                <CarouselContent className="-ml-4">
                    {similarProducts.map(product => (
                        <CarouselItem key={product.id} className="pl-4 md:basis-1/3 lg:basis-1/4">
                            <ProductCard product={product} />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10" />
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10" />
            </Carousel>
        </div>
    )
}


const RelatedProducts = ({ currentProduct }: { currentProduct: Product }) => {
    const related = useMemo(() => {
        return products.filter(p => p.category === currentProduct.category && p.id !== currentProduct.id).slice(0, 8);
    }, [currentProduct]);

    return (
        <div className="py-16">
            <h2 className="text-2xl font-bold text-primary mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map(product => <ProductCard key={product.id} product={product}/>)}
            </div>
        </div>
    )
}

const RecentlyViewedProducts = ({ currentProductId }: { currentProductId: string }) => {
    const [viewed, setViewed] = useState<Product[]>([]);

    useEffect(() => {
        // This is a placeholder. In a real app, this would come from a service or localStorage.
        const recentlyViewedIds = ['2', '3', '4', '5'].filter(id => id !== currentProductId);
        const viewedProducts = products.filter(p => recentlyViewedIds.includes(p.id));
        setViewed(viewedProducts);
    }, [currentProductId]);
    
    if(viewed.length === 0) return null;

    return (
        <div className="py-16">
            <h2 className="text-2xl font-bold text-primary mb-6">Recently Viewed Products</h2>
            <Carousel opts={{ align: "start", loop: true }}>
                <CarouselContent className="-ml-4">
                    {viewed.map(product => (
                        <CarouselItem key={product.id} className="pl-4 md:basis-1/3 lg:basis-1/4">
                            <ProductCard product={product} />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10" />
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10" />
            </Carousel>
        </div>
    )
}

export default function ProductPage() {
    const params = useParams();
    const productId = params.id as string;

    const product = useMemo(() => products.find((p) => p.id === productId), [productId]);

    if (!product) {
        return notFound();
    }

    return (
        <div className="bg-background">
            <Breadcrumbs product={product} />
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-7 gap-12">
                   <ProductImageGallery product={product} />
                   <ProductInfo product={product} />
                   <ProductDetailsTabs product={product} />
                </div>
            </div>
            <div className="container mx-auto px-4">
                 <YouMayAlsoLike currentProduct={product} />
                 <RelatedProducts currentProduct={product} />
                 <RecentlyViewedProducts currentProductId={product.id} />
            </div>
        </div>
    );
}
