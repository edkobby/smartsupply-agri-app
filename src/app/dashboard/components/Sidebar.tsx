
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Package, 
  Heart, 
  MapPin, 
  User, 
  LogOut, 
  Menu,
  LifeBuoy,
  Settings
} from 'lucide-react';

const sidebarNavItems = [
  { href: '/dashboard/account', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/orders', label: 'My Orders', icon: Package },
  { href: '/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/dashboard/addresses', label: 'My Addresses', icon: MapPin },
  { href: '/dashboard/profile', label: 'Edit Profile', icon: User },
];

const SidebarNav = ({ isMobile = false }: { isMobile?: boolean }) => {
  const pathname = usePathname();

  return (
    <nav className={cn("flex flex-col gap-2", isMobile ? "p-4" : "p-4")}>
      {sidebarNavItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button
            variant={pathname === item.href ? 'secondary' : 'ghost'}
            className="w-full justify-start gap-3 h-12"
          >
            <item.icon className={cn("h-5 w-5", pathname === item.href ? "text-secondary-foreground" : "text-primary/70")} />
            <span className="text-base font-semibold">{item.label}</span>
          </Button>
        </Link>
      ))}
    </nav>
  );
};

export const Sidebar = () => {
  return (
    <>
      {/* Mobile Sidebar */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-primary/5">
            <div className="p-4 border-b h-20 flex items-center">
              <Logo />
            </div>
            <SidebarNav isMobile={true} />
            <div className="absolute bottom-0 w-full p-4 border-t">
              <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-base font-semibold text-destructive hover:text-destructive hover:bg-destructive/10">
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 fixed top-0 left-0 h-screen bg-primary/5 border-r z-40">
        <div className="p-4 border-b h-20 flex items-center">
          <Logo />
        </div>
        <div className="flex-grow">
          <SidebarNav />
        </div>
        <div className="p-4 border-t space-y-2">
            <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-base font-semibold text-muted-foreground hover:text-primary">
                <LifeBuoy className="h-5 w-5" />
                <span>Support</span>
            </Button>
             <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-base font-semibold text-muted-foreground hover:text-primary">
                <Settings className="h-5 w-5" />
                <span>Settings</span>
            </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-base font-semibold text-destructive hover:text-destructive hover:bg-destructive/10">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>
    </>
  );
};
