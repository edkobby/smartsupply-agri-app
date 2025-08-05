
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { Package, Heart, ShoppingCart, User } from "lucide-react";
import Link from "next/link";

export function AccountOverview() {
  const { totalItems } = useCart();
  const { wishlistCount } = useWishlist();

  // This would come from user data
  const recentOrdersCount = 2; 
  const profileCompleteness = 80;

  const cards = [
    { title: "Recent Orders", value: recentOrdersCount, icon: Package, href: "/dashboard/orders", description: "View your recent orders" },
    { title: "Wishlist", value: wishlistCount, icon: Heart, href: "/wishlist", description: "See your saved items"  },
    { title: "Current Cart", value: totalItems, icon: ShoppingCart, href: "/cart", description: "Proceed to checkout"  },
  ];

  return (
    <div className="space-y-8">
       <div>
            <h1 className="text-3xl font-bold text-primary">Hi John, welcome back!</h1>
            <p className="text-muted-foreground">Here's an overview of your account activity.</p>
       </div>
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
                <Card key={card.title} className="hover:bg-primary/5 transition-colors">
                    <Link href={card.href} className="block">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                            <card.icon className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{card.value}</div>
                            <p className="text-xs text-muted-foreground">{card.description}</p>
                        </CardContent>
                    </Link>
                </Card>
            ))}
        </div>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><User className="h-5 w-5 text-primary" /> Profile Completeness</CardTitle>
                <CardDescription>Complete your profile to enhance your experience.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <Progress value={profileCompleteness} className="flex-1" />
                    <span className="font-bold text-primary">{profileCompleteness}%</span>
                </div>
                 <Link href="/dashboard/profile" className="text-sm text-accent font-semibold mt-4 inline-block hover:underline">
                    Complete your profile →
                </Link>
            </CardContent>
        </Card>
    </div>
  );
}
