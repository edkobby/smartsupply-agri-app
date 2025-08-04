
import { FarmTransportHero } from '@/components/farm-transport/FarmTransportHero';
import { WhatWeTransport } from '@/components/farm-transport/WhatWeTransport';
import { RouteTypes } from '@/components/farm-transport/RouteTypes';
import { WhyChooseUs } from '@/components/farm-transport/WhyChooseUs';
import { BookingForm } from '@/components/farm-transport/BookingForm';
import { LogisticsCTA } from '@/components/farm-transport/LogisticsCTA';

export default function FarmTransportPage() {
  return (
    <div className="bg-background">
      <FarmTransportHero />
      <main>
        <WhatWeTransport />
        <RouteTypes />
        <WhyChooseUs />
        <BookingForm />
        <LogisticsCTA />
      </main>
    </div>
  );
}
