
"use client";

import { useMemo } from 'react';
import { notFound, useParams } from 'next/navigation';
import { farms, products, testimonials } from '@/lib/data';
import type { Farm } from '@/lib/types';

import { FarmerHero } from '@/components/farmers/FarmerHero';
import { AboutFarmerSection } from '@/components/farmers/AboutFarmerSection';
import { FarmerProductsSection } from '@/components/farmers/FarmerProductsSection';
import { FarmerTestimonials } from '@/components/farmers/FarmerTestimonials';
import { NewsletterSection } from '@/components/home/NewsletterSection';


export default function FarmerStorefrontPage() {
    const params = useParams();
    const farmId = params.id as string;

    const farm = useMemo(() => farms.find((f) => f.id === farmId), [farmId]);

    if (!farm) {
        return notFound();
    }

    const farmProducts = products.filter(p => p.vendor === farm.name);
    const farmTestimonials = testimonials.slice(0, 3); // Placeholder

    return (
        <div className="bg-background">
            <FarmerHero farm={farm} />
            <AboutFarmerSection farm={farm} />
            <FarmerProductsSection products={farmProducts} farmName={farm.name} />
            <FarmerTestimonials testimonials={farmTestimonials} />
        </div>
    );
}
