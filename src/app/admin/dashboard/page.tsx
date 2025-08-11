
import { StatCard } from "@/components/admin/StatCard";
import { PerformanceChart } from "@/components/admin/PerformanceChart";
import { ConversionsChart } from "@/components/admin/ConversionsChart";
import { RecentOrdersTable } from "./components/RecentOrdersTable";
import { FarmerRequestsTable } from "./components/FarmerRequestsTable";
import { SessionByBrowser } from "@/components/admin/SessionByBrowser";
import { TopPages } from "@/components/admin/TopPages";
import { 
    ShoppingCart,
    Banknote,
    Truck,
    UserPlus,
    Package,
    Clock,
    RefreshCw,
    FileText,
    Hourglass
} from "lucide-react";

export default function AdminDashboardPage() {
    return (
        <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
                    title="Pending Orders"
                    value="45"
                    percentage={15}
                    trend="up"
                    period="needs action"
                    icon={Clock}
                />
                 <StatCard 
                    title="Refund Requests"
                    value="5"
                    percentage={-50}
                    trend="down"
                    period="vs last week"
                    icon={RefreshCw}
                />
                 <StatCard 
                    title="Farmer Applications"
                    value="12"
                    percentage={0}
                    trend="up"
                    period="in review"
                    icon={FileText}
                />
                <StatCard 
                    title="Logistics Delays"
                    value="3"
                    percentage={200}
                    trend="up"
                    period="needs review"
                    icon={Hourglass}
                />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <PerformanceChart />
                </div>
                 <div className="lg:col-span-1">
                    <ConversionsChart />
                </div>
            </div>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                     <RecentOrdersTable />
                </div>
                <div className="lg:col-span-1">
                     <SessionByBrowser />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                    <TopPages />
                </div>
                <div>
                    <FarmerRequestsTable />
                </div>
            </div>
        </div>
    )
}
