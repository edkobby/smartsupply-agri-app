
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
  Settings,
  LogOut,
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
  UserCog,
  Menu
} from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { useState } from 'react';
import { useSidebar } from '../../hooks/use-sidebar';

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


const SidebarNav = () => {
  const pathname = usePathname();
  const [openCollapsibles, setOpenCollapsibles] = useState<string[]>(['Management', 'Logistics', 'Financials', 'Support', 'Settings']);

  const toggleCollapsible = (label: string) => {
    setOpenCollapsibles(prev => 
        prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
  }

  const navLinkClasses = "w-full justify-start gap-3 h-10 text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent transition-colors duration-200 ease-in-out rounded-md";
  const activeLinkClasses = "bg-sidebar-accent text-sidebar-accent-foreground font-semibold";
  const collapsibleTriggerClasses = "w-full justify-start gap-3 h-11 text-base font-semibold text-sidebar-foreground hover:text-sidebar-accent-foreground";


  return (
    <ScrollArea className="h-full">
        <nav className={cn("flex flex-col gap-1 p-4")}>
        {sidebarNavItems.map((item) => (
            item.subItems ? (
                <Collapsible key={item.label} open={openCollapsibles.includes(item.label)} onOpenChange={() => toggleCollapsible(item.label)}>
                    <CollapsibleTrigger asChild>
                        <Button variant={'ghost'} className={cn(collapsibleTriggerClasses, "hover:bg-sidebar-accent/20 rounded-md")}>
                            <item.icon className="h-5 w-5" />
                            {item.label}
                            <ChevronDown className={cn("ml-auto h-4 w-4 transition-transform", openCollapsibles.includes(item.label) && 'rotate-180')}/>
                        </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-6 space-y-1 mt-1 border-l-2 border-sidebar-accent/20 ml-3">
                        {item.subItems.map(subItem => (
                            <Link key={subItem.href} href={subItem.href}>
                                <Button
                                    variant={'ghost'}
                                    className={cn(navLinkClasses, pathname === subItem.href && activeLinkClasses, "h-9")}
                                >
                                    <subItem.icon className="h-4 w-4" />
                                    <span className="text-sm font-medium">{subItem.label}</span>
                                </Button>
                            </Link>
                        ))}
                    </CollapsibleContent>
                </Collapsible>
            ) : (
                <Link key={item.href} href={item.href}>
                <Button
                    variant={'ghost'}
                    className={cn(navLinkClasses, pathname === item.href && activeLinkClasses, "h-11 text-base font-semibold")}
                >
                    <item.icon className="h-5 w-5" />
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
    const { isSidebarOpen, setSidebarOpen } = useSidebar();

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b border-sidebar-border h-16 flex items-center">
                <Link href="/admin/dashboard">
                    <Logo className="[&>span]:text-white" />
                </Link>
            </div>
            <div className="flex-grow">
                <SidebarNav />
            </div>
            <div className="p-2 border-t border-sidebar-border">
                <Button variant="ghost" className="w-full justify-start gap-3 h-11 text-base font-semibold text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent rounded-md">
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                </Button>
            </div>
        </div>
    );
    
    return (
        <>
            <aside className="hidden lg:flex flex-col w-72 bg-gradient-to-b from-sidebar-start to-sidebar-end text-sidebar-foreground border-r border-sidebar-border h-screen sticky top-0 shadow-lg">
              <SidebarContent />
            </aside>
            
            <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
                <SheetContent side="left" className="p-0 w-72 bg-gradient-to-b from-sidebar-start to-sidebar-end text-sidebar-foreground lg:hidden">
                    <SheetHeader className="p-4 border-b border-sidebar-border h-16 flex flex-row items-center">
                        <Link href="/admin/dashboard">
                            <Logo className="[&>span]:text-white" />
                        </Link>
                        <SheetTitle className="sr-only">Admin Navigation Menu</SheetTitle>
                    </SheetHeader>
                    <div className="flex-grow">
                        <SidebarNav />
                    </div>
                    <div className="p-2 border-t border-sidebar-border">
                        <Button variant="ghost" className="w-full justify-start gap-3 h-11 text-base font-semibold text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent rounded-md">
                            <LogOut className="h-5 w-5" />
                            <span>Logout</span>
                        </Button>
                    </div>
                </SheetContent>
            </Sheet>
        </>
    );
};
