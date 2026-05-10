import { CALENDLY_URL } from "@/lib/constants";
import { Calendar } from "lucide-react";
import { CTAButton } from "./CTAButton";

export function CalendlyEmbed() {
    return (
        <section className="section-padding py-20 sm:py-28">
            <div className="max-w-4xl mx-auto text-center">
                <div className="glass rounded-3xl p-8 sm:p-12 lg:p-16">
                    <Calendar className="w-12 h-12 text-electric-400 mx-auto mb-6" />
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Book a Free Strategy Call
                    </h2>
                    <p className="text-zinc-400 text-lg mb-8 max-w-xl mx-auto">
                        Let&apos;s discuss your project and create a roadmap for success. No
                        commitment required.
                    </p>
                    <CTAButton href={CALENDLY_URL} external size="lg">
                        Schedule a Call
                    </CTAButton>
                </div>
            </div>
        </section>
    );
}