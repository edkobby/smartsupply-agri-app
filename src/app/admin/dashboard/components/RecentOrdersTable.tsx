
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
  } from "@/components/ui/avatar"
  import { Badge } from "@/components/ui/badge"
  import { Button } from "@/components/ui/button"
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
  import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const orders = [
    { id: 'SS-2024001', name: 'Olivia Martin', email: 'olivia.martin@email.com', avatar: 'https://i.pravatar.cc/150?u=olivia-martin', total: 42.99, status: 'Shipped' },
    { id: 'SS-2024002', name: 'Jackson Lee', email: 'jackson.lee@email.com', avatar: 'https://i.pravatar.cc/150?u=jackson-lee', total: 99.50, status: 'Processing' },
    { id: 'SS-2024003', name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', avatar: 'https://i.pravatar.cc/150?u=isabella-nguyen', total: 125.00, status: 'Shipped' },
    { id: 'SS-2024004', name: 'William Kim', email: 'will@email.com', avatar: 'https://i.pravatar.cc/150?u=william-kim', total: 25.80, status: 'Delivered' },
    { id: 'SS-2024005', name: 'Sophia Davis', email: 'sophia.davis@email.com', avatar: 'https://i.pravatar.cc/150?u=sophia-davis', total: 75.25, status: 'Cancelled' },
]
  
  export function RecentOrdersTable() {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>
                You have {orders.filter(o => o.status === 'Processing').length} pending orders.
                </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/admin/orders">
                View All
                <ArrowUpRight className="h-4 w-4" />
                </Link>
            </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map(order => (
                <TableRow key={order.id}>
                    <TableCell>
                        <div className="flex items-center gap-3">
                           <Avatar className="h-9 w-9">
                              <AvatarImage src={order.avatar} alt={order.name} data-ai-hint="person portrait" />
                              <AvatarFallback>{order.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-medium">{order.name}</div>
                                <div className="hidden text-sm text-muted-foreground md:inline">
                                {order.email}
                                </div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell>
                        <Badge 
                            variant={order.status === 'Cancelled' ? 'destructive' : 'default'}
                            className={cn(
                                'border-transparent',
                                order.status === 'Shipped' && 'bg-blue-500/20 text-blue-700 hover:bg-blue-500/30',
                                order.status === 'Processing' && 'bg-yellow-500/20 text-yellow-700 hover:bg-yellow-500/30',
                                order.status === 'Delivered' && 'bg-green-500/20 text-green-700 hover:bg-green-500/30',
                                order.status === 'Cancelled' && 'bg-red-500/20 text-red-700 hover:bg-red-500/30'
                            )}
                        >
                            {order.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">₵{order.total.toFixed(2)}</TableCell>
                    <TableCell className="text-center">
                        <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    )
  }
  
