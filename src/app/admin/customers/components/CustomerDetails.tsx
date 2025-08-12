
"use client";

import type { Customer, Order } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin, ShoppingCart, DollarSign, Calendar } from "lucide-react";
import { orders } from "@/lib/data"; // Using mock orders for now

// Mock orders for this specific customer
const customerOrders = orders.slice(0, 3).map((order, i) => ({
    ...order,
    id: `SS-202400${i+1}`,
    date: new Date(new Date().setDate(new Date().getDate() - (i * 5))).toISOString(),
    total: Math.random() * 100 + 20,
}));

interface CustomerDetailsProps {
    customer: Customer;
}

const StatCard = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | number }) => (
    <div className="flex items-center gap-4 rounded-lg bg-gray-100 p-4 dark:bg-gray-800">
        <div className="bg-primary/10 p-3 rounded-full">
            <Icon className="h-6 w-6 text-primary"/>
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-lg font-bold text-primary">{value}</p>
        </div>
    </div>
)

export function CustomerDetails({ customer }: CustomerDetailsProps) {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start gap-6">
                <Avatar className="h-24 w-24 border-4 border-primary/20">
                    <AvatarImage src={customer.avatar} alt={customer.name} data-ai-hint="person portrait"/>
                    <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-bold text-primary">{customer.name}</h2>
                        <Badge variant={customer.status === 'Active' ? 'secondary' : 'default'}>{customer.status}</Badge>
                    </div>
                    <p className="text-muted-foreground">{customer.email}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <StatCard icon={MapPin} label="Location" value={customer.location}/>
                <StatCard icon={ShoppingCart} label="Total Orders" value={customer.orders}/>
                <StatCard icon={DollarSign} label="Total Spent" value={`₵${customer.totalSpent.toFixed(2)}`}/>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Order History</CardTitle>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[250px]">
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
                                {customerOrders.map(order => (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-medium">{order.id}</TableCell>
                                        <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                                        <TableCell><Badge variant="outline">{order.status}</Badge></TableCell>
                                        <TableCell className="text-right">₵{order.total.toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    )
}
