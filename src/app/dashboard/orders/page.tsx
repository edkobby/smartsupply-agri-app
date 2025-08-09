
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

type OrderStatus = "All" | "Processing" | "Shipped" | "Delivered" | "Cancelled";

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    Processing: "secondary",
    Shipped: "default",
    Delivered: "secondary",
    Cancelled: "destructive",
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<OrderStatus>("All");

  const filteredOrders = orders.filter(order => 
      activeTab === 'All' || order.status === activeTab
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">My Orders</h1>
      
      <Card>
        <CardHeader className="px-7">
          <CardTitle>Order History</CardTitle>
          <CardDescription>
            Review your past and current orders.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as OrderStatus)}>
            <TabsList className="mb-4">
              <TabsTrigger value="All">All</TabsTrigger>
              <TabsTrigger value="Processing">Processing</TabsTrigger>
              <TabsTrigger value="Shipped">Shipped</TabsTrigger>
              <TabsTrigger value="Delivered">Delivered</TabsTrigger>
              <TabsTrigger value="Cancelled">Cancelled</TabsTrigger>
            </TabsList>
            <TabsContent value={activeTab}>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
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
                                      <Link href={`/dashboard/orders/${order.id}`}>
                                        <Eye className="mr-2 h-4 w-4"/>
                                        View Details
                                      </Link>
                                    </Button>
                                </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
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
