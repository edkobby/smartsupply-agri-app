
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

// Sample data
const orders = [
  {
    customer: "John Doe",
    email: "john@example.com",
    amount: "₵125.50",
    status: "Fulfilled"
  },
    {
    customer: "Jane Smith",
    email: "jane@example.com",
    amount: "₵45.00",
    status: "Pending"
  },
    {
    customer: "Sam Wilson",
    email: "sam@example.com",
    amount: "₵89.90",
    status: "Fulfilled"
  },
   {
    customer: "Alice Brown",
    email: "alice@example.com",
    amount: "₵210.00",
    status: "Pending"
  },
]

export const RecentOrders = () => {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>You have 4 new orders this week.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {orders.map((order) => (
                    <TableRow key={order.email}>
                    <TableCell>
                        <div className="font-medium">{order.customer}</div>
                        <div className="text-sm text-muted-foreground">{order.email}</div>
                    </TableCell>
                    <TableCell>{order.amount}</TableCell>
                    <TableCell>
                        <Badge variant={order.status === 'Fulfilled' ? 'secondary' : 'destructive'}>{order.status}</Badge>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            <div className="mt-4 text-center">
                 <Button asChild variant="outline" size="sm">
                    <Link href="/farmer-dashboard/orders">
                        View All Orders <ArrowUpRight className="h-4 w-4 ml-2"/>
                    </Link>
                </Button>
            </div>
        </CardContent>
    </Card>
  )
}
