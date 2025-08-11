
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users,
  Tractor,
  Package,
  ShoppingCart,
  AreaChart,
  Settings,
  LogOut,
  Menu,
  ChevronDown,
  FileCheck2,
  Truck,
  Route,
  TriangleAlert,
  FileBarChart,
  Banknote,
  HandCoins,
  Ticket,
  Shield,
  UserCog
} from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { useState } from 'react';

const sidebarNavItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { 
    label: 'Management',
    icon: Settings,
    subItems: [
        { href: '/admin/customers', label: 'Customers', icon: Users },
        { href: '/admin/farmers', label: 'Farmers', icon: Tractor },
        { href: '/admin/products', label: 'Products', icon: Package },
        { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
        { href: '/admin/storefront-requests', label: 'Storefront Requests', icon: FileCheck2 },
    ]
  },
  { 
    label: 'Logistics',
    icon: Truck,
    subItems: [
        { href: '/admin/logistics/active-deliveries', label: 'Active Deliveries', icon: Truck },
        { href: '/admin/logistics/routes', label: 'Routes', icon: Route },
        { href: '/admin/logistics/delivery-issues', label: 'Delivery Issues', icon: TriangleAlert },
    ]
  },
    { 
    label: 'Financials',
    icon: Banknote,
    subItems: [
        { href: '/admin/financials/revenue-reports', label: 'Revenue Reports', icon: FileBarChart },
        { href: '/admin/financials/commission-reports', label: 'Commission Reports', icon: FileBarChart },
        { href: '/admin/financials/payouts', label: 'Payouts to Farmers', icon: HandCoins },
    ]
  },
  { 
    label: 'Support',
    icon: Ticket,
    subItems: [
        { href: '/admin/support/customer-tickets', label: 'Customer Tickets', icon: Ticket },
        { href: '/admin/support/farmer-tickets', label: 'Farmer Tickets', icon: Ticket },
    ]
  },
  { 
    label: 'Settings',
    icon: UserCog,
    subItems: [
        { href: '/admin/settings/roles', label: 'User Roles', icon: Shield },
        { href: '/admin/settings/permissions', label: 'Permissions', icon: UserCog },
    ]
  },
];


const SidebarNav = ({ isMobile = false }: { isMobile?: boolean }) => {
  const pathname = usePathname();
  const [openCollapsibles, setOpenCollapsibles] = useState<string[]>(['Management', 'Logistics', 'Financials', 'Support', 'Settings']);

  const toggleCollapsible = (label: string) => {
    setOpenCollapsibles(prev => 
        prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
  }

  return (
    <ScrollArea className="h-full">
        <nav className={cn("flex flex-col gap-1 p-4")}>
        {sidebarNavItems.map((item) => (
            item.subItems ? (
                <Collapsible key={item.label} open={openCollapsibles.includes(item.label)} onOpenChange={() => toggleCollapsible(item.label)}>
                    <CollapsibleTrigger asChild>
                        <Button
                            variant={'ghost'}
                            className="w-full justify-start gap-3 h-11 text-base font-semibold"
                        >
                            <item.icon className="h-5 w-5 text-primary/70" />
                            {item.label}
                            <ChevronDown className={cn("ml-auto h-4 w-4 transition-transform", openCollapsibles.includes(item.label) && 'rotate-180')}/>
                        </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-8 space-y-1 mt-1">
                        {item.subItems.map(subItem => (
                            <Link key={subItem.href} href={subItem.href}>
                                <Button
                                    variant={pathname === subItem.href ? 'secondary' : 'ghost'}
                                    className="w-full justify-start gap-3 h-10"
                                >
                                    <subItem.icon className="h-4 w-4 text-primary/70" />
                                    <span className="text-sm font-medium">{subItem.label}</span>
                                </Button>
                            </Link>
                        ))}
                    </CollapsibleContent>
                </Collapsible>
            ) : (
                <Link key={item.href} href={item.href}>
                <Button
                    variant={pathname === item.href ? 'secondary' : 'ghost'}
                    className="w-full justify-start gap-3 h-11"
                >
                    <item.icon className="h-5 w-5 text-primary/70" />
                    <span className="text-base font-semibold">{item.label}</span>
                </Button>
                </Link>
            )
        ))}
        </nav>
    </ScrollArea>
  );
};

export const AdminSidebar = () => {
  return (
    <>
      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden fixed top-4 left-4 z-50">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-72 bg-white">
            <SheetHeader className="p-4 border-b">
                <SheetTitle className="sr-only">Admin Navigation Menu</SheetTitle>
                <Link href="/admin/dashboard">
                    <Logo />
                </Link>
            </SheetHeader>
            <SidebarNav isMobile={true} />
            <div className="absolute bottom-0 w-full p-2 border-t bg-gray-50">
              <Button variant="ghost" className="w-full justify-start gap-3 h-11 text-base font-semibold text-destructive hover:text-destructive">
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </Button>
            </div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r h-screen sticky top-0">
        <div className="p-4 border-b h-16 flex items-center">
          <Link href="/admin/dashboard">
            <Logo />
          </Link>
        </div>
        <div className="flex-grow">
          <SidebarNav />
        </div>
        <div className="p-2 border-t bg-gray-50">
            <Button variant="ghost" className="w-full justify-start gap-3 h-11 text-base font-semibold text-destructive hover:text-destructive">
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
            </Button>
        </div>
      </aside>
    </>
  );
};
