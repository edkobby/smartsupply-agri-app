
import { Button } from "@/components/ui/button"
import { Phone, Mail } from "lucide-react"
import Link from "next/link";

export const ServicesCTA = () => {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="container mx-auto px-4 text-center">
                 <div className="bg-white p-10 rounded-xl shadow-lg border">
                    <h2 className="text-3xl font-bold text-primary">
                        Looking for a custom solution?
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Our team can work with you to create a tailored plan that fits the unique needs of your farm, cooperative, or region.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <Button size="lg" variant="accent" className="transition-transform hover:scale-105" asChild>
                           <Link href="/contact#contact-form">
                                <Phone className="mr-2 h-5 w-5" /> Request a Callback
                           </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="transition-transform hover:scale-105" asChild>
                           <Link href="/contact#contact-form">
                                <Mail className="mr-2 h-5 w-5" /> Contact Our Team
                           </Link>
                        </Button>
                    </div>
                 </div>
            </div>
        </section>
    )
}
