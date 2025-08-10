
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Package, ShoppingCart, BarChart2 } from 'lucide-react';
import { StatCard } from "./components/StatCard";
import { RecentOrders } from "./components/RecentOrders";

export default function FarmerDashboardPage() {
    const farmerName = "Green Valley Organics";

    const stats = [
        {
            title: "Total Sales",
            value: "₵12,450.00",
            icon: DollarSign,
            description: "+20.1% from last month",
            color: "text-green-600"
        },
        {
            title: "New Orders",
            value: "+32",
            icon: ShoppingCart,
            description: "Awaiting fulfillment",
            color: "text-orange-600"
        },
        {
            title: "Active Listings",
            value: "45",
            icon: Package,
            description: "Products currently for sale",
            color: "text-blue-600"
        },
        {
            title: "Product Views",
            value: "2,105",
            icon: BarChart2,
            description: "In the last 7 days",
            color: "text-purple-600"
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-primary">Welcome, {farmerName}!</h1>
                <p className="text-muted-foreground">Here's what's happening with your farm today.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map(stat => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            <div>
                <h2 className="text-2xl font-bold text-primary mb-4">Recent Orders</h2>
                <RecentOrders />
            </div>
        </div>
    )
}
