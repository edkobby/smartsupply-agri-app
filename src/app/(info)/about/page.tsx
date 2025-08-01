
"use client"

import { AboutHero } from "@/components/about/AboutHero";
import { InstagramSection } from "@/components/about/InstagramSection";
import { ProductQualitySection } from "@/components/about/ProductQualitySection";
import { StatsSection } from "@/components/about/StatsSection";
import { TeamHighlightSection } from "@/components/about/TeamHighlightSection";
import { TestimonialsSection } from "@/components/about/TestimonialsSection";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <TeamHighlightSection />
      <ProductQualitySection />
      <StatsSection />
      <TestimonialsSection />
      <InstagramSection />
    </>
  )
}
