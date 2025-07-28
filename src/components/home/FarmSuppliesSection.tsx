import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const supplyCategories = [
  {
    name: "Quality Seeds",
    image: "https://images.unsplash.com/photo-1586201375822-52c674c5e8b4?q=80&w=2940&auto=format&fit=crop",
    link: "/products?category=seeds",
    dataAiHint: "seeds planting",
  },
  {
    name: "Farming Tools",
    image: "https://images.unsplash.com/photo-1621443431955-8a27488c9462?q=80&w=2940&auto=format&fit=crop",
    link: "/products?category=tools",
    dataAiHint: "farming tools",
  },
  {
    name: "Irrigation Systems",
    image: "https://images.unsplash.com/photo-1525286102393-8bf942695c68?q=80&w=2940&auto=format&fit=crop",
    link: "/products?category=irrigation",
    dataAiHint: "irrigation system",
  },
  {
    name: "Fertilizers",
    image: "https://images.unsplash.com/photo-1615114811284-956662d93704?q=80&w=2940&auto=format&fit=crop",
    link: "/products?category=fertilizers",
    dataAiHint: "fertilizer bags",
  },
  {
    name: "Safety Gear",
    image: "https://images.unsplash.com/photo-1581092921434-2eda333c5b57?q=80&w=2940&auto=format&fit=crop",
    link: "/products?category=safety-gear",
    dataAiHint: "safety gear",
  },
  {
    name: "Machinery",
    image: "https://images.unsplash.com/photo-1594745561081-35618ac6a64e?q=80&w=2874&auto=format&fit=crop",
    link: "/products?category=machinery",
    dataAiHint: "farm machinery",
  },
];

export function FarmSuppliesSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-left mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Farm Supplies & Essentials</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Everything you need for a successful harvest, available for our farm partners.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {supplyCategories.map((category) => (
            <Link href={category.link} key={category.name} className="group relative block overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="relative h-80 w-full">
                    <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        objectFit="cover"
                        className="transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={category.dataAiHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                </div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <h3 className="text-2xl font-bold text-white mb-4">{category.name}</h3>
                    <Button variant="secondary" className="w-fit bg-white/20 text-white backdrop-blur-sm border border-white/30 hover:bg-white/30 transition-colors duration-300">
                        Explore More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
