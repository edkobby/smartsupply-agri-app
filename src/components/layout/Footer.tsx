
import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Facebook, Instagram, Phone } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-primary/95 text-gray-300 border-t border-white/10">
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
                <div className="bg-white/90 p-3 rounded-md inline-block">
                  <Logo />
                </div>
                <p className="text-base max-w-xs text-gray-400">
                Fresh from the farm, direct to your door. Your source for local, high-quality produce.
                </p>
                <div className="rounded-lg border border-white/10 p-4 bg-white/5">
                    <div className="flex items-center gap-3">
                        <Phone className="h-8 w-8 text-accent"/>
                        <div>
                            <p className="font-bold text-lg text-white">(123) 456-7890</p>
                            <p className="text-sm text-gray-400">Support Hotline</p>
                        </div>
                    </div>
                </div>
                 <div className="flex space-x-2">
                    <Button variant="outline" size="icon" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary rounded-full transition-transform hover:scale-110">
                        <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
                    </Button>
                     <Button variant="outline" size="icon" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary rounded-full transition-transform hover:scale-110">
                        <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
                    </Button>
                     <Button variant="outline" size="icon" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary rounded-full transition-transform hover:scale-110">
                        <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></Link>
                    </Button>
                     <Button variant="outline" size="icon" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary rounded-full transition-transform hover:scale-110">
                        <Link href="#" aria-label="Github"><Github className="h-5 w-5" /></Link>
                    </Button>
                </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="font-semibold text-lg mb-4 text-white">About Us</h3>
                    <ul className="space-y-3 text-base text-gray-400">
                        <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
                        <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
                        <li><Link href="/farms" className="hover:text-white">Our Farmers</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-lg mb-4 text-white">My Account</h3>
                    <ul className="space-y-3 text-base text-gray-400">
                        <li><Link href="/dashboard" className="hover:text-white">My Account</Link></li>
                        <li><Link href="/orders" className="hover:text-white">Order History</Link></li>
                        <li><Link href="/cart" className="hover:text-white">Shopping Cart</Link></li>
                        <li><Link href="/wishlist" className="hover:text-white">Wishlist</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-lg mb-4 text-white">Help Center</h3>
                    <ul className="space-y-3 text-base text-gray-400">
                        <li><Link href="/faq" className="hover:text-white">Help Center</Link></li>
                        <li><Link href="#" className="hover:text-white">Track Your Order</Link></li>
                        <li><Link href="#" className="hover:text-white">Shipping & Delivery</Link></li>
                        <li><Link href="#" className="hover:text-white">Returns</Link></li>
                    </ul>
                </div>
                 <div>
                    <h3 className="font-semibold text-lg mb-4 text-white">For Farmers</h3>
                     <ul className="space-y-3 text-base text-gray-400">
                        <li><Link href="#" className="hover:text-white">Become a Partner</Link></li>
                        <li><Link href="#" className="hover:text-white">Farmer Tools</Link></li>
                        <li><Link href="#" className="hover:text-white">Affiliate Program</Link></li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-wrap justify-between items-center text-sm text-gray-400 gap-4">
          <p>&copy; {new Date().getFullYear()} SmartSupply Agri. All Rights Reserved.</p>
          <div className="flex items-center gap-4 transition-opacity hover:opacity-80">
            <Image src="https://smartsupplyagridemo.netlify.app/assets/images/icons/payment-light.svg" alt="Payment methods" width={288} height={20} />
          </div>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
