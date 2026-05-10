import { SectionHeading } from "@/components/shared/SectionHeading";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/constants";

export function FAQSection() {
    return (
        <section className="section-padding py-20 sm:py-28 bg-white/[0.01]">
            <div className="max-w-3xl mx-auto">
                <SectionHeading
                    eyebrow="FAQ"
                    title="Common"
                    highlight="Questions"
                    description="Everything you need to know about working with us."
                    className="mb-12"
                />

                <Accordion type="single" collapsible className="w-full">
                    {FAQS.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-left text-base sm:text-lg font-medium">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-zinc-400 leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}