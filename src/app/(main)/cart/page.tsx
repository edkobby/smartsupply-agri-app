

"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, Minus, Plus, ShoppingCart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { products } from '@/lib/data';
import { useMemo } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ProductCard } from '@/components/shared/ProductCard';


const Breadcrumbs = () => (
    <div className="text-sm text-muted-foreground bg-primary/5 py-4 mb-12">
        <div className="container mx-auto">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-primary font-medium">Shopping Cart</span>
        </div>
    </div>
);

const CartItemsTable = () => {
    const { cart, removeFromCart, updateQuantity } = useCart();

    return (
        <Card className="lg:col-span-2">
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-1/3">Product</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Quantity</TableHead>
                                <TableHead>Subtotal</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {cart.map(item => (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <Image src={item.images[0]} alt={item.name} width={64} height={64} className="rounded-md object-cover" data-ai-hint={item.dataAiHint}/>
                                            <span className="font-semibold">{item.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>₵{item.price.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center border rounded-md w-fit">
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-4 w-4"/></Button>
                                            <span className="w-8 text-center font-semibold">{item.quantity}</span>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-4 w-4"/></Button>
                                        </div>
                                    </TableCell>
                                    <TableCell>₵{(item.price * item.quantity).toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.id)}>
                                            <Trash2 className="h-5 w-5" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                <div className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex w-full sm:w-auto">
                        <Button variant="outline" asChild>
                            <Link href="/products">Return to Shop</Link>
                        </Button>
                    </div>
                    <form className="flex w-full sm:w-auto gap-2">
                        <Input placeholder="Coupon Code" className="w-full sm:w-auto" />
                        <Button variant="secondary">Apply Coupon</Button>
                    </form>
                </div>
            </CardContent>
        </Card>
    );
};

const CartTotals = () => {
    const { totalPrice } = useCart();
    const shipping = totalPrice > 50 ? 0 : 5.00;
    const total = totalPrice + shipping;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Cart Totals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₵{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>{shipping === 0 ? 'Free' : `₵${shipping.toFixed(2)}`}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>₵{total.toFixed(2)}</span>
                </div>
                <Button asChild size="lg" variant="accent" className="w-full">
                    <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
            </CardContent>
        </Card>
    )
}

const YouMayBeInterested = () => {
    const recommendedProducts = useMemo(() => {
        return products.filter(p => p.tags?.includes('sale')).slice(0, 8);
    }, []);

    return (
        <div className="py-16">
            <h2 className="text-3xl font-bold text-primary mb-6 text-center">You May Be Interested In...</h2>
            <Carousel opts={{ align: "start", loop: true }}>
                <CarouselContent className="-ml-4">
                    {recommendedProducts.map(product => (
                        <CarouselItem key={product.id} className="pl-4 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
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

export default function CartPage() {
    const { cart, isCartReady } = useCart();
    
    if (!isCartReady) {
        return <div className="container mx-auto text-center py-20">Loading Cart...</div>
    }

    if (cart.length === 0) {
        return (
            <>
                <div className="text-center py-12 bg-primary/5">
                    <h1 className="text-4xl font-bold text-primary">Shopping Cart</h1>
                    <Breadcrumbs />
                </div>
                <div className="container mx-auto text-center py-20">
                    <ShoppingCart className="h-24 w-24 mx-auto text-muted-foreground/30 mb-6" />
                    <h1 className="text-3xl font-bold text-primary mb-4">Your Cart is Empty</h1>
                    <p className="text-muted-foreground mb-8">You have no items in your shopping cart. Let's go buy something!</p>
                    <Button asChild size="lg">
                        <Link href="/products">Continue Shopping</Link>
                    </Button>
                </div>
            </>
        )
    }

    return (
        <div className="bg-background">
            <div className="text-center py-12 bg-primary/5">
                <h1 className="text-4xl font-bold text-primary">Shopping Cart</h1>
                <Breadcrumbs />
            </div>
            <div className="container mx-auto px-4 pb-24 pt-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                   <div className="lg:col-span-2"><CartItemsTable /></div>
                   <div className="lg:col-span-1"><CartTotals /></div>
                </div>
                 <YouMayBeInterested />
            </div>
        </div>
    );
}
