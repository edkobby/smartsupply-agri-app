import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const campaigns = [
  {
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=600&auto=format&fit=crop",
    title: "Fresh Vegetables",
    subtitle: "UPTO 35% OFF",
    link: "/products?category=vegetables",
    bgColor: "bg-green-100",
    buttonColor: "bg-primary hover:bg-secondary",
    dataAiHint: "fresh vegetables"
  },
  {
    image: "https://images.unsplash.com/photo-1619566636858-58a745811d21?q=80&w=600&auto=format&fit=crop",
    title: "Fresh Fruits",
    subtitle: "UPTO 25% OFF",
    link: "/products?category=fruits",
    bgColor: "bg-red-100",
    buttonColor: "bg-red-500 hover:bg-red-600",
    dataAiHint: "fresh fruits"
  },
  {
    image: "https://images.unsplash.com/photo-1628088062854-37a1e856373b?q=80&w=600&auto=format&fit=crop",
    title: "Farm Dairy",
    subtitle: "UPTO 45% OFF",
    link: "/products?category=dairy-eggs",
    bgColor: "bg-blue-100",
    buttonColor: "bg-blue-500 hover:bg-blue-600",
    dataAiHint: "dairy products"
  },
  {
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop",
    title: "Organic Food",
    subtitle: "UPTO 55% OFF",
    link: "/products?category=organic",
    bgColor: "bg-orange-100",
    buttonColor: "bg-orange-500 hover:bg-orange-600",
    dataAiHint: "organic food"
  },
];

export function CampaignsSection() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {campaigns.map((campaign, index) => (
            <div key={index} className={`relative rounded-lg overflow-hidden p-6 flex items-center ${campaign.bgColor} transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
              <div className="relative z-10">
                <p className="font-semibold text-lg text-primary">{campaign.subtitle}</p>
                <h3 className="text-2xl font-bold text-primary mt-1 mb-3">{campaign.title}</h3>
                <Button asChild className={`${campaign.buttonColor} text-white transition-transform hover:scale-105`}>
                  <Link href={campaign.link}>Shop Now</Link>
                </Button>
              </div>
              <div className="absolute right-0 bottom-0 w-[150px] h-[150px]">
                <Image
                  src={campaign.image}
                  alt={campaign.title}
                  width={150}
                  height={150}
                  className="object-contain opacity-80"
                  data-ai-hint={campaign.dataAiHint}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
