import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
            <Card key={category.name} className="group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 w-full">
                <Image
                  src={category.image}
                  alt={category.name}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={category.dataAiHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-bold text-white ">{category.name}</h3>
                </div>
              </div>
              <CardContent className="p-6 bg-white">
                <Button asChild variant="secondary" className="w-full rounded-md transition-transform hover:scale-105">
                  <Link href={category.link}>
                    Explore More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
