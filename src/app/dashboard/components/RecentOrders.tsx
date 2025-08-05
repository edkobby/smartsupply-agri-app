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

const orders = [
  { order: "ORD001", customer: "John Doe", date: "2023-11-23", total: "₵150.00", status: "Delivered", items: 3 },
  { order: "ORD002", customer: "Jane Smith", date: "2023-11-24", total: "₵75.50", status: "Processing", items: 2 },
  { order: "ORD003", customer: "Bob Johnson", date: "2023-11-25", total: "₵220.00", status: "Delivered", items: 5 },
  { order: "ORD004", customer: "Alice Williams", date: "2023-11-26", total: "₵45.99", status: "Shipped", items: 1 },
  { order: "ORD005", customer: "Chris Brown", date: "2023-11-27", total: "₵300.00", status: "Cancelled", items: 4 },
];

export function RecentOrders() {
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
    <Card>
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
        <CardDescription>
          A list of the most recent orders from your customers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.order}>
                <TableCell className="font-medium">{order.order}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>{order.items}</TableCell>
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