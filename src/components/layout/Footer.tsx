import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary/20">
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
                <Logo />
                <p className="text-base text-primary-foreground/80 max-w-xs">
                Connecting farmers and buyers for a sustainable agricultural future. Fresh produce, direct from farm to table.
                </p>
                 <div className="flex space-x-2">
                    <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-accent rounded-full">
                        <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5 text-white" /></Link>
                    </Button>
                     <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-accent rounded-full">
                        <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5 text-white" /></Link>
                    </Button>
                     <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-accent rounded-full">
                        <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5 text-white" /></Link>
                    </Button>
                     <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-accent rounded-full">
                        <Link href="#" aria-label="Github"><Github className="h-5 w-5 text-white" /></Link>
                    </Button>
                </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="font-semibold text-lg mb-4 text-white">Marketplace</h3>
                    <ul className="space-y-3 text-base">
                    <li><Link href="/products" className="text-primary-foreground/80 hover:text-accent">Browse Products</Link></li>
                    <li><Link href="/farms" className="text-primary-foreground/80 hover:text-accent">Local Farmers</Link></li>
                    <li><Link href="/categories" className="text-primary-foreground/80 hover:text-accent">Categories</Link></li>
                    <li><Link href="#" className="text-primary-foreground/80 hover:text-accent">Equipment Rental</Link></li>
                    </ul>
                </div>
                
                <div>
                    <h3 className="font-semibold text-lg mb-4 text-white">Support</h3>
                    <ul className="space-y-3 text-base">
                        <li><Link href="/contact" className="text-primary-foreground/80 hover:text-accent">Contact Us</Link></li>
                        <li><Link href="/faq" className="text-primary-foreground/80 hover:text-accent">Help Center</Link></li>
                        <li><Link href="#" className="text-primary-foreground/80 hover:text-accent">Delivery Info</Link></li>
                        <li><Link href="#" className="text-primary-foreground/80 hover:text-accent">Returns</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold text-lg mb-4 text-white">Connect</h3>
                     <ul className="space-y-3 text-base">
                        <li><Link href="/about" className="text-primary-foreground/80 hover:text-accent">About Us</Link></li>
                        <li><Link href="/blog" className="text-primary-foreground/80 hover:text-accent">Blog</Link></li>
                        <li><Link href="#" className="text-primary-foreground/80 hover:text-accent">Careers</Link></li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-wrap justify-between items-center text-sm text-primary-foreground/70 gap-4">
          <p>&copy; {new Date().getFullYear()} SmartSupply Agri. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-accent">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
