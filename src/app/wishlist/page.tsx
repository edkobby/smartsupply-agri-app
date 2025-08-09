
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useWishlist } from '@/hooks/useWishlist.tsx';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, Heart, ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Breadcrumbs = () => (
    <div className="text-sm text-muted-foreground bg-primary/5 py-4 mb-12">
        <div className="container mx-auto">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-primary font-medium">Wishlist</span>
        </div>
    </div>
);

export default function WishlistPage() {
    const { wishlist, toggleWishlist: removeFromWishlist, isWishlistReady } = useWishlist();
    const { addToCart } = useCart();

    if (!isWishlistReady) {
        return <div className="container mx-auto text-center py-20">Loading Wishlist...</div>
    }
    
    if (wishlist.length === 0) {
        return (
            <>
                <div className="text-center py-12 bg-primary/5">
                    <h1 className="text-4xl font-bold text-primary">My Wishlist</h1>
                </div>
                <Breadcrumbs />
                <div className="container mx-auto text-center py-20">
                    <Heart className="h-24 w-24 mx-auto text-muted-foreground/30 mb-6" />
                    <h1 className="text-3xl font-bold text-primary mb-4">Your Wishlist is Empty</h1>
                    <p className="text-muted-foreground mb-8">You have no items in your wishlist. Start browsing to find products you love!</p>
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
                <h1 className="text-4xl font-bold text-primary">My Wishlist</h1>
            </div>
            <Breadcrumbs />
            <div className="container mx-auto px-4 pb-24">
                <Card>
                    <CardContent className="p-0">
                         <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-2/5">Product</TableHead>
                                        <TableHead>Price</TableHead>
                                        <TableHead>Stock Status</TableHead>
                                        <TableHead className="text-center">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {wishlist.map(item => (
                                        <TableRow key={item.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-4">
                                                    <Image src={item.images[0]} alt={item.name} width={64} height={64} className="rounded-md object-cover" data-ai-hint={item.dataAiHint} />
                                                    <Link href={`/products/${item.id}`} className="font-semibold hover:text-primary">{item.name}</Link>
                                                </div>
                                            </TableCell>
                                            <TableCell>₵{item.price.toFixed(2)}</TableCell>
                                            <TableCell>
                                                {item.stock > 0 ? (
                                                    <Badge variant="secondary">In Stock</Badge>
                                                ) : (
                                                    <Badge variant="destructive">Out of Stock</Badge>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Button size="sm" onClick={() => addToCart(item)} disabled={item.stock === 0}>
                                                        <ShoppingCart className="mr-2 h-4 w-4" />
                                                        Add to Cart
                                                    </Button>
                                                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromWishlist(item)}>
                                                        <Trash2 className="h-5 w-5" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                         </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
