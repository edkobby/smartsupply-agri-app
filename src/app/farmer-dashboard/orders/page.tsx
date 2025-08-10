
"use client";

import { useState } from "react";
import { orders } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

type OrderStatus = "All" | "Pending" | "Fulfilled" | "Cancelled";

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    Pending: "default",
    Fulfilled: "secondary",
    Cancelled: "destructive",
};

// Mock customer data for display
const customers: Record<string, {name: string, avatar: string}> = {
    'SS-2024001': { name: 'Sarah L.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop' },
    'SS-2024002': { name: 'Michael B.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
    'SS-2024003': { name: 'Jessica P.', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400&auto=format&fit=crop' },
    'SS-2024004': { name: 'David C.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop' },
    'SS-2024005': { name: 'Emily R.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop' }
};
const farmerOrders = orders.map(o => ({...o, status: o.status === 'Processing' ? 'Pending' : o.status === 'Delivered' ? 'Fulfilled' : o.status})).filter(o => o.status !== 'Shipped');


export default function FarmerOrdersPage() {
  const [activeTab, setActiveTab] = useState<OrderStatus>("All");

  const filteredOrders = farmerOrders.filter(order => 
      activeTab === 'All' || order.status === activeTab
  );

  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold text-primary">Orders</h1>
            <p className="text-muted-foreground">View and manage incoming customer orders.</p>
        </div>
      
      <Card>
        <CardContent className="pt-6">
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as OrderStatus)}>
            <TabsList className="mb-4">
              <TabsTrigger value="All">All ({farmerOrders.length})</TabsTrigger>
              <TabsTrigger value="Pending">Pending ({farmerOrders.filter(o => o.status === 'Pending').length})</TabsTrigger>
              <TabsTrigger value="Fulfilled">Fulfilled ({farmerOrders.filter(o => o.status === 'Fulfilled').length})</TabsTrigger>
              <TabsTrigger value="Cancelled">Cancelled ({farmerOrders.filter(o => o.status === 'Cancelled').length})</TabsTrigger>
            </TabsList>
            <TabsContent value={activeTab}>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Total</TableHead>
                            <TableHead className="text-center">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <TableRow key={order.id}>
                                <TableCell className="font-medium">#{order.id}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Image src={customers[order.id]?.avatar || ''} alt={customers[order.id]?.name} width={32} height={32} className="rounded-full" data-ai-hint="person portrait"/>
                                        <span className="font-medium">{customers[order.id]?.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {new Date(order.date).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                    <Badge variant={statusColors[order.status] || 'default'}>
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">₵{order.total.toFixed(2)}</TableCell>
                                <TableCell className="text-center">
                                    <Button variant="outline" size="sm" asChild>
                                      <Link href={`/farmer-dashboard/orders/${order.id}`}>
                                        <Eye className="mr-2 h-4 w-4"/>
                                        View Order
                                      </Link>
                                    </Button>
                                </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                No orders found for this status.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
