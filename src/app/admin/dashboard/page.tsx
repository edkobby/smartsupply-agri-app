import { StatCard } from "@/components/admin/StatCard";
import { PerformanceChart } from "@/components/admin/PerformanceChart";
import { ConversionsChart } from "@/components/admin/ConversionsChart";
import { SessionByBrowser } from "@/components/admin/SessionByBrowser";
import { SessionsByCountry } from "@/components/admin/SessionsByCountry";
import { TopPages } from "@/components/admin/TopPages";
import { 
    Eye, 
    MousePointerClick, 
    Goal,
    UserPlus,
} from "lucide-react";

export default function AdminDashboardPage() {
    return (
        <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatCard 
                    title="Page View"
                    value="13,647"
                    percentage={2.3}
                    trend="up"
                    period="Last Month"
                    icon={Eye}
                />
                 <StatCard 
                    title="Clicks"
                    value="9,526"
                    percentage={8.1}
                    trend="up"
                    period="Last Month"
                    icon={MousePointerClick}
                />
                 <StatCard 
                    title="Conversions"
                    value="976"
                    percentage={-0.3}
                    trend="down"
                    period="Last Month"
                    icon={Goal}
                />
                 <StatCard 
                    title="New Users"
                    value="$123.6k"
                    percentage={-10.6}
                    trend="down"
                    period="Last Month"
                    icon={UserPlus}
                />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <ConversionsChart />
                </div>
                 <div className="lg:col-span-2">
                    <PerformanceChart />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                     <TopPages />
                </div>
                <div className="lg:col-span-1">
                    <SessionByBrowser />
                </div>
            </div>
        </div>
    )
}
