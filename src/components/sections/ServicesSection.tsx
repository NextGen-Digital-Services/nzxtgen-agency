import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { SERVICES } from "@/lib/constants";

export function ServicesSection() {
    return (
        <section className="section-padding py-20 sm:py-28">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    eyebrow="Our Services"
                    title="Solutions That"
                    highlight="Drive Growth"
                    description="From AI automation to stunning design, we deliver end-to-end digital solutions tailored to your business goals."
                    className="mb-16"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SERVICES.slice(0, 6).map((service, index) => (
                        <ServiceCard
                            key={service.id}
                            title={service.title}
                            description={service.description}
                            icon={service.icon}
                            features={service.features}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}