
"use client";

import { useParams, notFound, useRouter } from 'next/navigation';
import { orders, products } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, FileText, Package, Truck, Home } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    Processing: "secondary",
    Shipped: "default",
    Delivered: "secondary",
    Cancelled: "destructive",
};

const OrderTracker = ({ status }: { status: string }) => {
    const statuses = ['Processing', 'Shipped', 'Delivered'];
    const currentStatusIndex = statuses.indexOf(status);

    const icons = {
        Processing: FileText,
        Shipped: Truck,
        Delivered: Home,
    }

    if (currentStatusIndex === -1) return null;

    return (
        <div className="relative my-8">
            <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-200 -translate-y-1/2"></div>
            <div className="absolute left-0 top-1/2 w-full h-0.5 bg-primary transition-all duration-500 -translate-y-1/2" style={{ width: `${(currentStatusIndex / (statuses.length - 1)) * 100}%` }}></div>
            <div className="relative flex justify-between">
                {statuses.map((s, index) => {
                    const isActive = index <= currentStatusIndex;
                    const Icon = icons[s as keyof typeof icons] || Package;
                    return (
                        <div key={s} className="flex flex-col items-center text-center w-24">
                            <div className={`h-12 w-12 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${isActive ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300 text-gray-400'}`}>
                                <Icon className="h-6 w-6" />
                            </div>
                            <p className={`mt-2 font-semibold text-sm ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>{s}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default function OrderDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const orderId = params.id as string;
    const order = orders.find(o => o.id === orderId);

    if (!order) {
        notFound();
    }

    const billingAddress = {
        name: "Jessica",
        address: "123 Green Way, Farmville, AG 54321",
        email: "jessica@example.com",
        phone: "(123) 456-7890",
    };
     const shippingAddress = billingAddress;
     const subtotal = order.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
     const shipping = 5.00;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                     <Button variant="outline" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Orders
                    </Button>
                    <h1 className="text-3xl font-bold text-primary mt-4">Order Details</h1>
                    <p className="text-muted-foreground">Order #{order.id} &bull; Placed on {new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                 <Badge variant={statusColors[order.status] || 'default'} className="text-base px-4 py-2">{order.status}</Badge>
            </div>

            <Card>
                <CardContent className="p-6">
                    <OrderTracker status={order.status} />
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                     <Card>
                        <CardHeader>
                            <CardTitle>Order Items</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Product</TableHead>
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
                                                         <Image src={productInfo?.images[0] || ''} alt={item.name} width={64} height={64} className="rounded-md" data-ai-hint={productInfo?.dataAiHint || 'product image'}/>
                                                        <div>
                                                            <Link href={`/products/${item.productId}`} className="font-semibold hover:text-primary">{item.name}</Link>
                                                            <p className="text-sm text-muted-foreground">Qty: {item.quantity} x ₵{item.price.toFixed(2)}</p>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-right font-semibold">₵{(item.quantity * item.price).toFixed(2)}</TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="flex justify-between text-sm"><span>Subtotal</span><span>₵{subtotal.toFixed(2)}</span></div>
                             <div className="flex justify-between text-sm"><span>Shipping</span><span>₵{shipping.toFixed(2)}</span></div>
                             <div className="flex justify-between text-sm"><span>Tax</span><span>₵0.00</span></div>
                             <Separator />
                             <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₵{order.total.toFixed(2)}</span></div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Address</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            <p className="font-semibold text-primary">{shippingAddress.name}</p>
                            <p>{shippingAddress.address}</p>
                            <p>{shippingAddress.phone}</p>
                            <p>{shippingAddress.email}</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
