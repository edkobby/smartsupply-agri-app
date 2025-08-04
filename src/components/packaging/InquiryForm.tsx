
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export const InquiryForm = () => (
    <section id="packaging-inquiry-form" className="py-16 sm:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto shadow-2xl border-2 border-primary/10">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold text-primary">Get a Packaging Quote</CardTitle>
                    <CardDescription className="text-lg">
                        Tell us about your needs and we'll get back to you with a custom plan.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Your Name</Label>
                                <Input id="name" placeholder="e.g., Ama Mensah" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel" placeholder="e.g., 024 123 4567" />
                            </div>
                        </div>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="productType">Type of Product</Label>
                                <Input id="productType" placeholder="e.g., Fresh Tomatoes, Dried Mangoes" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="volume">Estimated Volume</Label>
                                <Input id="volume" placeholder="e.g., 50kg, 200 boxes" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="packagingType">Preferred Packaging Type</Label>
                             <Select>
                                <SelectTrigger id="packagingType">
                                    <SelectValue placeholder="Select a packaging type..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="bags">Custom Produce Bags</SelectItem>
                                    <SelectItem value="boxes">Eco-Friendly Boxes</SelectItem>
                                    <SelectItem value="labels">Labels & Tags Only</SelectItem>
                                    <SelectItem value="full-branding">Full Branding & Packaging</SelectItem>
                                    <SelectItem value="not-sure">I'm not sure</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="needs-branding" />
                            <Label htmlFor="needs-branding">I also need branding and logo design services.</Label>
                        </div>
                        <div className="text-center pt-4">
                             <Button type="submit" size="lg" variant="accent" className="w-full md:w-1/2">Submit Packaging Request</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    </section>
);
