
"use client";

import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Menu, Search, ShoppingCart, Heart, User, ChevronDown, Clock, X, Trash2, Minus, Plus } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import React, { useState, useEffect } from 'react';
import { useCountdown } from '@/hooks/use-countdown';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { ScrollArea } from '../ui/scroll-area';

const marketplaceLinks = [
    { href: '/products', label: 'Browse All Produce' },
    { href: '/products?category=fruits', label: 'Fruits' },
    { href: '/products?category=vegetables', label: 'Vegetables' },
    { href: '/products?category=dairy-eggs', label: 'Dairy & Eggs' },
    { href: '/products?category=meat-seafood', label: 'Meat & Seafood' },
    { href: '/products?category=bakery', label: 'Bakery' },
    { href: '/products?category=pantry', label: 'Pantry' },
    { href: '/products?category=organic', label: 'Organic Shop' },
];

const serviceLinks = [
    { href: '/services', label: 'Services' },
    { href: '/equipment-rental', label: 'Equipment Rental' },
    { href: '/delivery-services', label: 'Delivery Services' },
    { href: '/farmer-storefronts', label: 'Farmer Storefronts' },
];

const pagesLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
    { href: '/faq', label: 'FAQ' },
    { href: '/coming-soon', label: 'Coming Soon' },
]

function NavMenu({ links, title, hasServices }: { links: {href: string, label: string}[], title: string, hasServices?: boolean }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <div onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
          <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-base font-semibold text-primary hover:text-secondary px-3">
                  {title} <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent onMouseLeave={() => setIsOpen(false)}>
              {links.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                      <Link href={link.href}>{link.label}</Link>
                  </DropdownMenuItem>
              ))}
              {hasServices && (
                  <>
                    <DropdownMenuSeparator />
                    {serviceLinks.map((link) => (
                        <DropdownMenuItem key={link.href} asChild>
                            <Link href={link.href}>{link.label}</Link>
                        </DropdownMenuItem>
                    ))}
                  </>
              )}
          </DropdownMenuContent>
        </div>
      </DropdownMenu>
    )
}

function TopBarCountdown() {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => { setIsClient(true) }, []);

    const [days, hours, minutes, seconds] = useCountdown(new Date(Date.now() + 5 * 24 * 60 * 60 * 1000));

    if (!isClient) return null;

    return (
        <div className="flex items-center gap-2 text-sm">
            <Clock className="h-5 w-5"/>
            <span>{String(hours + days * 24).padStart(2, '0')}h</span>
            <span>{String(minutes).padStart(2, '0')}m</span>
            <span className="hidden sm:inline">{String(seconds).padStart(2, '0')}s</span>
        </div>
    );
}

function CartDrawerCountdown() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => { setIsClient(true) }, []);

  const [days, hours, minutes, seconds] = useCountdown(new Date(Date.now() + 5 * 60 * 1000));
  if (!isClient) return null;

  return <span className="font-mono font-bold">{String(minutes).padStart(2, '0')}M : {String(seconds).padStart(2, '0')}S</span>
}

function TopBar() {
    return (
        <div className="bg-primary text-white">
            <div className="container mx-auto px-4 h-10 flex items-center justify-between">
                <p className="text-sm font-medium">FREE DELIVERY FOR ALL ORDERS OF $50+</p>
                <TopBarCountdown />
            </div>
        </div>
    )
}

