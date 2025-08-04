
import { LogisticsHero } from '@/components/logistics/LogisticsHero';
import { WhatIsIncluded } from '@/components/logistics/WhatIsIncluded';
import { WhoIsThisFor } from '@/components/logistics/WhoIsThisFor';
import { Benefits } from '@/components/logistics/Benefits';
import { InquiryForm } from '@/components/logistics/InquiryForm';
import { FinalCTA } from '@/components/logistics/FinalCTA';

export default function LogisticsPage() {
  return (
    <div className="bg-background">
      <LogisticsHero />
      <main>
        <WhatIsIncluded />
        <WhoIsThisFor />
        <Benefits />
        <InquiryForm />
        <FinalCTA />
      </main>
    </div>
  );
}
