
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const recentOrders = [
  { id: "#3210", date: "2023-10-22", total: "₵42.50", status: "Shipped" },
  { id: "#3209", date: "2023-10-21", total: "₵19.99", status: "Shipped" },
  { id: "#3204", date: "2023-10-18", total: "₵89.90", status: "Delivered" },
  { id: "#3203", date: "2023-10-15", total: "₵120.00", status: "Delivered" },
]

export const RecentActivity = () => {
  return (
    <div className="bg-card p-6 rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recentOrders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell>{order.total}</TableCell>
              <TableCell>
                <Badge variant={order.status === 'Shipped' ? 'secondary' : 'default'}>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard/orders">View</Link>
                  </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
