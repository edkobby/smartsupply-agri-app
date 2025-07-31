
"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import type { CartItem, Product } from '@/lib/types';
import { useToast } from './use-toast';

export type CartStore = {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, newQuantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartReady: boolean;
};

export const CartContext = createContext<CartStore | null>(null);

export const useCart = (): CartStore => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};


export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartReady, setIsCartReady] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('smartsupply-cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
    }
    setIsCartReady(true);
  }, []);

  useEffect(() => {
    if (isCartReady) {
      localStorage.setItem('smartsupply-cart', JSON.stringify(cart));
    }
  }, [cart, isCartReady]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  }, [toast]);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prevCart) => {
        const newCart = prevCart.filter((item) => item.id !== productId)
        toast({
            title: 'Item removed',
            description: 'The item has been removed from your cart.',
            variant: 'destructive',
        });
        return newCart;
    });
  }, [toast]);

  const updateQuantity = useCallback((productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
    toast({
      title: 'Cart cleared',
      description: 'All items have been removed from your cart.',
      variant: 'destructive',
    })
  }, [toast]);

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const store: CartStore = { cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, isCartReady };

  return (
    <CartContext.Provider value={store}>
      {children}
    </CartContext.Provider>
  );
};
