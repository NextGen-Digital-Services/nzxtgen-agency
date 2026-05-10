import { SEO } from "@/components/shared/SEO";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PricingCard } from "@/components/shared/PricingCard";
import { PRICING_PLANS } from "@/lib/constants";
import { ContactCTASection } from "@/components/sections/ContactCTASection";
import { Check } from "lucide-react";

const enterpriseFeatures = [
    "Dedicated account manager",
    "Custom SLA",
    "White-label solutions",
    "API access",
    "Priority bug fixes",
    "Quarterly strategy reviews",
];

export function PricingPage() {
    return (
        <>
            <SEO
                title="Pricing"
                description="Transparent pricing for premium digital services. Choose a plan that fits your business needs."
            />
            <div className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto section-padding">
                    <SectionHeading
                        eyebrow="Pricing"
                        title="Simple, Transparent"
                        highlight="Pricing"
                        description="No hidden fees, no surprises. Choose the plan that fits your needs and scale as you grow."
                        className="mb-16"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
                        {PRICING_PLANS.map((plan, index) => (
                            <PricingCard
                                key={plan.name}
                                name={plan.name}
                                description={plan.description}
                                price={plan.price}
                                period={plan.period}
                                features={plan.features}
                                cta={plan.cta}
                                popular={plan.popular}
                                index={index}
                            />
                        ))}
                    </div>

                    <div className="mt-20 max-w-3xl mx-auto">
                        <div className="glass rounded-2xl p-8 sm:p-10">
                            <h3 className="text-xl font-semibold mb-6 text-center">
                                All Plans Include
                            </h3>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {[
                                    "Source code ownership",
                                    "Responsive design",
                                    "SEO fundamentals",
                                    "Performance optimization",
                                    "Security best practices",
                                    "30-day warranty",
                                ].map((feature) => (
                                    <div key={feature} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-electric-500 flex-shrink-0" />
                                        <span className="text-sm text-zinc-300">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 text-center">
                        <h3 className="text-2xl font-bold mb-4">Need Something Custom?</h3>
                        <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
                            We offer tailored solutions for enterprise clients with specific requirements.
                        </p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-2xl mx-auto">
                            {enterpriseFeatures.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-2 justify-center text-sm text-zinc-400"
                                >
                                    <Check className="w-4 h-4 text-electric-500" />
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <ContactCTASection />
        </>
    );
}