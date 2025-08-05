
"use client";

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// This component acts as a router for the dashboard based on user role.
// In a real app, you'd get the user role from an auth context.
const USER_ROLE = "customer"; // "customer" or "farmer"

export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    if (USER_ROLE === 'customer') {
      router.replace('/dashboard/account');
    } else {
      // The farmer dashboard is the default at /dashboard
      // so we can render that directly if we wanted, or have a specific farmer route.
      // For now, we assume /dashboard is the farmer view and /dashboard/account is customer.
      // To show the farmer dashboard, we can create a page at /dashboard/farmer-overview
      // or simply have the content of the farmer dashboard in this file.
      // The current implementation has farmer dashboard content at /dashboard/page.tsx,
      // which we will rename to farmer-dashboard-content.tsx or something similar
      // to avoid this redirect logic file. For now, let's keep it simple.
      // This is a placeholder for farmer dashboard content.
    }
  }, [router]);
  
  if (USER_ROLE === 'farmer') {
      const FarmerDashboard = require('./components/FarmerDashboard').default;
      return <FarmerDashboard />;
  }

  // You can show a loading spinner here while redirecting
  return <div>Loading dashboard...</div>;
}
