
"use client";

import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Menu, Search, ShoppingCart, Heart, User, ChevronDown, Clock } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import React, { useState, useEffect } from 'react';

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

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 24, minutes: 40, seconds: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const timer = setInterval(() => {
    setTimeLeft(prevTime => {
        const { hours, minutes, seconds } = prevTime;
        if (seconds > 0) {
        return { ...prevTime, seconds: seconds - 1 };
        }
        if (minutes > 0) {
        return { ...prevTime, minutes: minutes - 1, seconds: 59 };
        }
        if (hours > 0) {
        return { ...prevTime, hours: hours - 1, minutes: 59, seconds: 59 };
        }
        return prevTime;
    });
    }, 1000);

    return () => clearInterval(timer);
  }, [isClient]);

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 text-sm">
        <Clock className="h-5 w-5"/>
        <span>{String(timeLeft.hours).padStart(2, '0')}h</span>
        <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>
        <span className="hidden sm:inline">{String(timeLeft.seconds).padStart(2, '0')}s</span>
    </div>
  );
}

function TopBar() {
    return (
        <div className="bg-primary text-white">
            <div className="container mx-auto px-4 h-10 flex items-center justify-between">
                <p className="text-sm font-medium">FREE DELIVERY FOR ALL ORDERS OF $50+</p>
                <CountdownTimer />
            </div>
        </div>
    )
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
            <Button variant="ghost" size="icon" asChild>
                <Link href="/cart" aria-label="Shopping Cart">
                    <div className="relative">
                    <ShoppingCart className="h-6 w-6 text-primary hover:text-secondary" />
                    {isCartReady && totalItems > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-white text-xs font-bold">
                        {totalItems}
                        </span>
                    )}
                </div>
                </Link>
            </Button>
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
        <div className="container flex h-20 items-center justify-between">
            <div className="flex items-center">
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
                <div className="hidden lg:flex">
                    <Logo />
                </div>
            </div>
            
            <div className="lg:hidden flex-1 flex justify-center">
                 <div className="lg:hidden"><Logo /></div>
            </div>

            <nav className="hidden lg:flex items-center justify-center gap-1 flex-1">
                {navItems}
            </nav>

            <div className="flex items-center justify-end">
                {rightSideItems}
            </div>
        </div>
    </header>
  );
}
