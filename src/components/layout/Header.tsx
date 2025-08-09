
"use client";

import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Menu, ShoppingCart, Heart, User, ChevronDown, Clock, X, Trash2, Minus, Plus, Carrot, Apple, Milk, Fish, Wheat, ToyBrick, Truck, Wrench, Building2, Leaf, Info, Rss, Phone, HelpCircle, AlertTriangle, Tractor } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist.tsx';
import React, { useState, useEffect } from 'react';
import { useCountdown } from '@/hooks/use-countdown';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';


const produceLinks = [
    { href: '/products', label: 'Browse All Produce', icon: Carrot, description: "See everything we have to offer." },
    { href: '/products?category=fruits', label: 'Fruits', icon: Apple, description: "The sweetest seasonal and exotic fruits." },
    { href: '/products?category=vegetables', label: 'Vegetables', icon: Carrot, description: "From leafy greens to root vegetables." },
    { href: '/products?category=dairy-eggs', label: 'Dairy & Eggs', icon: Milk, description: "Farm-fresh milk, cheese, and eggs." },
    { href: '/products?category=meat-seafood', label: 'Meat & Seafood', icon: Fish, description: "Sustainably sourced and always fresh." },
    { href: '/products?category=bakery', label: 'Bakery', icon: Wheat, description: "Freshly baked breads and pastries." },
    { href: '/products?category=pantry', label: 'Pantry', icon: ToyBrick, description: "Grains, sauces, and other essentials." },
    { href: '/products?category=organic', label: 'Organic Shop', icon: Leaf, description: "Certified organic produce and products." },
];

const serviceLinks = [
    { href: '/services', label: 'Services Overview', icon: Building2, description: "Learn about all our agri-services." },
    { href: '/equipment-rental', label: 'Equipment Rental', icon: Tractor, description: "Tools and machinery for your farm." },
    { href: '/delivery-services', label: 'Delivery Services', icon: Truck, description: "Logistics to get products to market." },
    { href: '/farm-transport', label: 'Farm Transport', icon: Truck, description: "Bulk transport from farm to market." },
    { href: '/packaging', label: 'Packaging Services', icon: Wrench, description: "Branding and packaging solutions." },
];

