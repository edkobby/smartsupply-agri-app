
"use client";

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import FarmerDashboard from './components/FarmerDashboard';

// This component acts as a router for the dashboard based on user role.
// In a real app, you'd get the user role from an auth context.
const USER_ROLE = "customer"; // "customer" or "farmer"

export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    if (USER_ROLE === 'customer') {
      router.replace('/dashboard/account');
    }
  }, [router]);
  
  if (USER_ROLE === 'farmer') {
      return <FarmerDashboard />;
  }

  // You can show a loading spinner here while redirecting
  return (
      <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-semibold">Loading your dashboard...</h1>
            <p className="text-muted-foreground">Please wait a moment.</p>
          </div>
      </div>
  );
}
