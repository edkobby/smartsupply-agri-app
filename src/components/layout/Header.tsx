"use client";

import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Menu, Search, ShoppingCart, Heart, User, ChevronDown } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { Input } from '../ui/input';
import React from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const pagesLinks = [
    { href: '/farms', label: 'Our Farms' },
    { href: '/faq', label: 'FAQ' },
    { href: '/blog', label: 'Blog' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/privacy', label: 'Privacy Policy' },
]

export function Header() {
  const { totalItems, isCartReady } = useCart();
  const { wishlistCount, isWishlistReady } = useWishlist();
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  const navItems = (
    <>
      {navLinks.map((link) => (
        <Button key={link.href} variant="ghost" asChild>
          <Link href={link.href} className="text-base font-semibold text-primary hover:text-secondary">{link.label}</Link>
        </Button>
      ))}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="text-base font-semibold text-primary hover:text-secondary">
            Pages <ChevronDown className="h-4 w-4 ml-1" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {pagesLinks.map((link) => (
            <DropdownMenuItem key={link.href} asChild>
              <Link href={link.href}>{link.label}</Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center">
        <div className="mr-auto hidden md:flex">
          <Logo />
        </div>
        
        <div className="flex items-center md:hidden mr-4">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <div className="p-4">
                      <Logo />
                    </div>
                    <nav className="mt-4 flex flex-col gap-2 p-4">
                        {navItems}
                    </nav>
                </SheetContent>
            </Sheet>
        </div>
        
        <div className="md:hidden flex-1 flex justify-center">
            <Logo />
        </div>

        <nav className="hidden items-center gap-2 md:flex mx-auto">
            {navItems}
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-2">
            <div className="relative flex items-center border rounded-full px-2">
                <Input placeholder="Search..." className="border-none focus-visible:ring-0 h-9 w-40"/>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Search className="h-5 w-5 text-primary" />
                </Button>
            </div>

          <div className="flex items-center gap-1">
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
                        <span className="sr-only">User Menu</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild><Link href="/login">Sign In</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/register">Sign Up</Link></DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild><Link href="/dashboard">Dashboard</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/orders">My Orders</Link></DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
