
"use client"

import { Button } from "@/components/ui/button";
import Image from "next/image";

export const FarmTransportHero = () => {
    const scrollToForm = () => {
        const formSection = document.getElementById('transport-booking-form');
        if (formSection) {
            formSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <section className="relative h-[70vh] flex items-center justify-center text-white overflow-hidden">
            <div className="absolute inset-0 z-0">
                 <Image
                    src="https://images.unsplash.com/photo-1616431832405-3ea236a36650?q=80&w=2940&auto=format&fit=crop"
                    alt="Truck transporting produce on a rural road"
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint="truck rural road"
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[--primary] via-transparent to-transparent opacity-70 z-10"></div>
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <div className="relative z-20 text-center px-4 animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">From Soil to Shelf, We’ll Get It There.</h1>
                <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
                    SmartSupply transports your harvest safely, swiftly, and affordably.
                </p>
                <div className="mt-10">
                    <Button 
                        size="lg" 
                        variant="accent" 
                        onClick={scrollToForm}
                        className="transition-transform hover:scale-105"
                    >
                        Book Transport Now
                    </Button>
                </div>
            </div>
        </section>
    );
};
