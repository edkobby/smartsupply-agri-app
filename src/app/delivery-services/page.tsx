
import { DeliveryHero } from '@/components/delivery-services/DeliveryHero';
import { HowItWorks } from '@/components/delivery-services/HowItWorks';
import { DeliveryFeatures } from '@/components/delivery-services/DeliveryFeatures';
import { CoverageMap } from '@/components/delivery-services/CoverageMap';
import { InquiryForm } from '@/components/delivery-services/InquiryForm';
import { LogisticsCTA } from '@/components/delivery-services/LogisticsCTA';

export default function DeliveryServicesPage() {
  return (
    <div className="bg-background">
      <DeliveryHero />
      <main>
        <HowItWorks />
        <DeliveryFeatures />
        <CoverageMap />
        <InquiryForm />
        <LogisticsCTA />
      </main>
    </div>
  );
}
