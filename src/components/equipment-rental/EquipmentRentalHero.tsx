
"use client"

import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export const EquipmentRentalHero = () => {
    const [isClient, setIsClient] = React.useState(false);

    React.useEffect(() => {
        setIsClient(true);
    }, []);

    const scrollToCategories = () => {
        if (typeof window !== 'undefined') {
            const categoriesGrid = document.getElementById('equipment-categories');
            if (categoriesGrid) {
                categoriesGrid.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    return (
        <section className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
            >
                {/* You can replace this with your own video file */}
                <source src="https://assets.mixkit.co/videos/preview/mixkit-a-tractor-plowing-a-field-444-large.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[--primary] via-transparent to-transparent opacity-70 z-10"></div>
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <div className="relative z-20 text-center px-4 animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">Affordable Equipment Rentals, Delivered to Your Farm</h1>
                <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
                    Get access to premium farming tools — no ownership required.
                </p>
                <div className="mt-10">
                    <Button 
                        size="lg" 
                        variant="accent" 
                        onClick={scrollToCategories}
                        className="transition-transform hover:scale-105"
                    >
                        Request Equipment
                    </Button>
                </div>
            </div>
             {isClient && (
                <div 
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 cursor-pointer animate-bounce"
                    onClick={scrollToCategories}
                >
                    <ArrowDown className="h-8 w-8 text-white/80" />
                </div>
             )}
        </section>
    );
};
