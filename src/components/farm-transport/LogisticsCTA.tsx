
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const LogisticsCTA = () => {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4">
                 <div className="bg-primary/5 p-10 rounded-xl shadow-lg border text-center">
                    <h2 className="text-3xl font-bold text-primary">
                        Need ongoing weekly or bulk delivery routes?
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Our full-service logistics management can handle your entire supply chain, from farm to final destination, on a recurring basis.
                    </p>
                    <div className="mt-8">
                        <Button size="lg" variant="outline" className="transition-transform hover:scale-105" asChild>
                           <Link href="/contact">
                                Talk to the Logistics Team <ArrowRight className="ml-2 h-5 w-5" />
                           </Link>
                        </Button>
                    </div>
                 </div>
            </div>
        </section>
    );
};
