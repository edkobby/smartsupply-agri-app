"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/lib/types';
import { useToast } from './use-toast';

type WishlistStore = {
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  wishlistCount: number;
  isWishlistReady: boolean;
};

export const useWishlist = (): WishlistStore => {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isWishlistReady, setIsWishlistReady] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedWishlist = localStorage.getItem('smartsupply-wishlist');
      if (storedWishlist) {
        setWishlist(JSON.parse(storedWishlist));
      }
    } catch (error) {
      console.error("Failed to parse wishlist from localStorage", error);
    }
    setIsWishlistReady(true);
  }, []);

  useEffect(() => {
    if (isWishlistReady) {
      localStorage.setItem('smartsupply-wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, isWishlistReady]);

  const toggleWishlist = useCallback((product: Product) => {
    const existingItem = wishlist.find((item) => item.id === product.id);
    if (existingItem) {
        setWishlist(prev => prev.filter(item => item.id !== product.id));
        toast({
            title: 'Removed from wishlist',
            description: `${product.name} has been removed from your wishlist.`,
        });
    } else {
        setWishlist(prev => [...prev, product]);
        toast({
            title: 'Added to wishlist',
            description: `${product.name} has been added to your wishlist.`,
        });
    }
  }, [wishlist, toast]);
  
  const isInWishlist = useCallback((productId: string) => {
    return wishlist.some(item => item.id === productId);
  }, [wishlist]);

  return { wishlist, toggleWishlist, isInWishlist, wishlistCount: wishlist.length, isWishlistReady };
};
