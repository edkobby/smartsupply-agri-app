
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { ServicesCTA } from "@/components/services/ServicesCTA";

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <ServicesHero />
      <main>
        <ServicesGrid />
        <ServicesCTA />
      </main>
    </div>
  );
}
