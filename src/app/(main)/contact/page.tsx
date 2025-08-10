
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Github } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="container mx-auto py-16 sm:py-24">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold">Contact Us</h1>
            <p className="mt-4 text-lg text-muted-foreground">
                We'd love to hear from you! Whether you have a question, feedback, or need assistance, feel free to reach out.
            </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-primary"/>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">Email</h3>
                        <p className="text-muted-foreground">General Inquiries: hello@smartsupply.agri</p>
                        <p className="text-muted-foreground">Support: support@smartsupply.agri</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-primary"/>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">Phone</h3>
                        <p className="text-muted-foreground">Customer Service: (123) 456-7890</p>
                        <p className="text-muted-foreground">Farmer Support: (123) 456-7891</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-primary"/>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">Office</h3>
                        <p className="text-muted-foreground">123 Green Way, Farmville, AG 54321</p>
                    </div>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
                        </Button>
                         <Button variant="outline" size="icon" asChild>
                            <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
                        </Button>
                         <Button variant="outline" size="icon" asChild>
                            <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></Link>
                        </Button>
                         <Button variant="outline" size="icon" asChild>
                            <Link href="#" aria-label="Github"><Github className="h-5 w-5" /></Link>
                        </Button>
                    </div>
                </div>
            </div>
            <div>
                <form id="contact-form" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input id="firstName" placeholder="John" />
                        </div>
                        <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input id="lastName" placeholder="Doe" />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="john.doe@example.com" />
                    </div>
                     <div>
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" placeholder="Question about an order" />
                    </div>
                    <div>
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" placeholder="Your message..." />
                    </div>
                    <Button type="submit" className="w-full" size="lg">Send Message</Button>
                </form>
            </div>
        </div>
    </div>
  )
}
