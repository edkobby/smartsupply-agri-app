
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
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
    <nav className={cn("flex flex-col gap-2", isMobile ? "p-4" : "p-2")}>
      {sidebarNavItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button
            variant={pathname === item.href ? 'secondary' : 'ghost'}
            className="w-full justify-start gap-3 h-11"
          >
            <item.icon className="h-5 w-5 text-primary/70" />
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
      <div className="lg:hidden p-4 border-b">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 bg-primary/5">
            <SheetHeader className="p-4 border-b bg-background">
                <SheetTitle className="sr-only">Dashboard Navigation</SheetTitle>
                <Link href="/">
                    <Logo />
                </Link>
            </SheetHeader>
            <SidebarNav isMobile={true} />
            <div className="absolute bottom-0 w-full p-2 border-t bg-background">
               <Button variant="ghost" className="w-full justify-start gap-3 text-base">
                <Settings className="h-5 w-5 text-primary/70" />
                <span>Settings</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-base">
                <LifeBuoy className="h-5 w-5 text-primary/70" />
                <span>Support</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-base font-semibold">
                <LogOut className="h-5 w-5 text-destructive" />
                <span>Logout</span>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-primary/5 border-r z-40 h-screen sticky top-0">
        <div className="p-4 border-b h-20 flex items-center bg-background">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        <div className="flex-grow py-4">
          <SidebarNav />
        </div>
        <div className="p-2 border-t bg-background">
            <Button variant="ghost" className="w-full justify-start gap-3 text-base">
                <Settings className="h-5 w-5 text-primary/70" />
                <span>Settings</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-base">
                <LifeBuoy className="h-5 w-5 text-primary/70" />
                <span>Support</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 h-11 text-base font-semibold">
                <LogOut className="h-5 w-5 text-destructive" />
                <span>Logout</span>
            </Button>
        </div>
      </aside>
    </>
  );
};
