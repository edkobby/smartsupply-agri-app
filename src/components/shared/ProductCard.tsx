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

  return (
    <Card className="group overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      <Link href={`/products/${product.id}`} className="block">
        <CardContent className="p-0">
          <div className="relative">
            <Image
              src={product.images[0]}
              alt={product.name}
              width={400}
              height={400}
              className="object-cover w-full h-48 sm:h-56 transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.dataAiHint || 'product image'}
            />
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.tags?.map((tag) => (
                <Badge
                  key={tag}
                  variant={tag === 'sale' ? 'destructive' : 'secondary'}
                  className="capitalize"
                >
                  {tag}
                </Badge>
              ))}
            </div>
             <Button
                variant="secondary"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8 rounded-full"
                onClick={handleWishlistClick}
                aria-label="Add to wishlist"
              >
                <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
              </Button>
          </div>
          <div className="p-4 space-y-2">
            <p className="text-sm text-muted-foreground">{product.category}</p>
            <h3 className="font-semibold text-lg truncate">{product.name}</h3>
            <div className="flex items-center justify-between">
              <p className="text-primary font-bold text-xl">${product.price.toFixed(2)}</p>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-sm text-muted-foreground">{product.rating} ({product.reviews})</span>
              </div>
            </div>
            <div className="pt-2">
                <Button className="w-full" onClick={handleCartClick}>
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                </Button>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
