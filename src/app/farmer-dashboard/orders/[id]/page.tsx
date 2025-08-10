
"use client";

import { useParams, notFound, useRouter } from 'next/navigation';
import { orders, products } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, User, Truck, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    Pending: "default",
    Fulfilled: "secondary",
    Cancelled: "destructive",
};

// Mock customer data for display
const customers: Record<string, {name: string, email: string, phone: string, address: string, avatar: string}> = {
    'SS-2024001': { name: 'Sarah L.', email: 'sarah.l@example.com', phone: '(123) 456-7890', address: '123 Meadow Lane, Greenwood, AG 54321', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop' },
    'SS-2024002': { name: 'Michael B.', email: 'michael.b@example.com', phone: '(123) 555-0199', address: '456 Oak Drive, Oakdale, AG 54322', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
    'SS-2024003': { name: 'Jessica P.', email: 'jessica.p@example.com', phone: '(123) 654-3210', address: '789 Pine Street, Maple Creek, AG 54323', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400&auto=format&fit=crop' },
    'SS-2024004': { name: 'David C.', email: 'david.c@example.com', phone: '(123) 987-6543', address: '101 River Road, Greenwood, AG 54321', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop' },
    'SS-2024005': { name: 'Emily R.', email: 'emily.r@example.com', phone: '(123) 111-2222', address: '222 Birch Ave, Oakdale, AG 54322', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop' }
};

const farmerOrders = orders.map(o => ({...o, status: o.status === 'Processing' ? 'Pending' : o.status === 'Delivered' ? 'Fulfilled' : o.status})).filter(o => o.status !== 'Shipped');


export default function FarmerOrderDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const orderId = params.id as string;
    const order = farmerOrders.find(o => o.id === orderId);

    if (!order) {
        notFound();
    }

    const customer = customers[order.id];
    const subtotal = order.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = 5.00;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                     <Button variant="outline" onClick={() => router.back()} className="mb-4">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Orders
                    </Button>
                    <h1 className="text-3xl font-bold text-primary">Order #{order.id}</h1>
                    <p className="text-muted-foreground">Placed on {new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                 <Badge variant={statusColors[order.status] || 'default'} className="text-base px-4 py-2">{order.status}</Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Order Items ({order.items.length})</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Product</TableHead>
                                        <TableHead>Quantity</TableHead>
                                        <TableHead className="text-right">Total</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {order.items.map(item => {
                                        const productInfo = products.find(p => p.id === item.productId);
                                        return (
                                            <TableRow key={item.productId}>
                                                <TableCell>
                                                    <div className="flex items-center gap-4">
                                                         <Image src={productInfo?.images[0] || ''} alt={item.name} width={64} height={64} className="rounded-md object-cover" data-ai-hint={productInfo?.dataAiHint || 'product image'}/>
                                                        <div>
                                                            <p className="font-semibold text-primary">{item.name}</p>
                                                            <p className="text-sm text-muted-foreground">₵{item.price.toFixed(2)}</p>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="font-medium">x {item.quantity}</TableCell>
                                                <TableCell className="text-right font-semibold">₵{(item.quantity * item.price).toFixed(2)}</TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                            <Separator className="my-4"/>
                            <div className="space-y-2 text-right">
                                <p className="text-sm">Subtotal: <span className="font-semibold">₵{subtotal.toFixed(2)}</span></p>
                                <p className="text-sm">Shipping: <span className="font-semibold">₵{shipping.toFixed(2)}</span></p>
                                <p className="text-lg font-bold">Total: <span className="text-primary">₵{order.total.toFixed(2)}</span></p>
                            </div>
                        </CardContent>
                    </Card>

                    {order.status === 'Pending' && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="flex gap-4">
                                <Button variant="accent"><CheckCircle className="mr-2 h-4 w-4" /> Mark as Fulfilled</Button>
                                <Button variant="destructive">Cancel Order</Button>
                            </CardContent>
                        </Card>
                    )}
                </div>
                <div className="lg:col-span-1 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Customer</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div className="flex items-center gap-4">
                                <Image src={customer.avatar} alt={customer.name} width={56} height={56} className="rounded-full" data-ai-hint="person portrait"/>
                                <div>
                                    <p className="font-bold text-lg text-primary">{customer.name}</p>
                                    <p className="text-sm text-muted-foreground">{customer.email}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Address</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            <p className="font-semibold text-primary">{customer.name}</p>
                            <p>{customer.address}</p>
                            <p>{customer.phone}</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
