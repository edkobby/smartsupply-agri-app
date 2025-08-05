
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Star,
  Settings,
  Menu,
  LogOut,
  ChevronDown
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingCart },
  { href: "/dashboard/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

const NavLink = ({ item }: { item: typeof navItems[0] }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  return (
    <Link href={item.href}>
      <Button
        variant={isActive ? "secondary" : "ghost"}
        className="w-full justify-start text-base"
        size="lg"
      >
        <item.icon className="mr-3 h-5 w-5" />
        {item.label}
      </Button>
    </Link>
  );
};

const UserMenu = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" className="w-full justify-start p-2 h-auto">
        <div className="flex items-center w-full">
            <Avatar className="h-10 w-10 mr-3">
              <AvatarImage src="https://i.pravatar.cc/150?u=sunshinefarms" alt="Sunshine Farms" data-ai-hint="person portrait" />
              <AvatarFallback>SF</AvatarFallback>
            </Avatar>
            <div className="text-left flex-1">
              <p className="font-semibold text-primary">Sunshine Farms</p>
              <p className="text-xs text-muted-foreground">sunshine@farm.com</p>
            </div>
            <ChevronDown className="h-4 w-4 text-muted-foreground ml-2" />
        </div>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-64" align="end" forceMount>
      <DropdownMenuLabel className="font-normal">
        <div className="flex flex-col space-y-1">
          <p className="text-sm font-medium leading-none">Sunshine Farms</p>
          <p className="text-xs leading-none text-muted-foreground">
            sunshine@farm.com
          </p>
        </div>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <Settings className="mr-2 h-4 w-4" />
        <span>Settings</span>
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <LogOut className="mr-2 h-4 w-4" />
        <span>Log out</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

export function Sidebar() {
  const content = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <Logo />
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </nav>
      <div className="p-4 border-t">
        <UserMenu />
      </div>
    </div>
  );

  return (
    <>
      <div className="lg:hidden p-4 border-b flex justify-between items-center bg-background sticky top-0 z-10">
        <Logo />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open navigation</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72">
            {content}
          </SheetContent>
        </Sheet>
      </div>
      <aside className="hidden lg:block w-72 border-r sticky top-0 h-screen">
        {content}
      </aside>
    </>
  );
}