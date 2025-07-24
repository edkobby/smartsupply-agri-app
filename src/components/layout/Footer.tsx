import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-4">
                <Logo />
                <p className="text-sm text-muted-foreground max-w-xs">
                Fresh from the farm, direct to your door. The best of local agriculture, curated for you.
                </p>
                 <div className="flex space-x-4">
                    <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
                    <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                    <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
                    <Link href="#" aria-label="Github" className="text-muted-foreground hover:text-primary"><Github className="h-5 w-5" /></Link>
                </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="font-semibold mb-4 text-primary">Company</h3>
                    <ul className="space-y-2 text-sm">
                    <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                    <li><Link href="/farms" className="text-muted-foreground hover:text-primary">Our Farms</Link></li>
                    <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
                    <li><Link href="/blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-primary">Shopping</h3>
                    <ul className="space-y-2 text-sm">
                    <li><Link href="/products" className="text-muted-foreground hover:text-primary">All Products</Link></li>
                    <li><Link href="/categories" className="text-muted-foreground hover:text-primary">Categories</Link></li>
                     <li><Link href="/faq" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
                    <li><Link href="/shipping" className="text-muted-foreground hover:text-primary">Shipping & Returns</Link></li>
                    </ul>
                </div>
                
                <div>
                    <h3 className="font-semibold mb-4 text-primary">My Account</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/dashboard" className="text-muted-foreground hover:text-primary">Dashboard</Link></li>
                        <li><Link href="/cart" className="text-muted-foreground hover:text-primary">My Cart</Link></li>
                        <li><Link href="/wishlist" className="text-muted-foreground hover:text-primary">Wishlist</Link></li>
                        <li><Link href="/orders" className="text-muted-foreground hover:text-primary">Order History</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-primary">Newsletter</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                    Subscribe for the latest updates.
                    </p>
                    <form className="flex gap-2">
                    <Input type="email" placeholder="Your email" className="bg-background" />
                    <Button type="submit" variant="secondary" size="sm">Subscribe</Button>
                    </form>
                </div>
            </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 flex flex-wrap justify-between items-center text-sm text-muted-foreground gap-4">
          <p>&copy; {new Date().getFullYear()} SmartSupply Agri. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
