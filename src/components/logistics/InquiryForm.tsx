
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export const InquiryForm = () => (
    <section id="logistics-inquiry-form" className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="bg-primary/5 p-4 sm:p-10 rounded-2xl">
                <Card className="max-w-4xl mx-auto shadow-2xl border-2 border-primary/10">
                    <CardHeader className="text-center">
                        <CardTitle className="text-3xl font-bold text-primary">Let SmartSupply Handle Your Logistics</CardTitle>
                        <CardDescription className="text-lg">
                            Fill out the form below to get a custom quote for our full-service logistics management.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="e.g., Adwoa Asante" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" type="tel" placeholder="e.g., 024 123 4567" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Farm Location / Region</Label>
                                <Input id="location" placeholder="e.g., Eastern Region" />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="produce-type">Type of Produce</Label>
                                    <Input id="produce-type" placeholder="e.g., Mangoes, Cashew, Yams" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="volume">Estimated Volume (per month)</Label>
                                    <Input id="volume" placeholder="e.g., 5 tons, 1000 crates" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="start-date">Preferred Start Date</Label>
                                <Input id="start-date" type="date" />
                            </div>
                            <div className="text-center pt-4">
                                <Button type="submit" size="lg" variant="accent" className="w-full md:w-2/3">Request Full Logistics Support</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    </section>
);
