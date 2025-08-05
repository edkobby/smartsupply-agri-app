
import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";
import Link from "next/link";

export const EquipmentCTA = () => {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4 text-center">
                 <div className="bg-primary/5 p-10 rounded-xl shadow-lg border">
                    <h2 className="text-3xl font-bold text-primary">
                        Need help selecting the right machine for your farm?
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Our experts are here to help. Get in touch with us for a free consultation to find the perfect equipment for your needs.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <Button size="lg" variant="accent" className="transition-transform hover:scale-105" asChild>
                            <Link href="/contact#contact-form">
                                <Phone className="mr-2 h-5 w-5" /> Talk to Our Team
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="transition-transform hover:scale-105" asChild>
                           <Link href="/contact#contact-form">
                                <Mail className="mr-2 h-5 w-5" /> Send an Inquiry
                           </Link>
                        </Button>
                    </div>
                 </div>
            </div>
        </section>
    );
};
