
"use client"

import { Button } from "@/components/ui/button";
import Image from "next/image";

export const LogisticsHero = () => {
    const scrollToForm = () => {
        const formSection = document.getElementById('logistics-inquiry-form');
        if (formSection) {
            formSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <section className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden">
            <div className="absolute inset-0 z-0">
                 <Image
                    src="https://images.unsplash.com/photo-1578575437130-5278e69142ae?q=80&w=2940&auto=format&fit=crop"
                    alt="Logistics team coordinating"
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint="team loading goods"
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[--primary] via-transparent to-transparent opacity-70 z-10"></div>
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <div className="relative z-20 text-center px-4 animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">End-to-End Logistics, Handled by SmartSupply</h1>
                <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
                    You focus on farming. We’ll handle the rest.
                </p>
                <div className="mt-10">
                    <Button 
                        size="lg" 
                        variant="accent" 
                        onClick={scrollToForm}
                        className="transition-transform hover:scale-105"
                    >
                        Request Logistics Support
                    </Button>
                </div>
            </div>
        </section>
    );
};
