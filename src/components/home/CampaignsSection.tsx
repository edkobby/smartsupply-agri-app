import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const campaigns = [
  {
    image: "https://placehold.co/600x400",
    title: "Fresh Fruits & Drinks",
    subtitle: "UPTO 35% OFF",
    link: "/products?category=fresh-produce",
    bgColor: "bg-orange-100",
    buttonColor: "bg-orange-500 hover:bg-orange-600",
    dataAiHint: "fruit packaging"
  },
  {
    image: "https://placehold.co/600x400",
    title: "Vegetables & Grocery",
    subtitle: "UPTO 25% OFF",
    link: "/products?category=pantry-staples",
    bgColor: "bg-green-100",
    buttonColor: "bg-primary hover:bg-secondary",
    dataAiHint: "grocery bag"
  },
  {
    image: "https://placehold.co/600x400",
    title: "Fresh Lemon & Mint",
    subtitle: "UPTO 45% OFF",
    link: "/products?category=fresh-produce",
    bgColor: "bg-cyan-100",
    buttonColor: "bg-cyan-500 hover:bg-cyan-600",
    dataAiHint: "lemon mint"
  },
  {
    image: "https://placehold.co/600x400",
    title: "Potato & Tomato",
    subtitle: "UPTO 55% OFF",
    link: "/products?category=fresh-produce",
    bgColor: "bg-red-100",
    buttonColor: "bg-red-500 hover:bg-red-600",
    dataAiHint: "potato tomato"
  },
];

export function CampaignsSection() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {campaigns.map((campaign, index) => (
            <div key={index} className={`relative rounded-lg overflow-hidden p-6 flex items-center ${campaign.bgColor}`}>
              <div className="relative z-10">
                <p className="font-semibold text-lg text-primary">{campaign.subtitle}</p>
                <h3 className="text-2xl font-bold text-primary mt-1 mb-3">{campaign.title}</h3>
                <Button asChild className={`${campaign.buttonColor} text-white rounded-md`}>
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
