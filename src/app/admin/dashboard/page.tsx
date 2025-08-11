
import { StatCard } from "@/components/admin/StatCard";
import { SalesChart } from "./components/SalesChart";
import { OrdersByCategoryChart } from "./components/OrdersByCategoryChart";
import { RecentOrdersTable } from "./components/RecentOrdersTable";
import { FarmerRequestsTable } from "./components/FarmerRequestsTable";
import { 
    ShoppingCart,
    Banknote,
    Truck,
    UserPlus,
    Package,
} from "lucide-react";

export default function AdminDashboardPage() {
    return (
        <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                <StatCard 
                    title="Total Orders"
                    value="1,250"
                    percentage={2.5}
                    trend="up"
                    period="vs yesterday"
                    icon={ShoppingCart}
                />
                 <StatCard 
                    title="Revenue This Week"
                    value="₵8,420"
                    percentage={-1.2}
                    trend="down"
                    period="vs last week"
                    icon={Banknote}
                />
                 <StatCard 
                    title="Active Deliveries"
                    value="32"
                    percentage={10}
                    trend="up"
                    period="in the last hour"
                    icon={Truck}
                />
                 <StatCard 
                    title="New Farmers"
                    value="8"
                    percentage={0}
                    trend="up"
                    period="this month"
                    icon={UserPlus}
                />
                <StatCard 
                    title="Low Stock Products"
                    value="15"
                    percentage={5}
                    trend="down"
                    period="needs review"
                    icon={Package}
                />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <SalesChart />
                </div>
                 <div className="lg:col-span-1">
                    <OrdersByCategoryChart />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                     <RecentOrdersTable />
                </div>
                <div className="lg:col-span-1">
                    <FarmerRequestsTable />
                </div>
            </div>
        </div>
    )
}
