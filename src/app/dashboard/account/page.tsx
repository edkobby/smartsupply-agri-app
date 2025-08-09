
"use client";

import { WelcomeBanner } from '../components/WelcomeBanner';
import { DashboardStatCard } from '../components/DashboardStatCard';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { ShoppingCart, Heart, Package, User } from 'lucide-react';
import { RecentActivity } from '../components/RecentActivity';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist.tsx';


export default function AccountDashboardPage() {
    const { totalItems, isCartReady } = useCart();
    const { wishlistCount, isWishlistReady } = useWishlist();
    // This would eventually come from user data
    const userName = "Jessica";

    const stats = [
        {
            title: "Total Orders",
            value: "12",
            description: "2 orders pending",
            icon: Package,
            link: "/dashboard/orders",
            color: "bg-green-100/50",
            iconColor: "text-green-600"
        },
        {
            title: "Wishlist Items",
            value: isWishlistReady ? wishlistCount.toString() : "0",
            description: "View your saved items",
            icon: Heart,
            link: "/wishlist",
            color: "bg-red-100/50",
            iconColor: "text-red-600"
        },
        {
            title: "Cart Items",
            value: isCartReady ? totalItems.toString() : "0",
            description: "Proceed to checkout",
            icon: ShoppingCart,
            link: "/cart",
            color: "bg-orange-100/50",
            iconColor: "text-orange-600"
        },
         {
            title: "Profile Details",
            value: "75%",
            description: "Complete your profile",
            icon: User,
            link: "/dashboard/profile",
            color: "bg-blue-100/50",
            iconColor: "text-blue-600"
        }
    ];

    return (
        <div className="space-y-8">
            <WelcomeBanner name={userName} />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map(stat => (
                    <DashboardStatCard key={stat.title} {...stat} />
                ))}
            </div>
            
            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold text-primary mb-4">Recent Activity</h2>
                    <RecentActivity />
                </div>
                <div className="md:col-span-1">
                    <h2 className="text-2xl font-bold text-primary mb-4">Profile Status</h2>
                    <ProfileCompletionCard percentage={75} />
                </div>
            </div>

        </div>
    )
}
