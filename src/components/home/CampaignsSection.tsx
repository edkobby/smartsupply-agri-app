import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const campaigns = [
  {
    image: "https://smartsupplyagridemo.netlify.app/assets/images/campaigns/1.png",
    title: "Harvesting Tools",
    subtitle: "UPTO 35% OFF",
    link: "/products?category=tools",
    bgColor: "bg-orange-100",
    buttonColor: "bg-orange-500 hover:bg-orange-600",
    dataAiHint: "harvesting tools"
  },
  {
    image: "https://smartsupplyagridemo.netlify.app/assets/images/campaigns/2.png",
    title: "Seeds & Fertilizers",
    subtitle: "UPTO 25% OFF",
    link: "/products?category=seeds-fertilizers",
    bgColor: "bg-green-100",
    buttonColor: "bg-primary hover:bg-secondary",
    dataAiHint: "seeds fertilizer"
  },
  {
    image: "https://smartsupplyagridemo.netlify.app/assets/images/campaigns/3.png",
    title: "Irrigation Systems",
    subtitle: "UPTO 45% OFF",
    link: "/products?category=irrigation",
    bgColor: "bg-cyan-100",
    buttonColor: "bg-cyan-500 hover:bg-cyan-600",
    dataAiHint: "irrigation system"
  },
  {
    image: "https://smartsupplyagridemo.netlify.app/assets/images/campaigns/4.png",
    title: "Protective Gear",
    subtitle: "UPTO 55% OFF",
    link: "/products?category=safety-gear",
    bgColor: "bg-red-100",
    buttonColor: "bg-red-500 hover:bg-red-600",
    dataAiHint: "protective farm gear"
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
                <Button asChild className={`${campaign.buttonColor} text-white rounded-md transition-transform hover:scale-105`}>
                  <Link href={campaign.link}>Shop Now</Link>
                </Button>
              </div>
              <Image
                src={campaign.image}
                alt={campaign.title}
                width={150}
                height={150}
                className="absolute right-0 bottom-0 opacity-80"
                data-ai-hint={campaign.dataAiHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
