
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        question: "How does SmartSupply ensure product freshness?",
        answer: "We work directly with local farmers who harvest your products right after you order. Our streamlined logistics ensure that your groceries get from the farm to your door in the shortest time possible, often within 24-48 hours."
    },
    {
        question: "Where do you deliver?",
        answer: "Currently, we deliver to the greater Greenwood, Oakdale, and Maple Creek areas. We are expanding rapidly, so please check back soon or sign up for our newsletter to get updates on new delivery zones."
    },
    {
        question: "Can I choose my delivery time?",
        answer: "Yes! During the checkout process, you can select from available delivery windows that are convenient for you. We offer a range of options, including mornings, afternoons, and evenings."
    },
    {
        question: "What is your return policy?",
        answer: "Your satisfaction is our top priority. If you are not happy with the quality of any product, please contact our customer support within 24 hours of delivery. We will offer a full refund or a replacement on your next order."
    },
    {
        question: "How do I become a farm partner?",
        answer: "We are always looking to partner with local farmers who share our commitment to quality and sustainability. Please visit our 'Farmer's Corner' page and fill out the application form, and our partnership team will get in touch with you."
    }
]

export default function FaqPage() {
  return (
    <div className="container mx-auto py-16 sm:py-24">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold">Frequently Asked Questions</h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Find answers to common questions about our service, delivery, and products.
                </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground">
                            {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    </div>
  )
}
