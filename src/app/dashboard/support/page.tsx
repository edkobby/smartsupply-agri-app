
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { LifeBuoy, BookOpen, Mail } from "lucide-react";
import Link from "next/link";

export default function SupportPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
        title: "Support Ticket Submitted",
        description: "Our team will get back to you within 24 hours."
    });
    (e.target as HTMLFormElement).reset();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-primary">Support Center</h1>
        <p className="text-muted-foreground">
          We're here to help. Find answers or get in touch with our team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:border-primary/50 hover:bg-primary/5 transition-all">
          <CardContent className="p-6">
            <Link href="/faq" className="flex flex-col items-center text-center">
              <BookOpen className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold text-primary">Browse FAQs</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Find quick answers to common questions.
              </p>
            </Link>
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 hover:bg-primary/5 transition-all">
          <CardContent className="p-6">
            <a href="mailto:support@smartsupply.agri" className="flex flex-col items-center text-center">
              <Mail className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold text-primary">Email Us</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Send us an email and we'll reply promptly.
              </p>
            </a>
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 hover:bg-primary/5 transition-all">
          <CardContent className="p-6">
             <a href="tel:+1234567890" className="flex flex-col items-center text-center">
              <LifeBuoy className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold text-primary">Call Us</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Speak directly with a support agent.
              </p>
            </a>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Submit a Support Ticket</CardTitle>
          <CardDescription>
            Can't find what you're looking for? Fill out the form below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input id="name" placeholder="John Doe" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Your Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="e.g., Issue with order #SS-2024002" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Please describe your issue in detail..."
                rows={6}
                required
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="accent">
                Submit Ticket
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