function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice, isCartReady } = useCart();
  const freeShippingThreshold = 50;
  const shippingProgress = (totalPrice / freeShippingThreshold) * 100;

  return (
    <SheetContent className="w-full max-w-md flex flex-col p-0">
      <SheetHeader className="p-6 border-b">
        <SheetTitle>Shopping Cart ({totalItems})</SheetTitle>
      </SheetHeader>
      
      {isCartReady && cart.length > 0 ? (
        <>
          <div className="p-4 space-y-4">
            <div className="text-center text-sm p-2 rounded-lg border border-destructive/50 bg-destructive/10 text-destructive">
              These products are limited, checkout within <CartDrawerCountdown />
            </div>
            {totalPrice < freeShippingThreshold && (
              <div>
                <p className="text-sm text-center mb-2">Buy <span className="font-bold text-primary">${(freeShippingThreshold - totalPrice).toFixed(2)}</span> more to enjoy FREE SHIPPING</p>
                <Progress value={shippingProgress} className="h-2" />
              </div>
            )}
          </div>
          <ScrollArea className="flex-grow">
            <div className="p-6 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <Image src={item.images[0]} alt={item.name} width={80} height={80} className="rounded-md object-cover" data-ai-hint={item.dataAiHint}/>
                  <div className="flex-grow">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} x {item.quantity}</p>
                    <div className="flex items-center border rounded-md w-fit mt-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-4 w-4"/></Button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-4 w-4"/></Button>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.id)}>
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
          <SheetFooter className="p-6 border-t bg-background">
            <div className="space-y-4 w-full">
              <div className="flex justify-between font-semibold text-lg">
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button asChild size="lg"><Link href="/cart">View Cart</Link></Button>
                <Button asChild size="lg" variant="accent"><Link href="/checkout">Checkout</Link></Button>
              </div>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <ShoppingCart className="h-20 w-20 text-muted-foreground/30 mb-4" />
          <h3 className="text-xl font-semibold">Your cart is empty</h3>
          <p className="text-muted-foreground mt-2">Looks like you haven't added anything to your cart yet.</p>
          <SheetTrigger asChild>
            <Button asChild className="mt-6">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </SheetTrigger>
        </div>
      )}
    </SheetContent>
  );
}


export function Header() {
  const { totalItems, isCartReady } = useCart();
  const { wishlistCount, isWishlistReady } = useWishlist();

  const navItems = (
      <>
        <Button variant="ghost" asChild>
            <Link href="/" className="text-base font-semibold text-primary hover:text-secondary px-3">HOME</Link>
        </Button>
        <NavMenu links={marketplaceLinks} title="MARKETPLACE" hasServices />
        <NavMenu links={pagesLinks} title="PAGES" />
        <Button variant="ghost" asChild>
            <Link href="/farmers" className="text-base font-semibold text-primary hover:text-secondary px-3">FARMERS</Link>
        </Button>
         <Button variant="ghost" asChild>
            <Link href="/about" className="text-base font-semibold text-primary hover:text-secondary px-3">ABOUT</Link>
        </Button>
      </>
  );

  const rightSideItems = (
    <div className="flex items-center gap-2">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-sm">ENGLISH <ChevronDown className="h-4 w-4 ml-1" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem>ENGLISH</DropdownMenuItem>
                <DropdownMenuItem>ESPAÑOL</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="sm" className="text-sm">USD $ <ChevronDown className="h-4 w-4 ml-1" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem>USD $</DropdownMenuItem>
                <DropdownMenuItem>EUR €</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex items-center gap-1 ml-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/wishlist" aria-label="Wishlist">
                <div className="relative">
                    <Heart className="h-6 w-6 text-primary hover:text-destructive" />
                    {isWishlistReady && wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-white text-xs font-bold">
                        {wishlistCount}
                    </span>
                    )}
                </div>
                </Link>
            </Button>
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Shopping Cart">
                        <div className="relative">
                        <ShoppingCart className="h-6 w-6 text-primary hover:text-secondary" />
                        {isCartReady && totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-white text-xs font-bold">
                            {totalItems}
                            </span>
                        )}
                    </div>
                    </Button>
                </SheetTrigger>
                <CartDrawer />
            </Sheet>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <User className="h-6 w-6 text-primary hover:text-secondary" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild><Link href="/login">Sign In</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/register">Sign Up</Link></DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    </div>
  );


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <TopBar />
        <div className="container flex h-20 items-center">
            <div className="flex items-center lg:hidden mr-4">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Open navigation menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-full sm:w-[320px]">
                        <div className="p-4 border-b">
                            <Logo />
                        </div>
                        <nav className="mt-4 flex flex-col gap-2 p-4">
                            {navItems}
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
            
            <div className="mr-6 hidden lg:flex">
                <Logo />
            </div>

            <nav className="hidden lg:flex items-center justify-center gap-1 flex-1">
                {navItems}
            </nav>
            
            <div className="lg:hidden flex-1 flex justify-center">
                 <div className="lg:hidden"><Logo /></div>
            </div>

            <div className="flex items-center justify-end">
                {rightSideItems}
            </div>
        </div>
    </header>
  );
}
