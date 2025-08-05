import { StatsCards } from "./components/StatsCards";
import { SalesChart } from "./components/SalesChart";
import { RecentOrders } from "./components/RecentOrders";
import { RecentReviews } from "./components/RecentReviews";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's a summary of your store's performance.</p>
      </div>
      <StatsCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <div className="lg:col-span-1">
          <RecentReviews />
        </div>
      </div>
      <RecentOrders />
    </div>
  );
}