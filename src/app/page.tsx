import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { DealsSection } from "@/components/home/DealsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { FeaturedBrandsSection } from "@/components/home/FeaturedBrandsSection";
import { CampaignsSection } from "@/components/home/CampaignsSection";
import { SuperCampaignsSection } from "@/components/home/SuperCampaignsSection";
import { FarmSuppliesSection } from "@/components/home/FarmSuppliesSection";

export default function Home() {
  return (
    <div className="animate-in fade-in duration-500 bg-background">
      <HeroSection />
      <div className="bg-white">
        <CategoriesSection />
        <CampaignsSection />
        <DealsSection />
      </div>
      <SuperCampaignsSection />
      <div className="bg-white">
        <FeaturedProductsSection />
        <FarmSuppliesSection />
        <TestimonialsSection />
        <FeaturedBrandsSection />
      </div>
      <NewsletterSection />
    </div>
  );
}
