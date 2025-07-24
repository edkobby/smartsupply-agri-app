import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { FeaturedFarmsSection } from "@/components/home/FeaturedFarmsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { FindNearYouSection } from "@/components/home/FindNearYouSection";

export default function Home() {
  return (
    <div className="animate-in fade-in duration-500">
      <HeroSection />
      <CategoriesSection />
      <FeaturedFarmsSection />
      <FeaturedProductsSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FindNearYouSection />
      <NewsletterSection />
    </div>
  );
}
