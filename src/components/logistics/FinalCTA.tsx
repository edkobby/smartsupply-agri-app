
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const FinalCTA = () => {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4">
                 <div className="bg-primary text-white p-10 rounded-xl shadow-lg text-center">
                    <h2 className="text-3xl font-bold">
                        Want to combine logistics with other services?
                    </h2>
                    <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
                        Our services are modular. Mix and match packaging, delivery, and full logistics to create the perfect plan for your farm.
                    </p>
                    <div className="mt-8">
                        <Button size="lg" variant="accent" className="transition-transform hover:scale-105" asChild>
                           <Link href="/services">
                                Explore All Services <ArrowRight className="ml-2 h-5 w-5" />
                           </Link>
                        </Button>
                    </div>
                 </div>
            </div>
        </section>
    );
};
