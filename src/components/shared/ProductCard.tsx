"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';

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

  return (
    <Card className="group overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      <Link href={`/products/${product.id}`} className="block flex flex-col h-full">
        <div className="relative overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className="object-cover w-full h-48 sm:h-56 transform transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={product.dataAiHint || 'product image'}
          />
          {isNew && <Badge className="absolute top-3 left-3" variant="secondary">New</Badge>}
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button
                variant="secondary"
                size="icon"
                className="h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm"
                onClick={handleWishlistClick}
                aria-label="Add to wishlist"
              >
                <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
              </Button>
               <Button
                variant="secondary"
                size="icon"
                className="h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm"
                onClick={handleCartClick}
                aria-label="Add to cart"
              >
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </Button>
          </div>
        </div>
        <CardContent className="p-4 space-y-2 flex-grow flex flex-col">
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <h3 className="font-semibold text-lg truncate flex-grow">{product.name}</h3>
          <div className="flex items-center justify-between pt-2">
            <p className="text-primary font-bold text-xl">${product.price.toFixed(2)}</p>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-sm text-muted-foreground font-semibold">{product.rating}</span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
