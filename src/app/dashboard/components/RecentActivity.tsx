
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
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useCart } from "@/hooks/useCart";
import { ShoppingCart } from "lucide-react";

export const RecentActivity = () => {
  const { cart, isCartReady } = useCart();

  if (!isCartReady) {
    return <div className="bg-card p-6 rounded-xl border text-center">Loading activity...</div>
  }
  
  if (cart.length === 0) {
      return (
        <div className="bg-card p-10 rounded-xl border text-center text-muted-foreground">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-primary/20" />
            <h3 className="font-semibold text-lg text-primary">No Recent Activity</h3>
            <p>Your recent orders and cart items will appear here.</p>
            <Button asChild className="mt-4" variant="outline">
                <Link href="/products">Start Shopping</Link>
            </Button>
        </div>
      )
  }

  return (
    <div className="bg-card p-6 rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cart.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell>₵{(item.price * item.quantity).toFixed(2)}</TableCell>
              <TableCell>
                <Badge variant='secondary'>
                  In Cart
                </Badge>
              </TableCell>
              <TableCell>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/cart">View Cart</Link>
                  </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
