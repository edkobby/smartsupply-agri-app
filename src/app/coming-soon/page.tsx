
"use client";

import { useCountdown } from "@/hooks/use-countdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Facebook, Twitter, Instagram } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/shared/Logo";

const CountdownTimer = () => {
  const [days, hours, minutes, seconds] = useCountdown(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)); // 30 days from now

  const timeParts = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="flex justify-center gap-4 sm:gap-8 my-12">
      {timeParts.map((part) => (
        <div key={part.label} className="text-center bg-white/10 backdrop-blur-sm p-4 rounded-lg w-24 border border-white/20">
          <div className="text-4xl sm:text-5xl font-bold">{String(part.value).padStart(2, '0')}</div>
          <div className="text-sm uppercase tracking-widest">{part.label}</div>
        </div>
      ))}
    </div>
  );
};

export default function ComingSoonPage() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-primary text-white p-4 overflow-hidden">
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-20" 
            style={{backgroundImage: "url('https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1920&auto=format&fit=crop')"}}
            data-ai-hint="farm field"
        ></div>
        <div className="absolute inset-0 bg-primary/60"></div>

        <div className="relative z-10 text-center flex flex-col items-center">
            <Logo className="mb-8 invert" />
            
            <h1 className="text-4xl sm:text-6xl font-bold uppercase tracking-wider">Coming Soon</h1>
            <p className="mt-4 text-lg max-w-2xl text-white/80">
                We are working hard to bring you a new and exciting experience. Our website is under construction, but we'll be here soon. Subscribe to be notified.
            </p>

            <CountdownTimer />

            <form className="flex w-full max-w-md gap-2 my-8">
                <Input
                    type="email"
                    placeholder="Enter your email address"
                    className="bg-white/90 text-primary placeholder:text-muted-foreground h-12 rounded-md text-base px-4 flex-grow focus:shadow-lg focus:outline-accent border-none"
                    aria-label="Email for newsletter"
                />
                <Button type="submit" size="lg" variant="accent" className="rounded-md h-12 text-base font-semibold px-6 transition-transform hover:scale-105">
                    Notify Me
                </Button>
            </form>

            <div className="flex space-x-4">
                <Button variant="outline" size="icon" className="bg-transparent border-white/50 hover:bg-white/20 rounded-full" asChild>
                    <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
                </Button>
                <Button variant="outline" size="icon" className="bg-transparent border-white/50 hover:bg-white/20 rounded-full" asChild>
                    <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
                </Button>
                <Button variant="outline" size="icon" className="bg-transparent border-white/50 hover:bg-white/20 rounded-full" asChild>
                    <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></Link>
                </Button>
            </div>
             <Button variant="link" asChild className="mt-12 text-white/80 hover:text-white">
                <Link href="/">Go back to Homepage</Link>
            </Button>
        </div>
    </div>
  );
}
