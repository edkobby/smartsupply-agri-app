
import { PackagingHero } from '@/components/packaging/PackagingHero';
import { PackagingServices } from '@/components/packaging/PackagingServices';
import { WhyItMatters } from '@/components/packaging/WhyItMatters';
import { ProcessFlow } from '@/components/packaging/ProcessFlow';
import { InquiryForm } from '@/components/packaging/InquiryForm';
import { NewsletterSection } from '@/components/home/NewsletterSection';

export default function PackagingPage() {
  return (
    <div className="bg-background">
      <PackagingHero />
      <main>
        <PackagingServices />
        <WhyItMatters />
        <ProcessFlow />
        <InquiryForm />
      </main>
    </div>
  );
}
