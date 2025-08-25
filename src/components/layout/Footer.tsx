
import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Facebook, Instagram, Phone } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-primary/5 text-foreground/80">
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
                <div className="bg-white p-3 rounded-md inline-block shadow-sm">
                  <Logo />
                </div>
                <p className="text-base max-w-xs text-muted-foreground">
                Fresh from the farm, direct to your door. Your source for local, high-quality produce.
                </p>
                <div className="rounded-lg border border-primary/10 p-4 bg-white">
                    <div className="flex items-center gap-3">
                        <Phone className="h-8 w-8 text-accent"/>
                        <div>
                            <p className="font-bold text-lg text-primary">(123) 456-7890</p>
                            <p className="text-sm text-muted-foreground">Support Hotline</p>
                        </div>
                    </div>
                </div>
                 <div className="flex space-x-2">
                    <Button variant="outline" size="icon" className="bg-white/10 border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full transition-transform hover:scale-110">
                        <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
                    </Button>
                     <Button variant="outline" size="icon" className="bg-white/10 border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full transition-transform hover:scale-110">
                        <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
                    </Button>
                     <Button variant="outline" size="icon" className="bg-white/10 border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full transition-transform hover:scale-110">
                        <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></Link>
                    </Button>
                     <Button variant="outline" size="icon" className="bg-white/10 border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full transition-transform hover:scale-110">
                        <Link href="#" aria-label="Github"><Github className="h-5 w-5" /></Link>
                    </Button>
                </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="font-semibold text-lg mb-4 text-primary">About Us</h3>
                    <ul className="space-y-3 text-base text-muted-foreground">
                        <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
                        <li><Link href="/blog" className="hover:text-primary">Blog</Link></li>
                        <li><Link href="/farmers" className="hover:text-primary">Our Farmers</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-lg mb-4 text-primary">My Account</h3>
                    <ul className="space-y-3 text-base text-muted-foreground">
                        <li><Link href="/dashboard/account" className="hover:text-primary">My Account</Link></li>
                        <li><Link href="/dashboard/orders" className="hover:text-primary">Order History</Link></li>
                        <li><Link href="/cart" className="hover:text-primary">Shopping Cart</Link></li>
                        <li><Link href="/wishlist" className="hover:text-primary">Wishlist</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-lg mb-4 text-primary">Help Center</h3>
                    <ul className="space-y-3 text-base text-muted-foreground">
                        <li><Link href="/faq" className="hover:text-primary">Help Center</Link></li>
                        <li><Link href="#" className="hover:text-primary">Track Your Order</Link></li>
                        <li><Link href="/delivery-services" className="hover:text-primary">Shipping & Delivery</Link></li>
                        <li><Link href="#" className="hover:text-primary">Returns</Link></li>
                    </ul>
                </div>
                 <div>
                    <h3 className="font-semibold text-lg mb-4 text-primary">For Farmers</h3>
                     <ul className="space-y-3 text-base text-muted-foreground">
                        <li><Link href="/services" className="hover:text-primary">Become a Partner</Link></li>
                        <li><Link href="/services" className="hover:text-primary">Farmer Tools</Link></li>
                        <li><Link href="/about" className="hover:text-primary">Affiliate Program</Link></li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
      <div className="border-t border-primary/10">
        <div className="container py-6 flex flex-wrap justify-between items-center text-sm text-muted-foreground gap-4">
          <p>&copy; {new Date().getFullYear()} SmartSupply Agri. All Rights Reserved.</p>
          <div className="flex items-center gap-4 transition-opacity hover:opacity-80">
            <Image src="https://smartsupplyagridemo.netlify.app/assets/images/payment-methods.png" alt="Payment methods" width={288} height={20} data-ai-hint="payment methods"/>
          </div>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
