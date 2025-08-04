
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export const BookingForm = () => (
    <section id="transport-booking-form" className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto shadow-2xl border-2 border-primary/10">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold text-primary">Let's Move Your Harvest</CardTitle>
                    <CardDescription className="text-lg">
                        Fill out the form below and our logistics team will contact you to confirm your transport request.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" placeholder="e.g., Kofi Annan" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel" placeholder="e.g., 024 123 4567" />
                            </div>
                        </div>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="pickup">Pickup Location</Label>
                                <Input id="pickup" placeholder="e.g., Green Valley Organics, Greenwood" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="destination">Destination</Label>
                                <Input id="destination" placeholder="e.g., Accra Central Market" />
                            </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                             <div className="space-y-2">
                                <Label htmlFor="goods-type">Type of Goods</Label>
                                <Input id="goods-type" placeholder="e.g., Fresh Tomatoes, 50kg bags of Maize" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="date">Preferred Pickup Date</Label>
                                <Input id="date" type="date" />
                            </div>
                        </div>
                        <div className="text-center pt-4">
                             <Button type="submit" size="lg" variant="accent" className="w-full md:w-1/2">Confirm Transport Request</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    </section>
);
