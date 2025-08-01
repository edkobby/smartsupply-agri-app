

"use client";

import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

const Breadcrumbs = () => (
    <div className="text-sm text-muted-foreground bg-primary/5 py-4 mb-12">
        <div className="container mx-auto">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/cart" className="hover:text-primary">Cart</Link>
            <span className="mx-2">/</span>
            <span className="text-primary font-medium">Checkout</span>
        </div>
    </div>
);

const BillingDetailsForm = () => (
    <Card>
        <CardHeader>
            <CardTitle>Billing Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="company">Company Name (Optional)</Label>
                <Input id="company" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="address">Street Address *</Label>
                <Input id="address" placeholder="House number and street name" />
                <Input id="address2" placeholder="Apartment, suite, unit, etc. (optional)" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="city">Town / City *</Label>
                <Input id="city" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Input id="state" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="zip">ZIP Code *</Label>
                    <Input id="zip" />
                </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" type="tel" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email address *</Label>
                    <Input id="email" type="email" />
                </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ordernotes">Order notes (optional)</Label>
              <Textarea id="ordernotes" placeholder="Notes about your order, e.g. special notes for delivery." />
            </div>
        </CardContent>
    </Card>
);

const OrderSummary = () => {
    const { cart, totalPrice } = useCart();
    const shipping = 5.00;
    const total = totalPrice + shipping;

    return (
        <Card className="sticky top-24">
            <CardHeader>
                <CardTitle>Your Order</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {cart.map(item => (
                        <div key={item.id} className="flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <Image src={item.images[0]} alt={item.name} width={48} height={48} className="rounded-md" data-ai-hint={item.dataAiHint}/>
                                <div>
                                    <p className="font-semibold">{item.name} x {item.quantity}</p>
                                </div>
                            </div>
                            <p>₵{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <Separator className="my-6" />
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="font-semibold">₵{totalPrice.toFixed(2)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>Enter your address to view shipping options</span>
                    </div>
                </div>
                <Separator className="my-6" />
                <div className="flex justify-between font-bold text-xl">
                    <span>Total</span>
                    <span>₵{total.toFixed(2)}</span>
                </div>
                <div className="mt-6 bg-primary/5 p-4 rounded-md">
                    <RadioGroup defaultValue="bank">
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <RadioGroupItem value="bank" id="bank" />
                                <div className='grid gap-1.5'>
                                    <Label htmlFor="bank" className="font-semibold cursor-pointer">Direct bank transfer</Label>
                                    <p className="text-sm text-muted-foreground">Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <RadioGroupItem value="check" id="check" />
                                <Label htmlFor="check" className="font-semibold cursor-pointer">Check payments</Label>
                            </div>
                            <div className="flex items-center gap-3">
                                <RadioGroupItem value="cod" id="cod" />
                                <Label htmlFor="cod" className="font-semibold cursor-pointer">Cash on delivery</Label>
                            </div>
                        </div>
                    </RadioGroup>
                </div>
                <p className="text-xs text-muted-foreground mt-4">Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our <Link href="/privacy" className="font-medium text-primary hover:underline">privacy policy</Link>.</p>
                <div className="mt-6 space-y-4">
                    <div className="flex items-start space-x-3">
                        <Checkbox id="terms" />
                        <Label htmlFor="terms" className="text-sm font-normal">I have read and agree to the website <Link href="/terms" className="font-medium text-primary hover:underline">terms and conditions</Link> *</Label>
                    </div>
                    <Button size="lg" className="w-full" variant="accent">Place Order</Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default function CheckoutPage() {

    return (
        <div className="bg-background">
            <div className="text-center py-12 bg-primary/5">
                <h1 className="text-4xl font-bold text-primary">Checkout</h1>
            </div>
            <Breadcrumbs />
            <div className="container mx-auto px-4 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <BillingDetailsForm />
                    </div>
                    <div className="lg:col-span-1">
                        <OrderSummary />
                    </div>
                </div>
            </div>
        </div>
    );
}
