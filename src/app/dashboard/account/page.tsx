
import { WelcomeBanner } from '../components/WelcomeBanner';
import { DashboardStatCard } from '../components/DashboardStatCard';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { ShoppingCart, Heart, Package, User } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function AccountPage() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <WelcomeBanner name="John" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DashboardStatCard 
          title="Recent Orders" 
          value="5" 
          description="2 pending" 
          icon={Package} 
          link="/dashboard/orders"
          color="bg-sky-100"
          iconColor="text-sky-600"
        />
        <DashboardStatCard 
          title="Wishlist" 
          value="12" 
          description="2 items on sale" 
          icon={Heart} 
          link="/wishlist"
          color="bg-rose-100"
          iconColor="text-rose-600"
        />
        <DashboardStatCard 
          title="Cart Items" 
          value="3" 
          description="Ready for checkout" 
          icon={ShoppingCart} 
          link="/cart"
          color="bg-amber-100"
          iconColor="text-amber-600"
        />
      </div>
       <div className="grid gap-6 md:grid-cols-1">
           <ProfileCompletionCard percentage={75} />
       </div>

      <Separator />

      <div>
        <h2 className="text-2xl font-bold text-primary mb-4">My Recent Activity</h2>
        <p className="text-muted-foreground">Placeholder for recent order list or activity feed.</p>
      </div>
    </div>
  );
}
