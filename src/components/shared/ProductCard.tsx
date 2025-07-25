"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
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
    <Card className="group overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 h-full flex flex-col rounded-xl border">
      <div className="relative overflow-hidden">
        <Link href={`/products/${product.id}`} className="block">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className="object-cover w-full h-56 sm:h-64 transform transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={product.dataAiHint || 'product image'}
          />
        </Link>
        {isNew && <Badge className="absolute top-3 left-3 bg-secondary text-white" variant="secondary">New</Badge>}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white"
          onClick={handleWishlistClick}
          aria-label="Add to wishlist"
        >
          <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
        </Button>
      </div>
      <CardContent className="p-4 space-y-2 flex-grow">
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <Link href={`/products/${product.id}`} className="block">
            <h3 className="font-semibold text-lg truncate text-primary group-hover:text-accent">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-1 pt-1">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < product.rating ? 'fill-accent text-accent' : 'fill-gray-300 text-gray-300'}`} />
            ))}
            <span className="text-sm text-muted-foreground ml-1">({product.reviews})</span>
          </div>
      </CardContent>
      <CardFooter className="p-4 flex items-center justify-between">
          <p className="text-primary font-bold text-xl">${product.price.toFixed(2)}</p>
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-white rounded-full"
            onClick={handleCartClick}
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            Add
          </Button>
      </CardFooter>
    </Card>
  );
}
