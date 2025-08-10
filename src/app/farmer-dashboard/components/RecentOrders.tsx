
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

// Sample data
const orders = [
  {
    customer: {
        name: "John Doe",
        avatar: "https://i.pravatar.cc/150?u=john-doe"
    },
    product: "Organic Strawberries",
    amount: "₵125.50",
    status: "Fulfilled",
    date: "2024-07-28"
  },
  {
    customer: {
        name: "Jane Smith",
        avatar: "https://i.pravatar.cc/150?u=jane-smith"
    },
    product: "Heirloom Tomatoes (x5)",
    amount: "₵45.00",
    status: "Pending",
    date: "2024-07-28"
  },
  {
    customer: {
        name: "Sam Wilson",
        avatar: "https://i.pravatar.cc/150?u=sam-wilson"
    },
    product: "Farm Fresh Eggs (x3)",
    amount: "₵89.90",
    status: "Fulfilled",
    date: "2024-07-27"
  },
   {
    customer: {
        name: "Alice Brown",
        avatar: "https://i.pravatar.cc/150?u=alice-brown"
    },
    product: "Artisanal Sourdough Bread",
    amount: "₵21.00",
    status: "Pending",
    date: "2024-07-26"
  },
]

export const RecentOrders = () => {
  return (
    <Card className="h-full">
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>You have 4 new orders this week.</CardDescription>
            </div>
            <Button asChild variant="outline" size="sm">
                <Link href="/farmer-dashboard/orders">
                    View All <ArrowUpRight className="h-4 w-4 ml-2"/>
                </Link>
            </Button>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Product</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                {orders.map((order) => (
                    <TableRow key={order.customer.name}>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                 <Image src={order.customer.avatar} alt={order.customer.name} width={32} height={32} className="rounded-full" data-ai-hint="person portrait" />
                                <div className="font-medium">{order.customer.name}</div>
                            </div>
                        </TableCell>
                         <TableCell>
                            {order.product}
                        </TableCell>
                        <TableCell>
                            <Badge variant={order.status === 'Fulfilled' ? 'secondary' : 'destructive'} className="capitalize">{order.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-semibold">{order.amount}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  )
}
