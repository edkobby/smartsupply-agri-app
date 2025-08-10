
"use client";

import { DollarSign, Package, ShoppingCart, BarChart2 } from 'lucide-react';
import { WelcomeBanner } from '../dashboard/components/WelcomeBanner';
import { DashboardStatCard } from '../dashboard/components/DashboardStatCard';
import { RecentOrders } from "./components/RecentOrders";
import { SalesChart } from "./components/SalesChart";

export default function FarmerDashboardPage() {
    const farmerName = "Green Valley Organics";

    const stats = [
        {
            title: "Total Revenue",
            value: "₵12,450",
            description: "+20.1% from last month",
            icon: DollarSign,
            link: "/farmer-dashboard/analytics",
            color: "bg-green-100",
            iconColor: "text-green-600",
        },
        {
            title: "Pending Orders",
            value: "18",
            description: "Awaiting fulfillment",
            icon: ShoppingCart,
            link: "/farmer-dashboard/orders",
            color: "bg-orange-100",
            iconColor: "text-orange-600",
        },
        {
            title: "Active Products",
            value: "45",
            description: "Currently listed for sale",
            icon: Package,
            link: "/farmer-dashboard/products",
            color: "bg-blue-100",
            iconColor: "text-blue-600",
        },
         {
            title: "Product Views",
            value: "+2,105",
            description: "In the last 7 days",
            icon: BarChart2,
            link: "/farmer-dashboard/analytics",
            color: "bg-purple-100",
            iconColor: "text-purple-600",
        }
    ];

    return (
        <div className="space-y-8">
            <WelcomeBanner name={farmerName} />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map(stat => (
                    <DashboardStatCard key={stat.title} {...stat} />
                ))}
            </div>
            
            <div className="grid gap-8 md:grid-cols-5">
                <div className="md:col-span-3">
                    <RecentOrders />
                </div>
                <div className="md:col-span-2">
                   <SalesChart />
                </div>
            </div>

        </div>
    )
}