const pagesLinks = [
    { href: '/about', label: 'About Us', icon: Info, description: "Learn more about our mission and team." },
    { href: '/blog', label: 'Blog', icon: Rss, description: "Latest news, tips, and stories from our farms." },
    { href: '/contact', label: 'Contact', icon: Phone, description: "Get in touch with us for any inquiries." },
    { href: '/faq', label: 'FAQ', icon: HelpCircle, description: "Find answers to common questions." },
    { href: '/coming-soon', label: 'Coming Soon', icon: AlertTriangle, description: "See what's next for SmartSupply." },
]

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { icon: React.ElementType, description: string }
>(({ className, title, icon: Icon, description, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-2 leading-none no-underline outline-none transition-colors hover:bg-primary/10 focus:bg-primary/10 text-primary hover:text-primary focus:text-primary",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-accent" />
            <div className="text-base font-semibold leading-none">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground ml-7">
            {description}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"


function NavMenu() {
    return (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger className="text-base font-semibold text-primary hover:text-secondary px-3 bg-transparent hover:bg-primary/10 focus:bg-primary/10 data-[state=open]:bg-primary/10">
                        MARKETPLACE
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1 p-4 w-[480px]">
                            <div>
                                <h3 className="font-bold text-sm text-primary/80 px-3 mb-2 tracking-wider">FRESH PRODUCE</h3>
                                <ul className="flex flex-col gap-1">
                                    {produceLinks.map((link) => (
                                        <ListItem key={link.href} href={link.href} title={link.label} icon={link.icon} description={link.description} className='text-sm' />
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm text-primary/80 px-3 mb-2 tracking-wider">AGRI SERVICES</h3>
                                <ul className="flex flex-col gap-1">
                                    {serviceLinks.map((link) => (
                                        <ListItem key={link.href} href={link.href} title={link.label} icon={link.icon} description={link.description} className='text-sm' />
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    )
}

function PagesNavMenu() {
    return (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger className="text-base font-semibold text-primary hover:text-secondary px-3 bg-transparent hover:bg-primary/10 focus:bg-primary/10 data-[state=open]:bg-primary/10">
                PAGES
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[250px] gap-1 p-4">
                  {pagesLinks.map((link) => (
                    <ListItem
                      key={link.href}
                      href={link.href}
                      title={link.label}
                      icon={link.icon}
                      description={link.description}
                      className='text-sm w-full'
                    />
                  ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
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
                <p className="text-sm font-medium">FREE DELIVERY FOR ALL ORDERS OF ₵50+</p>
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
        <SheetTitle>Shopping Cart ({isCartReady ? totalItems : 0})</SheetTitle>
      </SheetHeader>
      
      {isCartReady && cart.length > 0 ? (
        <>
          <div className="p-4 space-y-4">
            <div className="text-center text-sm p-2 rounded-lg border border-destructive/50 bg-destructive/10 text-destructive">
              These products are limited, checkout within <CartDrawerCountdown />
            </div>
            {totalPrice < freeShippingThreshold && (
              <div>
                <p className="text-sm text-center mb-2">Buy <span className="font-bold text-primary">₵{(freeShippingThreshold - totalPrice).toFixed(2)}</span> more to enjoy FREE SHIPPING</p>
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
                    <Link href={`/products/${item.id}`} className="font-semibold hover:text-primary">{item.name}</Link>
                    <p className="text-sm text-muted-foreground">₵{item.price.toFixed(2)} x {item.quantity}</p>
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
                <span>₵{totalPrice.toFixed(2)}</span>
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
  const [isClient, setIsClient] = useState(false)
 
  useEffect(() => {
    setIsClient(true)
  }, [])

  const navItems = (
      <>
        <Button variant="ghost" asChild>
            <Link href="/" className="text-base font-semibold text-primary hover:text-secondary px-3">HOME</Link>
        </Button>
        <NavMenu />
        <PagesNavMenu />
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
            <DropdownMenuContent className="bg-white">
                <DropdownMenuItem>ENGLISH</DropdownMenuItem>
                <DropdownMenuItem>ESPAÑOL</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="sm" className="text-sm">GHS ₵ <ChevronDown className="h-4 w-4 ml-1" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white">
                <DropdownMenuItem>GHS ₵</DropdownMenuItem>
                <DropdownMenuItem>USD $</DropdownMenuItem>
                <DropdownMenuItem>EUR €</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex items-center gap-1 ml-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/wishlist" aria-label="Wishlist">
                <div className="relative">
                    <Heart className="h-6 w-6 text-primary hover:text-destructive" />
                    {isClient && isWishlistReady && wishlistCount > 0 && (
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
                        {isClient && isCartReady && totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-white text-xs font-bold">
                            {totalItems}
                            </span>
                        )}
                    </div>
                    </Button>
                </SheetTrigger>
                <CartDrawer />
            </Sheet>
             <Button variant="ghost" size="icon" asChild>
                <Link href="/dashboard/account" aria-label="My Account">
                    <User className="h-6 w-6 text-primary hover:text-secondary" />
                </Link>
            </Button>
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
                        <SheetHeader>
                           <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                        </SheetHeader>
                        <div className="p-4 border-b">
                            <Link href="/"><Logo /></Link>
                        </div>
                        <nav className="mt-4 flex flex-col gap-2 p-4">
                            {navItems}
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
            
            <div className="mr-6 hidden lg:flex">
                <Link href="/"><Logo /></Link>
            </div>

            <nav className="hidden lg:flex items-center justify-center gap-1 flex-1">
                {navItems}
            </nav>
            
            <div className="lg:hidden flex-1 flex justify-center">
                 <div className="lg:hidden"><Link href="/"><Logo /></Link></div>
            </div>

            <div className="flex items-center justify-end">
                {rightSideItems}
            </div>
        </div>
    </header>
  );
}
