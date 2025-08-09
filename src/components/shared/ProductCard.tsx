
"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist.tsx';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
  };
  
  const handleCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  const isNew = product.tags?.includes('new');
  const isSale = product.tags?.includes('sale');

  return (
    <Card className="group overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col rounded-lg border-2 border-transparent hover:scale-105">
      <div className="relative overflow-hidden">
        <Link href={`/products/${product.id}`} className="block">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className="object-cover w-full h-48 sm:h-56 transform transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={product.dataAiHint || 'product image'}
          />
        </Link>
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {isNew && <Badge className="bg-secondary text-white border-none" variant="secondary">New</Badge>}
          {isSale && <Badge className="bg-destructive text-white border-none" variant="destructive">Sale</Badge>}
        </div>
        
        <div className="absolute -bottom-12 group-hover:bottom-4 w-full px-4 transition-all duration-300">
            <div className="flex items-center justify-center gap-2">
                <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-primary hover:text-red-500 transition-transform hover:rotate-12"
                    onClick={handleWishlistClick}
                    aria-label="Add to wishlist"
                >
                    <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-primary"
                    aria-label="Quick view"
                    asChild
                >
                    <Link href={`/products/${product.id}`}>
                        <Eye className="h-5 w-5" />
                    </Link>
                </Button>
                 <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-primary"
                    aria-label="Add to cart"
                    onClick={handleCartClick}
                >
                    <ShoppingCart className="h-5 w-5" />
                </Button>
            </div>
        </div>
      </div>
      <CardContent className="p-4 space-y-1 flex-grow flex flex-col">
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <Link href={`/products/${product.id}`} className="block flex-grow">
            <h3 className="font-semibold text-base leading-tight text-primary group-hover:text-secondary">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-1 pt-1">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 transition-colors ${i < product.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}`} />
            ))}
            <span className="text-sm text-muted-foreground ml-1">({product.reviews})</span>
          </div>
           <p className="text-primary font-bold text-lg pt-1">₵{product.price.toFixed(2)}</p>
      </CardContent>
    </Card>
  );
}
