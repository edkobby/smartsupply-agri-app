
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export const InquiryForm = () => (
    <section id="delivery-inquiry-form" className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto shadow-2xl border-2 border-primary/10">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold text-primary">Schedule a Delivery</CardTitle>
                    <CardDescription className="text-lg">
                        Fill out the form below and our logistics team will get back to you shortly.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Your Name</Label>
                                <Input id="name" placeholder="e.g., John Doe" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel" placeholder="e.g., 024 123 4567" />
                            </div>
                        </div>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="pickup">Pickup Location</Label>
                                <Input id="pickup" placeholder="e.g., Sunshine Farms, Oakdale" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="dropoff">Drop-off Location</Label>
                                <Input id="dropoff" placeholder="e.g., Accra Central Market" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="productType">Type of Product</Label>
                            <Input id="productType" placeholder="e.g., Fresh Tomatoes, Bags of Maize" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="dateTime">Preferred Pickup Time/Date</Label>
                            <Input id="dateTime" type="datetime-local" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="notes">Additional Notes</Label>
                            <Textarea id="notes" placeholder="Any special instructions for our team?" />
                        </div>
                        <div className="text-center">
                             <Button type="submit" size="lg" variant="accent" className="w-full md:w-1/2">Request Delivery</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    </section>
);
