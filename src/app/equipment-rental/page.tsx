
import { EquipmentRentalHero } from '@/components/equipment-rental/EquipmentRentalHero';
import { EquipmentCategories } from '@/components/equipment-rental/EquipmentCategories';
import { HowItWorks } from '@/components/equipment-rental/HowItWorks';
import { EquipmentCTA } from '@/components/equipment-rental/EquipmentCTA';

export default function EquipmentRentalPage() {
  return (
    <div className="bg-background">
      <EquipmentRentalHero />
      <main>
        <EquipmentCategories />
        <HowItWorks />
        <EquipmentCTA />
      </main>
    </div>
  );
}
