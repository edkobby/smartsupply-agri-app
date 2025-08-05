
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const orders = [
  { order: "ORD001", date: "2023-11-23", total: "₵150.00", status: "Delivered" },
  { order: "ORD002", date: "2023-11-24", total: "₵75.50", status: "Processing" },
  { order: "ORD003", date: "2023-11-25", total: "₵220.00", status: "Delivered" },
];

export function RecentActivity() {
  const getStatusVariant = (status: string) => {
    switch(status) {
        case 'Delivered': return 'secondary';
        case 'Processing': return 'default';
        case 'Shipped': return 'outline';
        case 'Cancelled': return 'destructive';
        default: return 'default';
    }
  }

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
            A summary of your latest orders.
            </CardDescription>
        </div>
        <Button variant="ghost" asChild>
            <Link href="/dashboard/orders">View All <ArrowRight className="ml-2 h-4 w-4"/></Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.order} className="hover:bg-muted/50">
                <TableCell className="font-medium">{order.order}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(order.status) as any}>{order.status}</Badge>
                </TableCell>
                <TableCell className="text-right">{order.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
